// Pure biome gacha with soft/hard pity.
//
// probability is the chance of obtaining ANY undiscovered biome, not a
// specific one. Undiscovered biomes share it uniformly; discovered biomes
// share the rest.

function positiveProbability(value, name) {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value <= 0 ||
    value > 1
  ) {
    throw new TypeError(`${name} must be a probability between 0 and 1.`);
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
  const baseProbability = positiveProbability(
    config.baseProbability,
    "baseProbability"
  );
  const softPityStep = positiveProbability(
    config.softPityStep,
    "softPityStep"
  );
  const softPityStart = counter(config.softPityStart, "softPityStart");
  const hardPity = counter(config.hardPity, "hardPity");

  if (hardPity <= softPityStart) {
    throw new TypeError("hardPity must be greater than softPityStart.");
  }

  return { baseProbability, softPityStart, softPityStep, hardPity };
}

/**
 * Probability of every biome for the next pull.
 * `pullsSinceNew` counts prior pulls since the last new biome.
 */
export function gachaProbabilities({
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
  const pullNumber = pulls + 1;

  // Pity is inactive once everything is discovered: uniform, no guarantee.
  if (undiscovered.length === 0) {
    return {
      entries: biomes.map((id) => ({ id, probability: 1 / biomes.length })),
      probabilityNew: 0,
      hardPity: false,
      undiscovered,
      pullNumber,
      config: normalized
    };
  }

  const hardPity = pullNumber >= normalized.hardPity;
  const softActive = pullNumber > normalized.softPityStart;
  const known = biomes.length - undiscovered.length;
  // With nothing discovered yet there is nothing else to return.
  const probabilityNew =
    known === 0
      ? 1
      : hardPity
        ? 1
        : Math.min(
            1,
            normalized.baseProbability +
              (softActive
                ? normalized.softPityStep *
                  (pullNumber - normalized.softPityStart)
                : 0)
          );
  const entries = biomes.map((id) => ({
    id,
    probability: undiscovered.includes(id)
      ? probabilityNew / undiscovered.length
      : (1 - probabilityNew) / known
  }));

  return {
    entries,
    probabilityNew,
    hardPity,
    undiscovered,
    pullNumber,
    config: normalized
  };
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
  const { entries, probabilityNew, hardPity } = gachaProbabilities({
    biomes,
    discovered,
    pullsSinceNew,
    config
  });
  const roll = random();
  let cumulative = 0;
  let biomeId = entries[entries.length - 1].id;

  for (const entry of entries) {
    cumulative += entry.probability;

    if (roll < cumulative) {
      biomeId = entry.id;
      break;
    }
  }

  const isNew = !discovered.includes(biomeId);

  return {
    biomeId,
    roll,
    hardPity,
    isNew,
    pityAfter: isNew ? 0 : pullsSinceNew + 1,
    probabilityNew,
    probabilities: entries
  };
}
