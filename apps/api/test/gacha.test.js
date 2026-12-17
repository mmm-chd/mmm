import test from "node:test";
import assert from "node:assert/strict";
import {
  gachaProbabilities,
  normalizeGachaConfig,
  selectBiome
} from "../src/domain/biome/gacha.js";

// Approved starting values.
const CONFIG = {
  baseProbability: 0.3,
  softPityStart: 3,
  softPityStep: 0.1,
  hardPity: 8
};
const BIOMES = ["forest", "desert", "tropical"];

function closeTo(actual, expected, message) {
  assert.ok(
    Math.abs(actual - expected) < 1e-9,
    `${message}: expected ${expected}, got ${actual}`
  );
}

function chanceAfter(pullsSinceNew, discovered = ["forest"]) {
  return gachaProbabilities({
    biomes: BIOMES,
    discovered,
    pullsSinceNew,
    config: CONFIG
  }).probabilityNew;
}

test("the documented probability table holds", () => {
  const expected = [0.3, 0.3, 0.3, 0.4, 0.5, 0.6, 0.7, 1];

  expected.forEach((value, pulls) => {
    closeTo(chanceAfter(pulls), value, `pullsSinceNew=${pulls}`);
  });
});

test("soft pity starts after three duplicates and grows by ten points", () => {
  closeTo(chanceAfter(2), 0.3, "pull 3");
  closeTo(chanceAfter(3), 0.4, "pull 4");
  closeTo(chanceAfter(4), 0.5, "pull 5");
  closeTo(chanceAfter(5), 0.6, "pull 6");
  closeTo(chanceAfter(6), 0.7, "pull 7");
});

test("hard pity guarantees a new biome at the eighth pull", () => {
  const result = gachaProbabilities({
    biomes: BIOMES,
    discovered: ["forest"],
    pullsSinceNew: 7,
    config: CONFIG
  });

  assert.equal(result.hardPity, true);
  assert.equal(result.probabilityNew, 1);
  assert.equal(result.entries.find((entry) => entry.id === "forest").probability, 0);
});

test("new biomes share the new-biome probability equally", () => {
  const result = gachaProbabilities({
    biomes: BIOMES,
    discovered: ["forest"],
    pullsSinceNew: 3,
    config: CONFIG
  });

  assert.equal(result.probabilityNew, 0.4);
  assert.equal(result.entries.find((e) => e.id === "desert").probability, 0.2);
  assert.equal(result.entries.find((e) => e.id === "tropical").probability, 0.2);
});

test("discovered biomes share the remaining probability equally", () => {
  const result = gachaProbabilities({
    biomes: BIOMES,
    discovered: ["forest", "desert"],
    pullsSinceNew: 3,
    config: CONFIG
  });

  assert.equal(result.entries.find((e) => e.id === "forest").probability, 0.3);
  assert.equal(result.entries.find((e) => e.id === "desert").probability, 0.3);
  assert.equal(result.entries.find((e) => e.id === "tropical").probability, 0.4);
});

test("with one biome left the whole new chance goes to it", () => {
  const result = gachaProbabilities({
    biomes: BIOMES,
    discovered: ["forest", "desert"],
    pullsSinceNew: 0,
    config: CONFIG
  });

  assert.equal(
    result.entries.find((e) => e.id === "tropical").probability,
    0.3
  );
});

test("the first pull has nothing discovered to fall back to", () => {
  const result = gachaProbabilities({
    biomes: BIOMES,
    discovered: [],
    pullsSinceNew: 0,
    config: CONFIG
  });

  for (const entry of result.entries) {
    assert.ok(Math.abs(entry.probability - 1 / 3) < 1e-12);
  }
});

test("after all biomes are discovered pity is inactive and uniform", () => {
  const result = gachaProbabilities({
    biomes: BIOMES,
    discovered: [...BIOMES],
    pullsSinceNew: 99,
    config: CONFIG
  });

  assert.equal(result.hardPity, false);
  assert.equal(result.probabilityNew, 0);

  for (const entry of result.entries) {
    assert.ok(Math.abs(entry.probability - 1 / 3) < 1e-12);
  }
});

test("probabilities always sum to one", () => {
  for (const pulls of [0, 3, 7]) {
    for (const discovered of [[], ["forest"], ["forest", "desert"], BIOMES]) {
      const total = gachaProbabilities({
        biomes: BIOMES,
        discovered,
        pullsSinceNew: pulls,
        config: CONFIG
      }).entries.reduce((sum, entry) => sum + entry.probability, 0);

      assert.ok(Math.abs(total - 1) < 1e-12);
    }
  }
});

test("selectBiome maps the roll onto the cumulative distribution", () => {
  const options = {
    biomes: BIOMES,
    discovered: ["forest"],
    pullsSinceNew: 0,
    config: CONFIG
  };

  assert.equal(selectBiome({ ...options, random: () => 0 }).biomeId, "forest");
  assert.equal(selectBiome({ ...options, random: () => 0.75 }).biomeId, "desert");
  assert.equal(
    selectBiome({ ...options, random: () => 0.95 }).biomeId,
    "tropical"
  );
});

test("a new biome resets pity and a duplicate increments it", () => {
  const options = {
    biomes: BIOMES,
    discovered: ["forest"],
    pullsSinceNew: 4,
    config: CONFIG
  };
  const fresh = selectBiome({ ...options, random: () => 0.95 });
  const duplicate = selectBiome({ ...options, random: () => 0 });

  assert.equal(fresh.isNew, true);
  assert.equal(fresh.pityAfter, 0);
  assert.equal(duplicate.isNew, false);
  assert.equal(duplicate.pityAfter, 5);
});

test("gacha config is validated", () => {
  assert.throws(() => normalizeGachaConfig({}), /baseProbability/);
  assert.throws(
    () => normalizeGachaConfig({ ...CONFIG, softPityStep: 0 }),
    /softPityStep/
  );
  assert.throws(
    () => normalizeGachaConfig({ ...CONFIG, hardPity: 3 }),
    /greater than softPityStart/
  );
  assert.throws(
    () =>
      gachaProbabilities({
        biomes: [],
        discovered: [],
        pullsSinceNew: 0,
        config: CONFIG
      }),
    /At least one biome/
  );
});
