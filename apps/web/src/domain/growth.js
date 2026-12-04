import { JAR_SLOTS, SPECIES_BY_KIND, STAGE_THRESHOLDS } from "@/config/growth";
import { GROWTH_STAGE } from "@/domain/types";

/** @param {number} points */
export function stageForPoints(points) {
  let stage = 0;
  STAGE_THRESHOLDS.forEach((min, index) => {
    if (points >= min) stage = index;
  });
  return stage;
}

/** @param {import("@/domain/types").Plant} plant */
export function isBloomed(plant) {
  return stageForPoints(plant.points) >= GROWTH_STAGE.BLOOM;
}

/**
 * Apply one completion to a jar. Returns a new jar; never mutates the input.
 * @param {import("@/domain/types").Jar} jar
 * @param {import("@/domain/types").Completion} completion
 * @returns {import("@/domain/types").Jar}
 */
export function applyCompletion(jar, completion) {
  const species = SPECIES_BY_KIND[completion.kind];
  if (!species) return jar;

  const growingIndex = jar.plants.findIndex(
    (plant) => plant.species === species && !isBloomed(plant),
  );

  if (growingIndex !== -1) {
    const plants = jar.plants.map((plant, index) =>
      index === growingIndex ? { ...plant, points: plant.points + 1 } : plant,
    );
    return { ...jar, plants };
  }

  if (jar.plants.length >= JAR_SLOTS) return jar;

  const slot = jar.plants.length;
  const seed = { id: `${jar.month}-${slot}`, species, points: 0, slot };
  return { ...jar, plants: [...jar.plants, seed] };
}