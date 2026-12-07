import { ACTIVITY_KIND, SPECIES } from "@/domain/types";

/** Which plant each kind of activity grows. */
export const SPECIES_BY_KIND = Object.freeze({
  [ACTIVITY_KIND.BODY]: SPECIES.FERN,
  [ACTIVITY_KIND.SOCIAL]: SPECIES.FLOWER,
  [ACTIVITY_KIND.CALM]: SPECIES.MOSS,
  [ACTIVITY_KIND.CREATIVE]: SPECIES.MUSHROOM,
});

/**
 * Minimum points for each stage: [seed, sprout, leaf, bloom].
 * A new plant starts at 0 points (seed); each later completion adds 1.
 */
export const STAGE_THRESHOLDS = Object.freeze([0, 1, 3, 6]);

/** Max completions counted per logical day. */
export const DAILY_CAP = 3;

/** Max plants in one monthly jar. */
export const JAR_SLOTS = 8;

/** Hours before this belong to the previous logical day (keep in sync with the extension). */
export const DAY_RESET_HOUR = 4;