import { describe, expect, it } from "vitest";
import { SPECIES } from "@/domain/types";
import {
  ANIMATED_PARTS,
  GRID,
  PART,
  PART_CLASS,
  PART_ORDER,
  SPECIES_LABEL,
  clampStage,
  describePlant,
} from "@/components/plant/sprite-contract";

describe("clampStage", () => {
  it("keeps valid stages", () => {
    expect([0, 1, 2, 3].map(clampStage)).toEqual([0, 1, 2, 3]);
  });

  it("clamps out-of-range values", () => {
    expect(clampStage(-2)).toBe(0);
    expect(clampStage(99)).toBe(3);
  });

  it("truncates decimals", () => {
    expect(clampStage(1.9)).toBe(1);
  });

  it("falls back to 0 for non-numbers", () => {
    expect(clampStage(undefined)).toBe(0);
    expect(clampStage("abc")).toBe(0);
    expect(clampStage(NaN)).toBe(0);
  });
});

describe("describePlant", () => {
  it("combines species and stage in Indonesian", () => {
    expect(describePlant(SPECIES.FERN, 1)).toBe("Pakis, tunas");
    expect(describePlant(SPECIES.MUSHROOM, 3)).toBe("Jamur, berbunga");
  });

  it("handles an unknown species and a bad stage", () => {
    expect(describePlant("cactus", 99)).toBe("Tanaman, berbunga");
  });
});

describe("contract constants", () => {
  it("has a label for every species", () => {
    for (const species of Object.values(SPECIES)) {
      expect(SPECIES_LABEL[species]).toBeTruthy();
    }
  });

  it("has a CSS class for every part", () => {
    expect(PART_CLASS[PART.STEM]).toBe("plant__stem");
    expect(PART_CLASS[PART.LEAF_L]).toBe("plant__leaf-l");
    expect(Object.keys(PART_CLASS)).toHaveLength(PART_ORDER.length);
  });

  it("only animates parts that exist", () => {
    for (const part of ANIMATED_PARTS) expect(PART_ORDER).toContain(part);
    expect(GRID).toBe(32);
  });
});