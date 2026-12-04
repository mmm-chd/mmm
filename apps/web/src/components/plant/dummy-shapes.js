import { SPECIES } from "@/domain/types";
import { PART, clampStage } from "@/components/plant/sprite-contract";

/** name -> [CSS variable, fallback color]. Rename the variables to match your palette in globals.css. */
export const DUMMY_COLORS = Object.freeze({
  soil: ["--color-soil", "#6b4a2f"],
  stem: ["--color-stem", "#3f7d4e"],
  leaf: ["--color-leaf", "#5aa469"],
  leafDark: ["--color-leaf-dark", "#3e7f51"],
  petal: ["--color-petal", "#f28fad"],
  center: ["--color-sun", "#f6c945"],
  moss: ["--color-moss", "#7a9a3c"],
  mossLight: ["--color-moss-light", "#a2c256"],
  spore: ["--color-spore", "#f2e8cf"],
  stalk: ["--color-stalk", "#efe4d0"],
  cap: ["--color-cap", "#d1495b"],
  spot: ["--color-spot", "#fff4e6"],
});

/** CSS value for a color name, e.g. "var(--color-leaf, #5aa469)". */
export function cssColor(name) {
  const entry = DUMMY_COLORS[name];
  return entry ? `var(${entry[0]}, ${entry[1]})` : "currentColor";
}

/**
 * One rectangle on the sprite grid.
 * @typedef {Object} Shape
 * @property {string} part   one of PART
 * @property {number} x
 * @property {number} y
 * @property {number} w
 * @property {number} h
 * @property {string} color  key of DUMMY_COLORS
 */

const r = (part, x, y, w, h, color) => ({ part, x, y, w, h, color });

const { BASE, STEM, LEAF_L, LEAF_R, TOP } = PART;

const SEED_COLOR = Object.freeze({
  [SPECIES.FERN]: "leaf",
  [SPECIES.FLOWER]: "petal",
  [SPECIES.MOSS]: "moss",
  [SPECIES.MUSHROOM]: "cap",
});

function fern(stage) {
  switch (stage) {
    case 1:
      return [
        r(STEM, 15, 24, 2, 7, "stem"),
        r(LEAF_L, 12, 25, 3, 2, "leaf"),
        r(LEAF_R, 17, 24, 3, 2, "leaf"),
        r(TOP, 15, 22, 2, 2, "leaf"),
      ];
    case 2:
      return [
        r(STEM, 15, 17, 2, 14, "stem"),
        r(LEAF_L, 10, 24, 5, 2, "leaf"),
        r(LEAF_L, 11, 20, 4, 2, "leaf"),
        r(LEAF_R, 17, 22, 5, 2, "leaf"),
        r(LEAF_R, 17, 18, 4, 2, "leaf"),
        r(TOP, 14, 13, 4, 4, "leaf"),
      ];
    default:
      return [
        r(STEM, 15, 11, 2, 20, "stem"),
        r(LEAF_L, 8, 26, 7, 2, "leaf"),
        r(LEAF_L, 9, 21, 6, 2, "leaf"),
        r(LEAF_L, 11, 16, 4, 2, "leaf"),
        r(LEAF_R, 17, 24, 7, 2, "leaf"),
        r(LEAF_R, 17, 19, 6, 2, "leaf"),
        r(LEAF_R, 17, 14, 4, 2, "leaf"),
        r(TOP, 14, 7, 4, 4, "leafDark"),
        r(TOP, 15, 5, 2, 2, "leafDark"),
      ];
  }
}

function flower(stage) {
  switch (stage) {
    case 1:
      return [
        r(STEM, 15, 24, 2, 7, "stem"),
        r(LEAF_L, 12, 26, 3, 2, "leaf"),
        r(LEAF_R, 17, 25, 3, 2, "leaf"),
        r(TOP, 15, 22, 2, 2, "leaf"),
      ];
    case 2:
      return [
        r(STEM, 15, 17, 2, 14, "stem"),
        r(LEAF_L, 10, 25, 5, 2, "leaf"),
        r(LEAF_R, 17, 22, 5, 2, "leaf"),
        r(TOP, 14, 14, 4, 3, "leaf"),
        r(TOP, 15, 12, 2, 2, "petal"),
      ];
    default:
      return [
        r(STEM, 15, 14, 2, 17, "stem"),
        r(LEAF_L, 9, 26, 6, 2, "leaf"),
        r(LEAF_L, 11, 21, 4, 2, "leaf"),
        r(LEAF_R, 17, 24, 6, 2, "leaf"),
        r(LEAF_R, 17, 19, 4, 2, "leaf"),
        r(TOP, 14, 4, 4, 3, "petal"),
        r(TOP, 14, 11, 4, 3, "petal"),
        r(TOP, 10, 7, 4, 4, "petal"),
        r(TOP, 18, 7, 4, 4, "petal"),
        r(TOP, 14, 7, 4, 4, "center"),
      ];
  }
}

// Moss has no stem: STEM is the main body, LEAF_L/LEAF_R are the side clumps.
function moss(stage) {
  switch (stage) {
    case 1:
      return [
        r(STEM, 12, 28, 8, 3, "moss"),
        r(LEAF_L, 10, 29, 2, 2, "moss"),
        r(LEAF_R, 20, 29, 2, 2, "moss"),
        r(TOP, 14, 26, 4, 2, "mossLight"),
      ];
    case 2:
      return [
        r(STEM, 9, 26, 14, 5, "moss"),
        r(LEAF_L, 7, 28, 2, 3, "moss"),
        r(LEAF_R, 23, 28, 2, 3, "moss"),
        r(TOP, 11, 23, 4, 3, "mossLight"),
        r(TOP, 17, 22, 4, 4, "mossLight"),
      ];
    default:
      return [
        r(STEM, 6, 24, 20, 7, "moss"),
        r(LEAF_L, 4, 27, 2, 4, "moss"),
        r(LEAF_R, 26, 27, 2, 4, "moss"),
        r(TOP, 8, 20, 5, 4, "mossLight"),
        r(TOP, 15, 18, 6, 6, "mossLight"),
        r(TOP, 22, 21, 3, 3, "mossLight"),
        r(TOP, 12, 17, 2, 2, "spore"),
        r(TOP, 18, 15, 2, 2, "spore"),
      ];
  }
}

// Mushroom: STEM is the stalk, TOP is the cap, LEAF_L/LEAF_R are the cap edges.
function mushroom(stage) {
  switch (stage) {
    case 1:
      return [r(STEM, 15, 27, 2, 4, "stalk"), r(TOP, 13, 25, 6, 3, "cap")];
    case 2:
      return [
        r(STEM, 14, 23, 4, 8, "stalk"),
        r(TOP, 11, 19, 10, 5, "cap"),
        r(LEAF_L, 9, 22, 2, 2, "cap"),
        r(LEAF_R, 21, 22, 2, 2, "cap"),
      ];
    default:
      return [
        r(STEM, 14, 20, 4, 11, "stalk"),
        r(TOP, 8, 11, 16, 8, "cap"),
        r(TOP, 10, 9, 12, 2, "cap"),
        r(TOP, 12, 13, 2, 2, "spot"),
        r(TOP, 18, 12, 3, 3, "spot"),
        r(TOP, 15, 16, 2, 2, "spot"),
        r(LEAF_L, 6, 15, 2, 3, "cap"),
        r(LEAF_R, 24, 15, 2, 3, "cap"),
      ];
  }
}

const BUILDERS = Object.freeze({
  [SPECIES.FERN]: fern,
  [SPECIES.FLOWER]: flower,
  [SPECIES.MOSS]: moss,
  [SPECIES.MUSHROOM]: mushroom,
});

/**
 * All shapes for a species at a growth stage, in draw order. Unknown species give [].
 * @param {string} species
 * @param {number} stage
 * @returns {Shape[]}
 */
export function shapesFor(species, stage) {
  const build = BUILDERS[species];
  if (!build) return [];

  const s = clampStage(stage);
  if (s === 0) {
    return [r(BASE, 12, 30, 8, 2, "soil"), r(BASE, 15, 28, 2, 2, SEED_COLOR[species])];
  }
  return [r(BASE, 11, 30, 10, 2, "soil"), ...build(s)];
}