import { ALL_SPECIES } from "@/config/biomes";
import { BUILD_SEQUENCE, PLANT_SLOTS } from "@/config/build";
import { isBiome, pickBiome } from "@/domain/biome";
import { createEmptyJar } from "@/domain/rollover";
import { ACTIVITY_KIND } from "@/domain/types";

export const STATE_VERSION = 2;

const MONTH_RE = /^\d{4}-\d{2}$/;
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const KINDS = Object.values(ACTIVITY_KIND);

const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
const isNonEmptyString = (v) => typeof v === "string" && v.length > 0;

/** @param {unknown} v */
export function isCompletion(v) {
  return (
    isObject(v) &&
    isNonEmptyString(v.id) &&
    typeof v.date === "string" &&
    DAY_RE.test(v.date) &&
    isNonEmptyString(v.sessionId) &&
    isNonEmptyString(v.activityId) &&
    KINDS.includes(v.kind) &&
    (v.note === undefined || typeof v.note === "string")
  );
}

/** @param {unknown} v */
export function isPlant(v) {
  return (
    isObject(v) &&
    isNonEmptyString(v.id) &&
    ALL_SPECIES.includes(v.species) &&
    Number.isInteger(v.points) &&
    v.points >= 0 &&
    Number.isInteger(v.slot) &&
    v.slot >= 0 &&
    v.slot < PLANT_SLOTS
  );
}

/**
 * Keep a jar if its month, biome, and plants list are usable. Invalid plants are dropped,
 * the build step is clamped, and plants imply a finished build.
 * @param {unknown} v
 * @returns {import("@/domain/types").Jar | null}
 */
export function sanitizeJar(v) {
  if (!isObject(v)) return null;
  if (typeof v.month !== "string" || !MONTH_RE.test(v.month)) return null;
  if (!Array.isArray(v.plants) || !isBiome(v.biome)) return null;

  const usedSlots = new Set();
  const plants = [];
  for (const candidate of v.plants) {
    if (!isPlant(candidate) || usedSlots.has(candidate.slot)) continue;
    usedSlots.add(candidate.slot);
    plants.push(candidate);
  }
  const shapeId =
    v.shapeId === null
      ? null
      : ["round", "horizontal"].includes(v.shapeId)
        ? v.shapeId
        : "round";
  const total = BUILD_SEQUENCE.length;
  let buildStep = Number.isInteger(v.buildStep) ? Math.min(total, Math.max(0, v.buildStep)) : 0;
  if (plants.length > 0) buildStep = total;

  return {
    month: v.month,
    biome: { id: v.biome.id, seed: v.biome.seed },
    buildStep,
    shapeId,
    plants,
  };
}

/**
 * @param {string} month "YYYY-MM"
 * @param {number} [seed] drives the first jar's biome
 * @returns {import("@/domain/types").PersistedState}
 */
export function createInitialState(month, seed = 0) {
  return {
    version: STATE_VERSION,
    completions: [],
    jar: createEmptyJar(month, pickBiome(seed, null)),
    archive: [],
  };
}

/**
 * Turn raw stored data (JSON string or object) into a safe state.
 * Never throws: anything unusable falls back to a fresh state.
 * @param {unknown} raw
 * @param {string} currentMonth "YYYY-MM"
 * @param {number} [seed]
 * @returns {import("@/domain/types").PersistedState}
 */
export function parsePersisted(raw, currentMonth, seed = 0) {
  let data = raw;
  if (typeof raw === "string") {
    try {
      data = JSON.parse(raw);
    } catch {
      return createInitialState(currentMonth, seed);
    }
  }

  if (!isObject(data) || data.version !== STATE_VERSION) {
    return createInitialState(currentMonth, seed);
  }

  const completions = Array.isArray(data.completions) ? data.completions.filter(isCompletion) : [];
  const jar =
    sanitizeJar(data.jar) ?? createEmptyJar(currentMonth, pickBiome(seed, null));
  const archive = Array.isArray(data.archive)
    ? data.archive.map(sanitizeJar).filter(Boolean)
    : [];

  return { version: STATE_VERSION, completions, jar, archive };
}