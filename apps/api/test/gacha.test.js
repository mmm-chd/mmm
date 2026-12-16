import test from "node:test";
import assert from "node:assert/strict";
import {
  gachaWeights,
  normalizeGachaConfig,
  selectBiome
} from "../src/domain/biome/gacha.js";

// Example values for tests only; product values are undecided.
const CONFIG = {
  baseWeight: 1,
  softPityStart: 5,
  softPityStep: 0.5,
  hardPity: 15
};
const BIOMES = ["forest", "desert", "tropical"];

test("without soft pity every biome keeps its base weight", () => {
  const { entries, hardPity } = gachaWeights({
    biomes: BIOMES,
    discovered: ["forest"],
    pullsSinceNew: 0,
    config: CONFIG
  });

  assert.equal(hardPity, false);
  assert.deepEqual(
    entries.map((entry) => entry.weight),
    [1, 1, 1]
  );
});

test("soft pity only raises undiscovered biomes", () => {
  const { entries } = gachaWeights({
    biomes: BIOMES,
    discovered: ["forest"],
    pullsSinceNew: 5,
    config: CONFIG
  });

  assert.deepEqual(
    entries.map((entry) => [entry.id, entry.weight]),
    [
      ["forest", 1],
      ["desert", 1.5],
      ["tropical", 1.5]
    ]
  );
});

test("soft pity grows with every duplicate", () => {
  const first = gachaWeights({
    biomes: BIOMES,
    discovered: [],
    pullsSinceNew: 5,
    config: CONFIG
  }).entries[0].weight;
  const later = gachaWeights({
    biomes: BIOMES,
    discovered: [],
    pullsSinceNew: 7,
    config: CONFIG
  }).entries[0].weight;

  assert.ok(later > first);
});

test("duplicates stay in the pool", () => {
  const result = selectBiome({
    biomes: BIOMES,
    discovered: ["forest"],
    pullsSinceNew: 0,
    config: CONFIG,
    random: () => 0
  });

  assert.equal(result.biomeId, "forest");
  assert.equal(result.isNew, false);
  assert.equal(result.pityAfter, 1);
});

test("hard pity always returns an undiscovered biome", () => {
  for (let step = 0; step < 20; step += 1) {
    const result = selectBiome({
      biomes: BIOMES,
      discovered: ["forest"],
      pullsSinceNew: CONFIG.hardPity,
      config: CONFIG,
      random: () => step / 20
    });

    assert.equal(result.hardPity, true);
    assert.equal(result.isNew, true);
    assert.equal(result.pityAfter, 0);
  }
});

test("pity resets after a new biome and increments after a duplicate", () => {
  const fresh = selectBiome({
    biomes: BIOMES,
    discovered: ["tropical"],
    pullsSinceNew: 3,
    config: CONFIG,
    random: () => 0
  });
  const duplicate = selectBiome({
    biomes: BIOMES,
    discovered: ["tropical"],
    pullsSinceNew: 3,
    config: CONFIG,
    random: () => 0.99
  });

  assert.equal(fresh.biomeId, "forest");
  assert.equal(fresh.isNew, true);
  assert.equal(fresh.pityAfter, 0);
  assert.equal(duplicate.biomeId, "tropical");
  assert.equal(duplicate.isNew, false);
  assert.equal(duplicate.pityAfter, 4);
});

test("after every biome is discovered hard pity is disabled", () => {
  const result = selectBiome({
    biomes: BIOMES,
    discovered: [...BIOMES],
    pullsSinceNew: 99,
    config: CONFIG,
    random: () => 0.5
  });

  assert.equal(result.hardPity, false);
  assert.ok(BIOMES.includes(result.biomeId));
});

test("gacha config is validated", () => {
  assert.throws(() => normalizeGachaConfig({}), /positive number/);
  assert.throws(
    () => normalizeGachaConfig({ ...CONFIG, hardPity: 5 }),
    /greater than softPityStart/
  );
  assert.throws(
    () => normalizeGachaConfig({ ...CONFIG, softPityStep: 0 }),
    /positive number/
  );
  assert.throws(
    () => gachaWeights({ biomes: [], config: CONFIG }),
    /At least one biome/
  );
});
