import { BIOMES, BIOME_IDS } from "@/config/biomes";
import { BUILD_SEQUENCE } from "@/config/build";
import { logicalDay, monthKey } from "@/domain/time";
import { ACTIVITY_KIND } from "@/domain/types";
import { STATE_VERSION } from "@/storage/schema";

const BUILT = BUILD_SEQUENCE.length;
const DEFAULT_BIOME = "forest";

/** Pure: does a query string like "?demo=1" ask for demo mode? */
export function isDemoSearch(search) {
  try {
    return new URLSearchParams(search).get("demo") === "1";
  } catch {
    return false;
  }
}

/**
 * Pure: read "?biome=desert&step=3". Unknown values become null.
 * @returns {{ biome: string | null, step: number | null }}
 */
export function parseDemoOptions(search) {
  try {
    const params = new URLSearchParams(search);
    const biome = params.get("biome");
    const step = params.get("step");
    return {
      biome: BIOME_IDS.includes(biome) ? biome : null,
      step: step !== null && /^\d+$/.test(step) ? Number(step) : null,
    };
  } catch {
    return { biome: null, step: null };
  }
}

/** Client only: call from an effect, never during render. */
export function detectDemo() {
  if (typeof window === "undefined") return false;
  return isDemoSearch(window.location.search);
}

/** Client only: call from an effect, never during render. */
export function getDemoOptions() {
  if (typeof window === "undefined") return { biome: null, step: null };
  return parseDemoOptions(window.location.search);
}

function shiftMonth(month, delta) {
  const [year, mon] = month.split("-").map(Number);
  const date = new Date(year, mon - 1 + delta, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

/** A finished jar: [kind, points] per plant, in slot order. */
function builtJar(month, biomeId, seed, plantSpecs) {
  return {
    month,
    biome: { id: biomeId, seed },
    shapeId: "round",
    buildStep: BUILT,
    plants: plantSpecs.map(([kind, points], slot) => ({
      id: `${month}-${slot}`,
      species: BIOMES[biomeId].speciesByKind[kind],
      points,
      slot,
    })),
  };
}

/**
 * In-memory sample state for demo mode. Never write this to storage.
 * @param {Date} [now]
 * @param {{ biome?: string | null, step?: number | null }} [options]
 * @returns {import("@/domain/types").PersistedState}
 */
export function createDemoState(now = new Date(), options = {}) {
  const month = monthKey(now);
  const lastMonth = shiftMonth(month, -1);
  const twoMonthsAgo = shiftMonth(month, -2);

  const biomeId = BIOME_IDS.includes(options.biome) ? options.biome : DEFAULT_BIOME;
  const buildStep = Number.isInteger(options.step)
    ? Math.min(BUILT, Math.max(0, options.step))
    : BUILT;

  const { BODY, SOCIAL, CALM, CREATIVE } = ACTIVITY_KIND;

  const currentJar =
    buildStep < BUILT
      ? {
          month,
          biome: { id: biomeId, seed: 101 },
          shapeId: "round",
          buildStep,
          plants: [],
        }
      : builtJar(month, biomeId, 101, [
          [BODY, 6],
          [SOCIAL, 3],
          [CALM, 1],
          [CREATIVE, 0],
          [BODY, 2],
        ]);

  const DAY_MS = 24 * 60 * 60 * 1000;
  const daysAgo = (n) => logicalDay(new Date(now.getTime() - n * DAY_MS));
  const done = (n, activityId, kind) => ({
    id: `demo-${n}-${activityId}`,
    date: daysAgo(n),
    sessionId: `demo-${n}`,
    activityId,
    kind,
  });

  return {
    version: STATE_VERSION,
    completions: [
      done(3, "walk", BODY),
      done(3, "read", CALM),
      done(2, "call-friend", SOCIAL),
      done(1, "doodle", CREATIVE),
      done(1, "stretch", BODY),
    ],
    jar: currentJar,
    archive: [
      builtJar(twoMonthsAgo, "desert", 202, [
        [BODY, 6],
        [CALM, 4],
        [SOCIAL, 2],
      ]),
      builtJar(lastMonth, "tropical", 303, [
        [SOCIAL, 6],
        [CREATIVE, 6],
        [BODY, 3],
        [CALM, 1],
      ]),
    ],
  };
}