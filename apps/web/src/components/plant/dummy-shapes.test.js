import { describe, expect, it } from "vitest";
import { SPECIES } from "@/domain/types";
import { ANIMATED_PARTS, GRID, PART } from "@/components/plant/sprite-contract";
import { DUMMY_COLORS, cssColor, shapesFor } from "@/components/plant/dummy-shapes";

const ALL_SPECIES = Object.values(SPECIES);
const STAGES = [0, 1, 2, 3];
const PARTS = Object.values(PART);

const area = (shapes) => shapes.reduce((sum, s) => sum + s.w * s.h, 0);

describe("shapesFor", () => {
  it("returns shapes for every species and stage", () => {
    for (const species of ALL_SPECIES) {
      for (const stage of STAGES) {
        expect(shapesFor(species, stage).length).toBeGreaterThan(0);
      }
    }
  });

  it("keeps every shape on integer coordinates inside the grid", () => {
    for (const species of ALL_SPECIES) {
      for (const stage of STAGES) {
        for (const s of shapesFor(species, stage)) {
          const label = `${species} stage ${stage} ${s.part}`;
          for (const key of ["x", "y", "w", "h"]) {
            expect(Number.isInteger(s[key]), `${label}: ${key} is not an integer`).toBe(true);
          }
          expect(s.w, label).toBeGreaterThan(0);
          expect(s.h, label).toBeGreaterThan(0);
          expect(s.x, label).toBeGreaterThanOrEqual(0);
          expect(s.y, label).toBeGreaterThanOrEqual(0);
          expect(s.x + s.w, label).toBeLessThanOrEqual(GRID);
          expect(s.y + s.h, label).toBeLessThanOrEqual(GRID);
        }
      }
    }
  });

  it("only uses known parts and known colors", () => {
    for (const species of ALL_SPECIES) {
      for (const stage of STAGES) {
        for (const s of shapesFor(species, stage)) {
          expect(PARTS).toContain(s.part);
          expect(Object.keys(DUMMY_COLORS)).toContain(s.color);
        }
      }
    }
  });

  it("makes a seed (stage 0) from static parts only", () => {
    for (const species of ALL_SPECIES) {
      for (const s of shapesFor(species, 0)) expect(s.part).toBe(PART.BASE);
    }
  });

  it("gives every grown stage a stem, a top, and something that can move", () => {
    for (const species of ALL_SPECIES) {
      for (const stage of [1, 2, 3]) {
        const parts = shapesFor(species, stage).map((s) => s.part);
        expect(parts, `${species} ${stage}`).toContain(PART.STEM);
        expect(parts, `${species} ${stage}`).toContain(PART.TOP);
        expect(parts.some((p) => ANIMATED_PARTS.includes(p)), `${species} ${stage}`).toBe(true);
      }
    }
  });

  it("makes each stage visibly bigger than the one before", () => {
    for (const species of ALL_SPECIES) {
      for (const stage of [1, 2, 3]) {
        expect(area(shapesFor(species, stage)), `${species} ${stage}`).toBeGreaterThan(
          area(shapesFor(species, stage - 1)),
        );
      }
    }
  });

  it("clamps a bad stage instead of failing", () => {
    expect(shapesFor(SPECIES.FERN, 99)).toEqual(shapesFor(SPECIES.FERN, 3));
    expect(shapesFor(SPECIES.FERN, -1)).toEqual(shapesFor(SPECIES.FERN, 0));
  });

  it("returns nothing for an unknown species", () => {
    expect(shapesFor("cactus", 2)).toEqual([]);
  });
});

describe("cssColor", () => {
  it("builds a CSS variable with a fallback", () => {
    expect(cssColor("leaf")).toBe("var(--color-leaf, #5aa469)");
  });

  it("falls back to currentColor for an unknown name", () => {
    expect(cssColor("nope")).toBe("currentColor");
  });
});