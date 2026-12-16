import test from "node:test";
import assert from "node:assert/strict";
import {
  applyFormationEvent,
  assertFormationDefinition,
  formationLength,
  isFullyFormed,
  normalizeProgress
} from "../src/domain/terrarium/progression.js";

// Example definition for tests only; real biome content lives in
// domain/biome/definitions/.
const DEFINITION = {
  biomeId: "forest",
  version: 1,
  elements: [
    { id: "grass", type: "growth", maxStage: 2, required: true },
    { id: "tree", type: "growth", maxStage: 2, required: true },
    { id: "lantern", type: "one-time", maxStage: 1, required: true },
    { id: "fireflies", type: "transient", maxStage: 1, required: false }
  ],
  events: [
    { eventId: "grass_1", elementId: "grass", action: "set_growth_stage", targetStage: 1, required: true },
    { eventId: "tree_1", elementId: "tree", action: "set_growth_stage", targetStage: 1, required: true },
    { eventId: "lantern", elementId: "lantern", action: "reveal", required: true },
    { eventId: "grass_2", elementId: "grass", action: "set_growth_stage", targetStage: 2, required: true },
    { eventId: "tree_2", elementId: "tree", action: "set_growth_stage", targetStage: 2, required: true }
  ]
};

test("one completion advances exactly one event", () => {
  const progress = normalizeProgress(null, DEFINITION);
  const first = applyFormationEvent(progress, DEFINITION);

  assert.equal(first.progress.formationStep, 1);
  assert.equal(first.event.eventId, "grass_1");
  assert.equal(first.progress.elements.grass, 1);
  assert.equal(first.progress.elements.tree, 0);
  assert.equal(first.completed, false);
});

test("array position is the order, not element or event name", () => {
  const reordered = {
    ...DEFINITION,
    events: [DEFINITION.events[1], DEFINITION.events[0], ...DEFINITION.events.slice(2)]
  };
  const first = applyFormationEvent(normalizeProgress(null, reordered), reordered);

  assert.equal(first.event.eventId, "tree_1");
  assert.equal(first.progress.elements.tree, 1);
});

test("fully formed requires every event and every required element", () => {
  let progress = normalizeProgress(null, DEFINITION);

  for (let index = 0; index < DEFINITION.events.length; index += 1) {
    const result = applyFormationEvent(progress, DEFINITION);

    progress = result.progress;
    assert.equal(result.completed, index === DEFINITION.events.length - 1);
  }

  assert.equal(isFullyFormed(progress, DEFINITION), true);
  assert.equal(progress.elements.fireflies, 0);
});

test("a step count without element stages is not fully formed", () => {
  assert.equal(
    isFullyFormed(
      { formationStep: DEFINITION.events.length, elements: {} },
      DEFINITION
    ),
    false
  );
});

test("extra completions after the formation change nothing", () => {
  const complete = {
    formationStep: 5,
    elements: { grass: 2, tree: 2, lantern: 1 }
  };
  const result = applyFormationEvent(complete, DEFINITION);

  assert.deepEqual(result.progress, normalizeProgress(complete, DEFINITION));
  assert.equal(result.event, null);
  assert.equal(result.completed, true);
});

test("different biomes can have different formation lengths", () => {
  const short = {
    ...DEFINITION,
    elements: [{ id: "grass", type: "growth", maxStage: 1, required: true }],
    events: [
      { eventId: "grass", elementId: "grass", action: "set_growth_stage", targetStage: 1 }
    ]
  };

  assert.equal(formationLength(DEFINITION), 5);
  assert.equal(formationLength(short), 1);
});

test("invalid definitions are rejected", () => {
  const reject = (events, pattern) =>
    assert.throws(
      () => assertFormationDefinition({ ...DEFINITION, events }),
      pattern
    );

  assert.throws(() => assertFormationDefinition(null), /elements array/);
  assert.throws(
    () =>
      assertFormationDefinition({
        ...DEFINITION,
        elements: [...DEFINITION.elements, DEFINITION.elements[0]]
      }),
    /Duplicate formation element/
  );
  reject(
    [...DEFINITION.events, { eventId: "ghost", elementId: "unknown", action: "reveal" }],
    /unknown element/
  );
  reject(
    [...DEFINITION.events, { eventId: "grass_1", elementId: "grass", action: "set_growth_stage", targetStage: 2 }],
    /Duplicate formation event/
  );
  reject(
    [...DEFINITION.events, { eventId: "bad_action", elementId: "tree", action: "explode" }],
    /unknown action/
  );
  reject(
    [...DEFINITION.events, { eventId: "too_high", elementId: "tree", action: "set_growth_stage", targetStage: 3 }],
    /invalid targetStage/
  );
  reject(
    [...DEFINITION.events, { eventId: "bad_reveal", elementId: "tree", action: "reveal" }],
    /cannot reveal/
  );
  reject(
    [{ eventId: "grass_1", elementId: "grass", action: "set_growth_stage", targetStage: 1 }],
    /never reaches its final stage/
  );
  reject(
    [
      { eventId: "grass_2", elementId: "grass", action: "set_growth_stage", targetStage: 2 },
      { eventId: "grass_1", elementId: "grass", action: "set_growth_stage", targetStage: 1 }
    ],
    /does not raise/
  );
});

test("stored progress is clamped to the definition", () => {
  const progress = normalizeProgress(
    { formationStep: 99, elements: { grass: 9, tree: -2, nope: 4 } },
    DEFINITION
  );

  assert.equal(progress.formationStep, DEFINITION.events.length);
  assert.deepEqual(progress.elements, {
    grass: 2,
    tree: 0,
    lantern: 0,
    fireflies: 0
  });
});
