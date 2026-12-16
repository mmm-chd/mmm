const pad = (n) => String(n).padStart(2, "0");

/**
 * The calendar day `days` before a "YYYY-MM-DD" string. Invalid input is returned unchanged.
 * @param {string} day
 * @param {number} [days]
 */
export function previousDay(day, days = 1) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!match) return day;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]) - days);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/**
 * Move every completion back by `days`, which simulates "a new day" in testing.
 * @param {import("@/domain/types").PersistedState} state
 */
export function shiftCompletionsBack(state, days = 1) {
  return {
    ...state,
    completions: state.completions.map((c) => ({ ...c, date: previousDay(c.date, days) })),
  };
}

/**
 * Set the growth points of one plant in the current jar. Missing plants are ignored.
 * @param {import("@/domain/types").PersistedState} state
 * @param {number} index
 * @param {number} points
 */
export function setPlantPoints(state, index, points) {
  const plant = state.jar.plants[index];
  if (!plant) return state;
  const safe = Number.isFinite(points) ? Math.max(0, Math.trunc(points)) : 0;
  const plants = state.jar.plants.map((p, i) => (i === index ? { ...p, points: safe } : p));
  return { ...state, jar: { ...state.jar, plants } };
}

/**
 * "2026-12" -> "2026-11". Invalid input is returned unchanged.
 * @param {string} month
 */
export function previousMonthKey(month) {
  const match = /^(\d{4})-(\d{2})$/.exec(month);
  if (!match) return month;
  const date = new Date(Number(match[1]), Number(match[2]) - 2, 1);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
}

/**
 * Relabel the current jar as last month's. On the next load it gets archived
 * and a fresh jar starts, which exercises the real rollover path.
 * @param {import("@/domain/types").PersistedState} state
 */
export function moveJarToPreviousMonth(state) {
  return { ...state, jar: { ...state.jar, month: previousMonthKey(state.jar.month) } };
}