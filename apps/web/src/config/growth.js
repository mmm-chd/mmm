import { BIOMES } from "@/config/biomes";
import { PLANT_SLOTS } from "@/config/build";

/**
 * Minimum points for each stage: [seed, sprout, leaf, bloom].
 * A new plant starts at 0 points (seed); each later completion adds 1.
 */
export const STAGE_THRESHOLDS = Object.freeze([0, 1, 3, 6]);

/** Max completions counted per logical day. */
export const DAILY_CAP = 3;

/** Legacy alias used by the DOM jar until the Pixi scene replaces it. */
export const JAR_SLOTS = PLANT_SLOTS;

/** Hours before this belong to the previous logical day (keep in sync with the extension). */
export const DAY_RESET_HOUR = 4;

/**
 * @deprecated Forest-only mapping, still read by ActivityList until the next step.
 * The real mapping is per biome: BIOMES[id].speciesByKind.
 */
export const SPECIES_BY_KIND = BIOMES.forest.speciesByKind;