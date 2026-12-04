import { logicalDay, monthKey } from "@/domain/time";
import { STATE_VERSION } from "@/storage/schema";

/** Pure: does a query string like "?demo=1" ask for demo mode? */
export function isDemoSearch(search) {
  try {
    return new URLSearchParams(search).get("demo") === "1";
  } catch {
    return false;
  }
}

/** Client only: call from an effect, never during render. */
export function detectDemo() {
  if (typeof window === "undefined") return false;
  return isDemoSearch(window.location.search);
}

function shiftMonth(month, delta) {
  const [year, mon] = month.split("-").map(Number);
  const date = new Date(year, mon - 1 + delta, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

const plant = (month, slot, species, points) => ({
  id: `${month}-${slot}`,
  species,
  points,
  slot,
});

/**
 * In-memory sample state for demo mode. Never write this to storage.
 * @param {Date} [now]
 * @returns {import("@/domain/types").PersistedState}
 */
export function createDemoState(now = new Date()) {
  const month = monthKey(now);
  const lastMonth = shiftMonth(month, -1);
  const twoMonthsAgo = shiftMonth(month, -2);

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
      done(3, "walk", "body"),
      done(3, "read", "calm"),
      done(2, "call-friend", "social"),
      done(1, "doodle", "creative"),
      done(1, "stretch", "body"),
    ],
    jar: {
      month,
      plants: [
        plant(month, 0, "fern", 6),
        plant(month, 1, "flower", 3),
        plant(month, 2, "moss", 1),
        plant(month, 3, "mushroom", 0),
        plant(month, 4, "fern", 2),
      ],
    },
    archive: [
      {
        month: twoMonthsAgo,
        plants: [
          plant(twoMonthsAgo, 0, "fern", 6),
          plant(twoMonthsAgo, 1, "moss", 4),
          plant(twoMonthsAgo, 2, "flower", 2),
        ],
      },
      {
        month: lastMonth,
        plants: [
          plant(lastMonth, 0, "flower", 6),
          plant(lastMonth, 1, "mushroom", 6),
          plant(lastMonth, 2, "fern", 3),
          plant(lastMonth, 3, "moss", 1),
        ],
      },
    ],
  };
}