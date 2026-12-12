import { BIOMES, BIOME_IDS } from "@/config/biomes";
import { BIOME_REVEAL_STEP, BUILD_SEQUENCE } from "@/config/build";

const BUILD_LENGTH = BUILD_SEQUENCE.length;
const GRASS_START = BUILD_SEQUENCE.indexOf("grass-1");

/** Highest grass level (number of grass steps in the sequence). */
export const MAX_GRASS_LEVEL = BUILD_LENGTH - GRASS_START;

/** Any input -> non-negative integer in 0..2^32-1. Junk becomes 0. */
export function normalizeSeed(seed) {
  return Number.isFinite(seed) ? Math.trunc(seed) >>> 0 : 0;
}

/** Deterministic number in [0, 1) from a seed. */
export function seededUnit(seed) {
  let t = (normalizeSeed(seed) + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/**
 * Choose a biome for a new jar. Never the same as the previous jar's biome.
 * @param {number} seed
 * @param {string | null | undefined} previousId
 * @returns {import("@/domain/types").Biome}
 */
export function pickBiome(seed, previousId) {
  const normalized = normalizeSeed(seed);
  const others = BIOME_IDS.filter((id) => id !== previousId);
  const candidates = others.length > 0 ? others : BIOME_IDS;
  const index = Math.min(
    candidates.length - 1,
    Math.floor(seededUnit(normalized) * candidates.length)
  );
  return { id: candidates[index], seed: normalized };
}

/** @param {unknown} v */
export function isBiome(v) {
  return (
    typeof v === "object" &&
    v !== null &&
    BIOME_IDS.includes(v.id) &&
    Number.isInteger(v.seed) &&
    v.seed >= 0 &&
    v.seed <= 4294967295
  );
}

/** Build step, always an integer in 0..BUILD_LENGTH (junk becomes 0). */
export function buildStepOf(jar) {
  const step = jar?.buildStep;
  if (!Number.isInteger(step)) return 0;
  return Math.min(BUILD_LENGTH, Math.max(0, step));
}

export function isBuilt(jar) {
  return buildStepOf(jar) >= BUILD_LENGTH;
}

/** 0 until the first grass step, then 1..MAX_GRASS_LEVEL. */
export function grassLevel(jar) {
  return Math.min(MAX_GRASS_LEVEL, Math.max(0, buildStepOf(jar) - GRASS_START));
}

/** The biome name may be shown once the seeds are planted. */
export function isBiomeRevealed(jar) {
  return buildStepOf(jar) >= BIOME_REVEAL_STEP;
}

/**
 * @returns {{ done: number, total: number, built: boolean, next: string | null }}
 */
export function buildProgress(jar) {
  const done = buildStepOf(jar);
  return {
    done,
    total: BUILD_LENGTH,
    built: done >= BUILD_LENGTH,
    next: BUILD_SEQUENCE[done] ?? null,
  };
}

/** Species this jar grows for an activity kind, or null. */
export function speciesForKind(jar, kind) {
  return BIOMES[jar?.biome?.id]?.speciesByKind[kind] ?? null;
}

export function biomeLabelOf(jar) {
  return BIOMES[jar?.biome?.id]?.label ?? null;
}

/**
 * What finishing an activity of this kind would do to the jar right now.
 * @returns {{ type: "build", part: string } | { type: "grow", species: string } | { type: "none" }}
 */
export function describeEffect(jar, kind) {
  if (!isBuilt(jar)) {
    return { type: "build", part: BUILD_SEQUENCE[buildStepOf(jar)] };
  }
  const species = speciesForKind(jar, kind);
  return species ? { type: "grow", species } : { type: "none" };
}