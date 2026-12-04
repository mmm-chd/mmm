/**
 * @typedef {"body" | "social" | "calm" | "creative"} ActivityKind
 * @typedef {"fern" | "flower" | "moss" | "mushroom"} Species
 * @typedef {"locked" | "open" | "capped"} GateState
 */

export const ACTIVITY_KIND = Object.freeze({
  BODY: "body",
  SOCIAL: "social",
  CALM: "calm",
  CREATIVE: "creative",
});

export const SPECIES = Object.freeze({
  FERN: "fern",
  FLOWER: "flower",
  MOSS: "moss",
  MUSHROOM: "mushroom",
});

export const GROWTH_STAGE = Object.freeze({
  SEED: 0,
  SPROUT: 1,
  LEAF: 2,
  BLOOM: 3,
});

export const GATE = Object.freeze({
  LOCKED: "locked",
  OPEN: "open",
  CAPPED: "capped",
});

/**
 * One finished transition activity.
 * @typedef {Object} Completion
 * @property {string} id
 * @property {string} date        logical day, "YYYY-MM-DD" (see domain/time.js)
 * @property {string} sessionId   work session id from the extension
 * @property {string} activityId  id from config/activities.js
 * @property {ActivityKind} kind
 * @property {string} [note]      optional one-line note
 */

/**
 * @typedef {Object} Plant
 * @property {string} id
 * @property {Species} species
 * @property {number} points      growth points; stage is derived from this
 * @property {number} slot        position in the jar
 */

/**
 * @typedef {Object} Jar
 * @property {string} month       "YYYY-MM"
 * @property {Plant[]} plants
 */

/**
 * @typedef {Object} PersistedState
 * @property {1} version
 * @property {Completion[]} completions
 * @property {Jar} jar            the current month's jar
 * @property {Jar[]} archive      finished jars, oldest first
 */