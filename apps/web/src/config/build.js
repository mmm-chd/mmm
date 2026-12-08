export const BUILD_SEQUENCE = Object.freeze([
  "gravel",
  "soil",
  "stones",
  "seeds",
  "grass-1",
  "grass-2",
  "grass-3",
]);

/** buildStep at which the biome name is shown (right after "seeds" is done). */
export const BIOME_REVEAL_STEP = BUILD_SEQUENCE.indexOf("seeds") + 1;

/** Plant slots in one jar. */
export const PLANT_SLOTS = 6;