// Pure, deterministic activity selection for a Daily Session.
// One activity per kind; preferences only prioritize candidates.

import { createHash } from "node:crypto";
import { ACTIVITY_TAGS } from "../activity/catalog.js";

export const ASSIGNMENT_WINDOW = 4;

export function seedFor(userId, date, kind) {
  return createHash("sha256")
    .update(`${userId}:${date}:${kind}`)
    .digest()
    .readUInt32BE(0);
}

/** Small deterministic PRNG (mulberry32). */
export function createRandom(seed) {
  let value = seed >>> 0;

  return function random() {
    value = (value + 0x6d2b79f5) >>> 0;

    let t = value;

    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle(items, random) {
  const result = [...items];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));

    [result[index], result[swap]] = [result[swap], result[index]];
  }

  return result;
}

/** Uniform integer in [0, size) without modulo bias. */
export function unbiasedIndex(random, size) {
  if (!Number.isInteger(size) || size < 1) {
    throw new TypeError("size must be a positive integer.");
  }

  const limit = Math.floor(0x100000000 / size) * size;
  let value;

  do {
    value = Math.floor(random() * 0x100000000);
  } while (value >= limit);

  return value % size;
}

export function preferenceScore(activity, preferenceTags) {
  const tags = new Set(preferenceTags ?? []);

  return (activity.tags ?? []).filter((tag) => tags.has(tag)).length;
}

/** Answers -> known preference tags. Unknown values (e.g. minutes) are ignored. */
export function preferenceTagsFromAnswers(answers) {
  const known = new Set(ACTIVITY_TAGS);
  const tags = new Set();

  for (const value of Object.values(answers ?? {})) {
    for (const item of Array.isArray(value) ? value : [value]) {
      if (known.has(item)) tags.add(item);
    }
  }

  return [...tags];
}

/**
 * Pick one activity from the candidates.
 * Same user + date + kind always yields the same result.
 */
export function selectActivity({
  candidates,
  preferenceTags = [],
  userId,
  date,
  kind,
  window = ASSIGNMENT_WINDOW
}) {
  if (!candidates || candidates.length === 0) return null;

  const random = createRandom(seedFor(userId, date, kind));
  const shuffled = seededShuffle(candidates, random);
  const ranked = shuffled
    .map((activity, index) => ({
      activity,
      index,
      score: preferenceScore(activity, preferenceTags)
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.activity);
  const pool = ranked.slice(0, Math.min(window, ranked.length));

  return pool[unbiasedIndex(random, pool.length)];
}
