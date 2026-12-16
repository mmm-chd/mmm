// Static biome catalog owned by the backend. Visual palettes and renderers stay
// in the frontend; this only defines the domain identity and plant species.

export const BIOMES = Object.freeze({
  forest: {
    id: "forest",
    label: "Hutan berlumut",
    plants: ["fern", "flower", "moss", "mushroom"]
  },
  desert: {
    id: "desert",
    label: "Gurun",
    plants: ["cactus", "cactus-flower", "succulent", "agave"]
  },
  tropical: {
    id: "tropical",
    label: "Tropis",
    plants: ["banana-leaf", "hibiscus", "tropical-fern", "orchid"]
  }
});

export const BIOME_IDS = Object.freeze(Object.keys(BIOMES));

export function isBiome(id) {
  return typeof id === "string" && Object.hasOwn(BIOMES, id);
}

export function getBiome(id) {
  return isBiome(id) ? BIOMES[id] : null;
}

/** Stable element id for a plant species ("cactus-flower" -> "plant_cactus_flower"). */
export function plantElementId(species) {
  return `plant_${String(species).replaceAll("-", "_")}`;
}
