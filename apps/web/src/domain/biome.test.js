import { describe, expect, it } from "vitest";
import { ALL_SPECIES, BIOMES, BIOME_IDS } from "@/config/biomes";
import { BIOME_REVEAL_STEP, BUILD_SEQUENCE } from "@/config/build";
import { ACTIVITY_KIND } from "@/domain/types";
import {
  MAX_GRASS_LEVEL,
  buildProgress,
  buildStepOf,
  describeEffect,
  grassLevel,
  isBiome,
  isBiomeRevealed,
  isBuilt,
  pickBiome,
  seededUnit,
  speciesForKind,
} from "@/domain/biome";

const LEN = BUILD_SEQUENCE.length;
const GRASS_START = BUILD_SEQUENCE.indexOf("grass-1");

const jarAt = (buildStep, biome = "forest") => ({
  month: "2026-12",
  biome: { id: biome, seed: 1 },
  buildStep,
  plants: [],
});

describe("config", () => {
  it("builds from gravel and ends with the three grass steps", () => {
    expect(BUILD_SEQUENCE[0]).toBe("gravel");
    expect(BUILD_SEQUENCE.slice(-3)).toEqual(["grass-1", "grass-2", "grass-3"]);
  });

  it("reveals the biome right after the seeds are planted", () => {
    expect(BIOME_REVEAL_STEP).toBe(BUILD_SEQUENCE.indexOf("seeds") + 1);
  });

  it("maps every activity kind to a species in every biome", () => {
    for (const id of BIOME_IDS) {
      for (const kind of Object.values(ACTIVITY_KIND)) {
        expect(BIOMES[id].speciesByKind[kind], `${id} / ${kind}`).toBeTruthy();
      }
    }
  });

  it("uses unique species ids across all biomes", () => {
    expect(new Set(ALL_SPECIES).size).toBe(ALL_SPECIES.length);
    expect(ALL_SPECIES).toHaveLength(BIOME_IDS.length * Object.values(ACTIVITY_KIND).length);
  });

  it("gives every biome a label and a palette", () => {
    for (const id of BIOME_IDS) {
      expect(BIOMES[id].label.length).toBeGreaterThan(0);
      expect(BIOMES[id].palette.gravel).toHaveLength(3);
      expect(BIOMES[id].palette.soil).toHaveLength(3);
      expect(BIOMES[id].palette.stone).toHaveLength(3);
    }
  });
});

describe("seededUnit", () => {
  it("stays within [0, 1)", () => {
    for (let seed = 0; seed < 200; seed += 1) {
      const value = seededUnit(seed * 7919);
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });

  it("is deterministic", () => {
    expect(seededUnit(123)).toBe(seededUnit(123));
  });

  it("differs between seeds", () => {
    expect(seededUnit(1)).not.toBe(seededUnit(2));
  });

  it("treats junk as seed 0", () => {
    expect(seededUnit(NaN)).toBe(seededUnit(0));
    expect(seededUnit(undefined)).toBe(seededUnit(0));
  });
});

describe("pickBiome", () => {
  it("returns a valid biome", () => {
    expect(isBiome(pickBiome(123, null))).toBe(true);
  });

  it("is deterministic", () => {
    expect(pickBiome(555, "forest")).toEqual(pickBiome(555, "forest"));
  });

  it("stores the seed as a non-negative integer", () => {
    expect(pickBiome(42, null).seed).toBe(42);
    expect(pickBiome(3.9, null).seed).toBe(3);
    expect(pickBiome(NaN, null).seed).toBe(0);
  });

  it("never repeats the previous biome", () => {
    for (const previous of BIOME_IDS) {
      for (let i = 0; i < 100; i += 1) {
        expect(pickBiome(i * 7919, previous).id).not.toBe(previous);
      }
    }
  });

  it("can pick every biome when there is no previous one", () => {
    const seen = new Set();
    for (let i = 0; i < 300; i += 1) seen.add(pickBiome(i * 7919, null).id);
    expect([...seen].sort()).toEqual([...BIOME_IDS].sort());
  });
});

describe("isBiome", () => {
  it("accepts a known biome with an integer seed", () => {
    expect(isBiome({ id: "desert", seed: 10 })).toBe(true);
  });

  it("rejects bad input", () => {
    expect(isBiome({ id: "moon", seed: 10 })).toBe(false);
    expect(isBiome({ id: "forest", seed: 1.5 })).toBe(false);
    expect(isBiome({ id: "forest", seed: -1 })).toBe(false);
    expect(isBiome({ id: "forest" })).toBe(false);
    expect(isBiome(null)).toBe(false);
    expect(isBiome("forest")).toBe(false);
  });
});

describe("jar helpers", () => {
  it("clamps the build step and treats junk as 0", () => {
    expect(buildStepOf(jarAt(99))).toBe(LEN);
    expect(buildStepOf(jarAt(-2))).toBe(0);
    expect(buildStepOf(jarAt(2.5))).toBe(0);
    expect(buildStepOf({})).toBe(0);
    expect(buildStepOf(undefined)).toBe(0);
  });

  it("knows when the jar is built", () => {
    expect(isBuilt(jarAt(LEN))).toBe(true);
    expect(isBuilt(jarAt(LEN - 1))).toBe(false);
  });

  it("raises the grass level only during the grass steps", () => {
    expect(grassLevel(jarAt(0))).toBe(0);
    expect(grassLevel(jarAt(GRASS_START))).toBe(0);
    expect(grassLevel(jarAt(GRASS_START + 1))).toBe(1);
    expect(grassLevel(jarAt(LEN))).toBe(MAX_GRASS_LEVEL);
  });

  it("reveals the biome only after the seeds step", () => {
    expect(isBiomeRevealed(jarAt(BIOME_REVEAL_STEP - 1))).toBe(false);
    expect(isBiomeRevealed(jarAt(BIOME_REVEAL_STEP))).toBe(true);
  });

  it("reports build progress", () => {
    expect(buildProgress(jarAt(0))).toEqual({
      done: 0,
      total: LEN,
      built: false,
      next: "gravel",
    });
    expect(buildProgress(jarAt(LEN))).toEqual({
      done: LEN,
      total: LEN,
      built: true,
      next: null,
    });
  });

  it("finds the species of a kind in each biome", () => {
    expect(speciesForKind(jarAt(LEN, "forest"), ACTIVITY_KIND.BODY)).toBe("fern");
    expect(speciesForKind(jarAt(LEN, "desert"), ACTIVITY_KIND.BODY)).toBe("cactus");
    expect(speciesForKind(jarAt(LEN, "forest"), "nope")).toBeNull();
    expect(speciesForKind({ month: "2026-12", plants: [] }, ACTIVITY_KIND.BODY)).toBeNull();
  });

  it("describes what an activity would do", () => {
    expect(describeEffect(jarAt(0), ACTIVITY_KIND.BODY)).toEqual({ type: "build", part: "gravel" });
    expect(describeEffect(jarAt(3), ACTIVITY_KIND.CALM)).toEqual({ type: "build", part: "seeds" });
    expect(describeEffect(jarAt(LEN), ACTIVITY_KIND.CALM)).toEqual({ type: "grow", species: "moss" });
    expect(describeEffect(jarAt(LEN), "nope")).toEqual({ type: "none" });
  });
});