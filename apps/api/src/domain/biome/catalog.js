// Static biome catalog owned by the backend. Visual palettes and renderers stay
// in the frontend; this defines the domain identity and the biome element
// inventory (plants, props, transient effects).

export const BIOME_ELEMENT_TYPES = Object.freeze([
  "plant",
  "prop",
  "transient"
]);

// Plants share the same visual stage range (seed..bloom) across biomes.
function plants(...species) {
  return species.map((id) => ({
    id,
    type: "plant",
    maxStage: 3,
    required: true
  }));
}

export const BIOMES = Object.freeze({
  forest: {
    id: "forest",
    label: "Hutan berlumut",
    elements: plants("fern", "flower", "moss", "mushroom")
  },
  desert: {
    id: "desert",
    label: "Gurun",
    elements: plants("cactus", "cactus-flower", "succulent", "agave")
  },
  tropical: {
    id: "tropical",
    label: "Tropis",
    elements: plants("banana-leaf", "hibiscus", "tropical-fern", "orchid")
  }
});

export const BIOME_IDS = Object.freeze(Object.keys(BIOMES));

export function isBiome(id) {
  return typeof id === "string" && Object.hasOwn(BIOMES, id);
}

export function getBiome(id) {
  return isBiome(id) ? BIOMES[id] : null;
}

export function elementsOfType(biome, type) {
  return (biome?.elements ?? []).filter((element) => element.type === type);
}

/** Stable element id for a plant species ("cactus-flower" -> "plant_cactus_flower"). */
export function plantElementId(species) {
  return `plant_${String(species).replaceAll("-", "_")}`;
}
