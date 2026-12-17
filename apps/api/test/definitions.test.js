import test from "node:test";
import assert from "node:assert/strict";
import {
  BIOME_IDS,
  BIOMES,
  getBiome,
  isBiome,
  plantElementId
} from "../src/domain/biome/catalog.js";
import {
  activeBiomeDefinition,
  getBiomeDefinition
} from "../src/domain/biome/definitions/index.js";
import { getFormation } from "../src/domain/terrarium/registry.js";
import {
  applyFormationEvent,
  assertFormationDefinition,
  formationLength,
  isFullyFormed,
  normalizeProgress
} from "../src/domain/terrarium/progression.js";

test("the catalog has the implemented biomes", () => {
  assert.deepEqual([...BIOME_IDS], ["forest", "tropical"]);
  assert.equal(isBiome("forest"), true);
  assert.equal(isBiome("tropical"), true);
  assert.equal(isBiome("desert"), false);
  assert.equal(getBiome("unknown"), null);
  assert.equal(BIOMES.forest.label, "Hutan berlumut");
  assert.equal(BIOMES.tropical.label, "Tropis");
});

test("the tropical definition resolves stored 1.1.1 Terrariums", () => {
  const formation = getFormation("tropical", {
    biome: 1,
    manifest: 1,
    formation: 1
  });

  assert.ok(formation);
  assert.doesNotThrow(() => assertFormationDefinition(formation));
  assert.equal(formationLength(formation), 27);
});

test("plant element ids are stable", () => {
  assert.equal(plantElementId("cactus-flower"), "plant_cactus_flower");
});

test("the biome owns an explicit element inventory", () => {
  const definition = activeBiomeDefinition("forest");
  const ids = definition.elements.map((element) => element.id);

  assert.equal(ids.length, 19);
  assert.equal(new Set(ids).size, 19);
  assert.ok(ids.includes("foundation_gravel"));
  assert.ok(ids.includes("plant_fern"));
  assert.ok(ids.includes("glass_fog"));
});

test("the formation is a valid explicit 27-event array", () => {
  const formation = getFormation("forest");

  assert.ok(formation);
  assert.doesNotThrow(() => assertFormationDefinition(formation));
  assert.equal(formationLength(formation), 27);
  assert.equal(formation.events[0].eventId, "foundation_gravel");
  assert.equal(formation.events.at(-1).eventId, "plant_mushroom_stage_3");
});

test("every event references a biome element and a valid stage", () => {
  const formation = getFormation("forest");
  const elements = new Map(
    formation.elements.map((element) => [element.id, element])
  );

  for (const event of formation.events) {
    const element = elements.get(event.elementId);

    assert.ok(element, `unknown element ${event.elementId}`);

    if (event.action === "set_growth_stage") {
      assert.ok(
        event.targetStage >= 1 && event.targetStage <= element.maxStage
      );
    }
  }

  assert.equal(
    new Set(formation.events.map((event) => event.eventId)).size,
    formation.events.length
  );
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

test("an element can own several events", () => {
  const formation = getFormation("forest");

  for (const elementId of ["tree", "grass", "bamboo", "plant_fern"]) {
    assert.ok(
      formation.events.filter((event) => event.elementId === elementId)
        .length >= 2,
      elementId
    );
  }
});

test("applying every event fully forms the terrarium", () => {
  const formation = getFormation("forest");
  let progress = normalizeProgress(null, formation);

  for (let index = 0; index < formation.events.length; index += 1) {
    const result = applyFormationEvent(progress, formation);

    progress = result.progress;
    assert.equal(result.completed, index === formation.events.length - 1);
  }

  assert.equal(isFullyFormed(progress, formation), true);
});

test("a definition version can be looked up explicitly", () => {
  assert.equal(getBiomeDefinition("forest", 1), activeBiomeDefinition("forest"));
  assert.equal(getBiomeDefinition("forest", 99), null);
});
