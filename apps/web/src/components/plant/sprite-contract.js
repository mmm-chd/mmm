import { SPECIES } from "@/domain/types";

/** Sprite grid: every sprite is drawn on a GRID x GRID square (viewBox "0 0 32 32"). */
export const GRID = 32;
export const MAX_STAGE = 3;

export const PART = Object.freeze({
  BASE: "base",
  STEM: "stem",
  LEAF_L: "leaf-l",
  LEAF_R: "leaf-r",
  TOP: "top",
});

/** Draw order: first is drawn first (behind). */
export const PART_ORDER = Object.freeze([
  PART.BASE,
  PART.STEM,
  PART.LEAF_L,
  PART.LEAF_R,
  PART.TOP,
]);

/** CSS class for each part, defined in styles/sprites.css. Real SVG sprites must use these too. */
export const PART_CLASS = Object.freeze(
  Object.fromEntries(PART_ORDER.map((part) => [part, `plant__${part}`])),
);

/** Parts that move during the idle animation. */
export const ANIMATED_PARTS = Object.freeze([PART.LEAF_L, PART.LEAF_R, PART.TOP]);

export const SPECIES_LABEL = Object.freeze({
  [SPECIES.FERN]: "Pakis",
  [SPECIES.FLOWER]: "Bunga",
  [SPECIES.MOSS]: "Lumut",
  [SPECIES.MUSHROOM]: "Jamur",
});

export const STAGE_LABEL = Object.freeze(["biji", "tunas", "daun", "berbunga"]);

/** Force any input into a valid stage 0..MAX_STAGE. */
export function clampStage(stage) {
  const n = Number(stage);
  if (!Number.isFinite(n)) return 0;
  return Math.min(MAX_STAGE, Math.max(0, Math.trunc(n)));
}

/** Screen-reader text, e.g. "Pakis, tunas". */
export function describePlant(species, stage) {
  return `${SPECIES_LABEL[species] ?? "Tanaman"}, ${STAGE_LABEL[clampStage(stage)]}`;
}