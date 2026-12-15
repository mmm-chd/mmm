// Pure biome gacha with soft/hard pity. Numeric balancing values are supplied
// by configuration; this module does not define final product values.

function positiveNumber(value, name) {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    throw new TypeError(`${name} must be a positive number.`);
  }

  return value;
}

function counter(value, name) {
  if (!Number.isInteger(value) || value < 0) {
    throw new TypeError(`${name} must be a non-negative integer.`);
  }

  return value;
}

export function normalizeGachaConfig(config = {}) {
  const baseWeight = positiveNumber(config.baseWeight, "baseWeight");
  const softPityStep = positiveNumber(config.softPityStep, "softPityStep");
  const softPityStart = counter(config.softPityStart, "softPityStart");
  const hardPity = counter(config.hardPity, "hardPity");

  if (hardPity <= softPityStart) {
    throw new TypeError("hardPity must be greater than softPityStart.");
  }

  return { baseWeight, softPityStart, softPityStep, hardPity };
}

/**
 * Weight of every biome for the next roll.
 * Duplicates stay in the pool; soft pity only raises undiscovered biomes.
 */
export function gachaWeights({
  biomes = [],
  discovered = [],
  pullsSinceNew = 0,
  config
}) {
  if (biomes.length === 0) {
    throw new TypeError("At least one biome is required.");
  }

  const normalized = normalizeGachaConfig(config);
  const seen = new Set(discovered);
  const undiscovered = biomes.filter((id) => !seen.has(id));
  const pulls = counter(pullsSinceNew, "pullsSinceNew");
  const softActive =
    undiscovered.length > 0 && pulls >= normalized.softPityStart;
  const newWeight = softActive
    ? normalized.baseWeight *
      (1 + normalized.softPityStep * (pulls - normalized.softPityStart + 1))
    : normalized.baseWeight;
  const entries = biomes.map((id) => ({
    id,
    weight: seen.has(id) ? normalized.baseWeight : newWeight
  }));
  const hardPity =
    undiscovered.length > 0 && pulls >= normalized.hardPity;

  return { entries, undiscovered, hardPity, config: normalized };
}

function draw(entries, value) {
  const total = entries.reduce((sum, entry) => sum + entry.weight, 0);
  let target = value * total;

  for (const entry of entries) {
    target -= entry.weight;

    if (target < 0) return entry.id;
  }

  return entries[entries.length - 1].id;
}

/**
 * Pick the biome for a new Terrarium.
 * `random` must return a number in [0, 1); injected so tests are deterministic.
 */
export function selectBiome({
  biomes,
  discovered = [],
  pullsSinceNew = 0,
  config,
  random = Math.random
}) {
  const { entries, undiscovered, hardPity } = gachaWeights({
    biomes,
    discovered,
    pullsSinceNew,
    config
  });
  const pool = hardPity
    ? entries.filter((entry) => undiscovered.includes(entry.id))
    : entries;
  const roll = random();
  const biomeId = draw(pool, roll);

  return {
    biomeId,
    roll,
    hardPity,
    isNew: !discovered.includes(biomeId),
    pityAfter: discovered.includes(biomeId) ? pullsSinceNew + 1 : 0,
    weights: pool
  };
}
