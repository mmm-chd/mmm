
import { pickBiome } from "@/domain/biome";

/**
 * @param {string} month "YYYY-MM"
 * @param {import("@/domain/types").Biome} biome
 * @returns {import("@/domain/types").Jar}
 */
export function createEmptyJar(month, biome) {
  return {
    month,
    biome,
    shapeId: null,
    buildStep: 0,
    plants: [],
  };
}

/** A jar is worth archiving once anything has been built or planted. */
export function hasProgress(jar) {
  return (jar.buildStep ?? 0) > 0 || (jar.plants?.length ?? 0) > 0;
}

/**
 * Archive the current jar when the month changes and start a new one.
 * @param {import("@/domain/types").PersistedState} state
 * @param {string} currentMonth "YYYY-MM"
 * @param {number} [seed] drives the new jar's biome
 */
export function rolloverIfNeeded(state, currentMonth, seed = 0) {
  if (state.jar.month === currentMonth) return state;
  if (currentMonth < state.jar.month) return state;

  const archive = hasProgress(state.jar)
    ? [...state.archive, state.jar]
    : state.archive;

  const biome = pickBiome(seed, state.jar.biome?.id);

  return {
    ...state,
    jar: createEmptyJar(currentMonth, biome),
    archive,
  };
}
