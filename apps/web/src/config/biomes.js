import { ACTIVITY_KIND } from "@/domain/types";

export const BIOME_ID = Object.freeze({
  FOREST: "forest",
  DESERT: "desert",
  TROPICAL: "tropical",
});

export const BIOMES = Object.freeze({
  [BIOME_ID.FOREST]: {
    id: BIOME_ID.FOREST,
    label: "Hutan berlumut",
    palette: {
      gravel: [0x6f7f59, 0x82905d, 0x94a46a],
      soil: [0x3b2a1f, 0x4a3628, 0x5a4331],
      stone: [0x667552, 0x7a8a62, 0x8a9868],
      glass: 0xcfe8d8,
    },
    speciesByKind: {
      [ACTIVITY_KIND.BODY]: "fern",
      [ACTIVITY_KIND.SOCIAL]: "flower",
      [ACTIVITY_KIND.CALM]: "moss",
      [ACTIVITY_KIND.CREATIVE]: "mushroom",
    },
  },

  [BIOME_ID.DESERT]: {
    id: BIOME_ID.DESERT,
    label: "Gurun",
    palette: {
      gravel: [0xb9a98a, 0xcdbf9f, 0xdfd2b3],
      soil: [0xc9a66b, 0xd8b87d, 0xe6c995],
      stone: [0x9c8a72, 0xb09c82, 0xc4b092],
      glass: 0xf3e6c8,
    },
    speciesByKind: {
      [ACTIVITY_KIND.BODY]: "cactus",
      [ACTIVITY_KIND.SOCIAL]: "cactus-flower",
      [ACTIVITY_KIND.CALM]: "succulent",
      [ACTIVITY_KIND.CREATIVE]: "agave",
    },
  },

  [BIOME_ID.TROPICAL]: {
    id: BIOME_ID.TROPICAL,
    label: "Tropis",
    palette: {
      gravel: [0x5c6b55, 0x6f8062, 0x829470],
      soil: [0x2f1f1a, 0x402a22, 0x52372c],
      stone: [0x5f6a66, 0x75827c, 0x8b9a92],
      glass: 0xc8ecdd,
    },
    speciesByKind: {
      [ACTIVITY_KIND.BODY]: "banana-leaf",
      [ACTIVITY_KIND.SOCIAL]: "hibiscus",
      [ACTIVITY_KIND.CALM]: "tropical-fern",
      [ACTIVITY_KIND.CREATIVE]: "orchid",
    },
  },
});

export const BIOME_IDS = Object.freeze(Object.keys(BIOMES));

/** Every species id across all biomes. Used to validate stored data. */
export const ALL_SPECIES = Object.freeze(
  BIOME_IDS.flatMap((id) => Object.values(BIOMES[id].speciesByKind))
);

export const SPECIES_NAMES = Object.freeze({
  fern: "Pakis",
  flower: "Bunga",
  moss: "Lumut",
  mushroom: "Jamur",
  cactus: "Kaktus",
  "cactus-flower": "Kaktus berbunga",
  succulent: "Sukulen",
  agave: "Agave",
  "banana-leaf": "Daun pisang",
  hibiscus: "Kembang sepatu",
  "tropical-fern": "Pakis tropis",
  orchid: "Anggrek",
});