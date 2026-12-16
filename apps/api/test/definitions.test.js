import test from "node:test";
import assert from "node:assert/strict";
import {
  BIOMES,
  BIOME_IDS,
  getBiome,
  isBiome,
  plantElementId
} from "../src/domain/biome/catalog.js";
import {
  FORMATIONS,
  STRUCTURAL_EVENT_COUNT,
  getFormation
} from "../src/domain/terrarium/definitions.js";
import {
  applyFormationEvent,
  assertFormationDefinition,
  formationLength,
  isFullyFormed,
  normalizeProgress
} from "../src/domain/terrarium/progression.js";

test("the catalog has the three documented biomes", () => {
  assert.deepEqual([...BIOME_IDS], ["forest", "desert", "tropical"]);
  assert.equal(isBiome("forest"), true);
  assert.equal(isBiome("unknown"), false);
  assert.equal(getBiome("unknown"), null);
  assert.equal(BIOMES.forest.elements.length, 4);
});

test("plant element ids are stable and unique per biome", () => {
  const ids = BIOME_IDS.flatMap((id) =>
    BIOMES[id].elements
      .filter((element) => element.type === "plant")
      .map((element) => plantElementId(element.id))
  );

  assert.equal(new Set(ids).size, ids.length);
  assert.equal(plantElementId("cactus-flower"), "plant_cactus_flower");
});

test("every formation is a valid 27-event definition", () => {
  for (const biomeId of BIOME_IDS) {
    const formation = getFormation(biomeId);

    assert.ok(formation, `${biomeId} has no formation`);
    assert.doesNotThrow(() => assertFormationDefinition(formation));
    assert.equal(formationLength(formation), 27);
    assert.equal(formation.version, 1);
    assert.equal(
      formation.events.length - STRUCTURAL_EVENT_COUNT,
      12
    );
  }

  assert.equal(getFormation("unknown"), null);
  assert.deepEqual(Object.keys(FORMATIONS), [...BIOME_IDS]);
});

test("every event references an existing element and a valid stage", () => {
  for (const biomeId of BIOME_IDS) {
    const formation = getFormation(biomeId);
    const elements = new Map(
      formation.elements.map((element) => [element.id, element])
    );

    for (const event of formation.events) {
      const element = elements.get(event.elementId);

      assert.ok(element, `${biomeId}: unknown element ${event.elementId}`);
      assert.ok(event.stage >= 1 && event.stage <= element.maxStage);
    }

    assert.equal(
      new Set(formation.events.map((event) => event.eventId)).size,
      formation.events.length
    );
  }
});

test("transient elements have no events and are not required", () => {
  const formation = getFormation("forest");
  const transient = formation.elements.filter(
    (element) => element.type === "transient"
  );
  const eventIds = new Set(formation.events.map((event) => event.elementId));

  assert.deepEqual(
    transient.map((element) => element.id),
    ["glass_fog", "fireflies", "particles"]
  );

  for (const element of transient) {
    assert.equal(element.required, false);
    assert.equal(eventIds.has(element.id), false);
  }
});

test("plant events run round-robin through the biome species", () => {
  const formation = getFormation("desert");
  const plantEvents = formation.events.slice(STRUCTURAL_EVENT_COUNT);
  const expected = BIOMES.desert.elements
    .filter((element) => element.type === "plant")
    .map((element) => plantElementId(element.id));

  for (let stage = 1; stage <= 3; stage += 1) {
    const block = plantEvents.slice((stage - 1) * 4, stage * 4);

    assert.deepEqual(
      block.map((event) => event.elementId),
      expected
    );
    assert.ok(block.every((event) => event.stage === stage));
  }
});

test("applying every event fully forms the terrarium", () => {
  for (const biomeId of BIOME_IDS) {
    const formation = getFormation(biomeId);
    let progress = normalizeProgress(null, formation);

    for (let index = 0; index < formation.events.length; index += 1) {
      const result = applyFormationEvent(progress, formation);

      progress = result.progress;
      assert.equal(result.completed, index === formation.events.length - 1);
    }

    assert.equal(isFullyFormed(progress, formation), true);
    assert.equal(progress.formationStep, 27);
  }
});
