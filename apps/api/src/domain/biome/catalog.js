// Static biome catalog owned by the backend. Only identity lives here; each
// biome owns its element inventory and formation in definitions/.

export const BIOMES = Object.freeze({
  forest: {
    id: "forest",
    label: "Hutan berlumut"
  },
  tropical: {
    id: "tropical",
    label: "Tropis"
  }
});

export const BIOME_IDS = Object.freeze(Object.keys(BIOMES));

export const BIOME_ELEMENT_TYPES = Object.freeze([
  "plant",
  "prop",
  "transient"
]);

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
