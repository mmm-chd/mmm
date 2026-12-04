import { ACTIVITY_KIND, SPECIES } from "@/domain/types";
import { createEmptyJar } from "@/domain/rollover";

export const STATE_VERSION = 1;

const MONTH_RE = /^\d{4}-\d{2}$/;
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const KINDS = Object.values(ACTIVITY_KIND);
const SPECIES_LIST = Object.values(SPECIES);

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
    SPECIES_LIST.includes(v.species) &&
    Number.isInteger(v.points) &&
    v.points >= 0 &&
    Number.isInteger(v.slot) &&
    v.slot >= 0
  );
}

/**
 * Keep a jar if its month and plants list are usable; drop invalid plants.
 * @param {unknown} v
 * @returns {import("@/domain/types").Jar | null}
 */
export function sanitizeJar(v) {
  if (!isObject(v)) return null;
  if (typeof v.month !== "string" || !MONTH_RE.test(v.month)) return null;
  if (!Array.isArray(v.plants)) return null;
  return { month: v.month, plants: v.plants.filter(isPlant) };
}

/** @param {string} month "YYYY-MM" @returns {import("@/domain/types").PersistedState} */
export function createInitialState(month) {
  return { version: STATE_VERSION, completions: [], jar: createEmptyJar(month), archive: [] };
}

/**
 * Turn raw stored data (JSON string or object) into a safe state.
 * Never throws: anything unusable falls back to a fresh state.
 * @param {unknown} raw
 * @param {string} currentMonth "YYYY-MM"
 * @returns {import("@/domain/types").PersistedState}
 */
export function parsePersisted(raw, currentMonth) {
  let data = raw;
  if (typeof raw === "string") {
    try {
      data = JSON.parse(raw);
    } catch {
      return createInitialState(currentMonth);
    }
  }

  if (!isObject(data) || data.version !== STATE_VERSION) {
    return createInitialState(currentMonth);
  }

  const completions = Array.isArray(data.completions) ? data.completions.filter(isCompletion) : [];
  const jar = sanitizeJar(data.jar) ?? createEmptyJar(currentMonth);
  const archive = Array.isArray(data.archive)
    ? data.archive.map(sanitizeJar).filter(Boolean)
    : [];

  return { version: STATE_VERSION, completions, jar, archive };
}