import test from "node:test";
import assert from "node:assert/strict";
import {
  applyFormationEvent,
  assertFormationDefinition,
  formationLength,
  isFullyFormed,
  normalizeProgress
} from "../src/domain/terrarium/progression.js";

// Example definition for tests only; biome content is undecided.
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
    { elementId: "grass", stage: 1 },
    { elementId: "tree", stage: 1 },
    { elementId: "lantern", stage: 1 },
    { elementId: "grass", stage: 2 },
    { elementId: "tree", stage: 2 }
  ]
};

test("one completion advances exactly one event", () => {
  let progress = normalizeProgress(null, DEFINITION);

  assert.equal(progress.formationStep, 0);

  const first = applyFormationEvent(progress, DEFINITION);

  assert.equal(first.progress.formationStep, 1);
  assert.equal(first.progress.elements.grass, 1);
  assert.equal(first.progress.elements.tree, 0);
  assert.equal(first.completed, false);

  progress = first.progress;

  const second = applyFormationEvent(progress, DEFINITION);

  assert.equal(second.progress.formationStep, 2);
  assert.equal(second.progress.elements.tree, 1);
});

test("fully formed requires every event and every required element", () => {
  let progress = normalizeProgress(null, DEFINITION);

  for (let index = 0; index < DEFINITION.events.length; index += 1) {
    const result = applyFormationEvent(progress, DEFINITION);

    progress = result.progress;

    assert.equal(
      result.completed,
      index === DEFINITION.events.length - 1
    );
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
  const complete = { formationStep: 5, elements: { grass: 2, tree: 2, lantern: 1 } };
  const result = applyFormationEvent(complete, DEFINITION);

  assert.deepEqual(result.progress, normalizeProgress(complete, DEFINITION));
  assert.equal(result.event, null);
  assert.equal(result.completed, true);
});

test("different biomes can have different formation lengths", () => {
  const short = {
    ...DEFINITION,
    elements: [{ id: "grass", type: "growth", maxStage: 1, required: true }],
    events: [{ elementId: "grass", stage: 1 }]
  };

  assert.equal(formationLength(DEFINITION), 5);
  assert.equal(formationLength(short), 1);
});

test("invalid definitions are rejected", () => {
  assert.throws(() => assertFormationDefinition(null), /elements array/);
  assert.throws(
    () =>
      assertFormationDefinition({
        ...DEFINITION,
        elements: [...DEFINITION.elements, DEFINITION.elements[0]]
      }),
    /Duplicate formation element/
  );
  assert.throws(
    () =>
      assertFormationDefinition({
        ...DEFINITION,
        events: [...DEFINITION.events, { elementId: "unknown", stage: 1 }]
      }),
    /unknown element/
  );
  assert.throws(
    () =>
      assertFormationDefinition({
        ...DEFINITION,
        events: [{ elementId: "grass", stage: 1 }]
      }),
    /never reaches its final stage/
  );
  assert.throws(
    () =>
      assertFormationDefinition({
        ...DEFINITION,
        events: [
          { elementId: "grass", stage: 2 },
          { elementId: "grass", stage: 1 }
        ]
      }),
    /does not raise/
  );
  assert.throws(
    () =>
      assertFormationDefinition({
        ...DEFINITION,
        elements: [
          ...DEFINITION.elements,
          { id: "effect", type: "transient", maxStage: 1, required: true }
        ]
      }),
    /Transient element .* cannot be required/
  );
  assert.throws(
    () =>
      assertFormationDefinition({
        ...DEFINITION,
        elements: [
          ...DEFINITION.elements,
          { id: "statue", type: "one-time", maxStage: 2, required: true }
        ]
      }),
    /One-time element .* must have maxStage 1/
  );
  assert.throws(
    () =>
      assertFormationDefinition({
        ...DEFINITION,
        elements: [
          ...DEFINITION.elements,
          { id: "mystery", type: "unknown", maxStage: 1, required: true }
        ]
      }),
    /unknown type/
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
