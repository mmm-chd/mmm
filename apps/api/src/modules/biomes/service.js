import { BIOME_IDS } from "../../domain/biome/catalog.js";
import { activeBiomeDefinition } from "../../domain/biome/definitions/index.js";
import * as prismaRepository from "./repository.js";

/** Static biome catalog; safe to expose without user data. */
export function listBiomes() {
  return BIOME_IDS.map((id) => {
    const definition = activeBiomeDefinition(id);

    return {
      id,
      label: definition.label,
      elements: definition.elements.map((element) => ({ ...element }))
    };
  });
}

/** Biomes the user has already obtained, plus the pity counters. */
export async function getCollection(
  userId,
  { repository = prismaRepository } = {}
) {
  const [assignments, pity] = await Promise.all([
    repository.groupAssignments(userId),
    repository.findPity(userId)
  ]);
  const items = assignments.map((row) => ({
    biomeId: row.biomeId,
    obtainedCount: row._count?._all ?? 0,
    firstObtainedAt: row._min?.createdAt ?? null
  }));

  return {
    items,
    pity: {
      pullsSinceNew: pity?.pullsSinceNew ?? 0,
      totalPulls: pity?.totalPulls ?? 0
    }
  };
}
