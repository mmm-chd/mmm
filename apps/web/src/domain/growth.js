import { PLANT_SLOTS } from "@/config/build";
import { STAGE_THRESHOLDS } from "@/config/growth";
import { buildStepOf, isBuilt, speciesForKind } from "@/domain/biome";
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
 * Phase A (not built yet): every completion advances one build step.
 * Phase B (built): the completion plants or grows a plant of this biome.
 * @param {import("@/domain/types").Jar} jar
 * @param {import("@/domain/types").Completion} completion
 * @returns {import("@/domain/types").Jar}
 */
export function applyCompletion(jar, completion) {
  if (!isBuilt(jar)) {
    return { ...jar, buildStep: buildStepOf(jar) + 1 };
  }

  const species = speciesForKind(jar, completion.kind);
  if (!species) return jar;

  const growingIndex = jar.plants.findIndex(
    (plant) => plant.species === species && !isBloomed(plant)
  );

  if (growingIndex !== -1) {
    const plants = jar.plants.map((plant, index) =>
      index === growingIndex ? { ...plant, points: plant.points + 1 } : plant
    );
    return { ...jar, plants };
  }

  if (jar.plants.length >= PLANT_SLOTS) return jar;

  const slot = jar.plants.length;
  const seed = { id: `${jar.month}-${slot}`, species, points: 0, slot };
  return { ...jar, plants: [...jar.plants, seed] };
}