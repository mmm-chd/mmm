/** @param {string} month "YYYY-MM" @returns {import("@/domain/types").Jar} */
export function createEmptyJar(month) {
  return { month, plants: [] };
}

/**
 * Archive the current jar when the month changes.
 * @param {import("@/domain/types").PersistedState} state
 * @param {string} currentMonth "YYYY-MM"
 */
export function rolloverIfNeeded(state, currentMonth) {
  if (state.jar.month === currentMonth) return state;
  if (currentMonth < state.jar.month) return state; // device clock went backwards

  const archive =
    state.jar.plants.length > 0 ? [...state.archive, state.jar] : state.archive;

  return { ...state, jar: createEmptyJar(currentMonth), archive };
}