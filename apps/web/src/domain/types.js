/**
 * @typedef {"body" | "social" | "calm" | "creative"} ActivityKind
 * @typedef {"locked" | "open" | "capped"} GateState
 */

export const ACTIVITY_KIND = Object.freeze({
  BODY: "body",
  SOCIAL: "social",
  CALM: "calm",
  CREATIVE: "creative",
});

/**
 * Species of the forest biome. Kept because the DOM sprites still use them.
 * Every species across all biomes: ALL_SPECIES in config/biomes.js.
 */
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
 * @typedef {Object} Biome
 * @property {string} id    one of BIOME_ID
 * @property {number} seed  non-negative integer; drives deterministic visuals
 */

/**
 * @typedef {Object} Plant
 * @property {string} id
 * @property {string} species   biome-specific id (see config/biomes.js)
 * @property {number} points    growth points; stage is derived from this
 * @property {number} slot      position in the jar
 */

/**
 * @typedef {Object} Jar
 * @property {string} month       "YYYY-MM"
 * @property {Biome} biome
 * @property {number} buildStep   0..BUILD_SEQUENCE.length (completions spent building the jar)
 * @property {Plant[]} plants     empty until the build is finished
 */

/**
 * @typedef {Object} PersistedState
 * @property {2} version
 * @property {Completion[]} completions
 * @property {Jar} jar            the current month's jar
 * @property {Jar[]} archive      finished jars, oldest first
 */