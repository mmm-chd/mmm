import { describe, expect, it } from "vitest";
import { BUILD_SEQUENCE } from "@/config/build";
import { isBiome } from "@/domain/biome";
import { createEmptyJar, hasProgress, rolloverIfNeeded } from "@/domain/rollover";

const LEN = BUILD_SEQUENCE.length;
const plant = { id: "2026-11-0", species: "fern", points: 2, slot: 0 };

const jar = (month, { biome = "forest", buildStep = LEN, plants = [plant] } = {}) => ({
  month,
  biome: { id: biome, seed: 5 },
  buildStep,
  plants,
});

const stateWith = (current) => ({ version: 2, completions: [], jar: current, archive: [] });

describe("createEmptyJar", () => {
  it("starts unbuilt with the given biome", () => {
    expect(createEmptyJar("2026-12", { id: "desert", seed: 3 })).toEqual({
      month: "2026-12",
      biome: { id: "desert", seed: 3 },
      shapeId: null,
      buildStep: 0,
      plants: [],
    });
  });
});

describe("hasProgress", () => {
  it("is false for an untouched jar", () => {
    expect(hasProgress(jar("2026-11", { buildStep: 0, plants: [] }))).toBe(false);
  });

  it("is true once anything is built or planted", () => {
    expect(hasProgress(jar("2026-11", { buildStep: 1, plants: [] }))).toBe(true);
    expect(hasProgress(jar("2026-11", { buildStep: LEN, plants: [plant] }))).toBe(true);
  });
});

describe("rolloverIfNeeded", () => {
  it("returns the same state within the same month", () => {
    const state = stateWith(jar("2026-12"));
    expect(rolloverIfNeeded(state, "2026-12")).toBe(state);
  });

  it("archives the old jar and starts a new unbuilt one", () => {
    const old = jar("2026-11");
    const next = rolloverIfNeeded(stateWith(old), "2026-12", 9);
    expect(next.archive).toEqual([old]);
    expect(next.jar.month).toBe("2026-12");
    expect(next.jar.buildStep).toBe(0);
    expect(next.jar.plants).toEqual([]);
    expect(isBiome(next.jar.biome)).toBe(true);
  });

  it("never gives the new jar the same biome as the old one", () => {
    for (const biome of ["forest", "desert", "tropical"]) {
      for (const seed of [0, 1, 2, 3, 99, 12345]) {
        const next = rolloverIfNeeded(stateWith(jar("2026-11", { biome })), "2026-12", seed);
        expect(next.jar.biome.id).not.toBe(biome);
      }
    }
  });

  it("stores the seed it was given", () => {
    expect(rolloverIfNeeded(stateWith(jar("2026-11")), "2026-12", 42).jar.biome.seed).toBe(42);
  });

  it("does not archive an untouched jar", () => {
    const next = rolloverIfNeeded(
      stateWith(jar("2026-11", { buildStep: 0, plants: [] })),
      "2026-12"
    );
    expect(next.archive).toEqual([]);
    expect(next.jar.month).toBe("2026-12");
  });

  it("archives a jar that only has build progress", () => {
    const partial = jar("2026-11", { buildStep: 3, plants: [] });
    expect(rolloverIfNeeded(stateWith(partial), "2026-12").archive).toEqual([partial]);
  });

  it("ignores a month earlier than the current jar", () => {
    const state = stateWith(jar("2026-12"));
    expect(rolloverIfNeeded(state, "2026-11")).toBe(state);
  });

  it("keeps older archived jars in order", () => {
    const first = jar("2026-10");
    const state = { ...stateWith(jar("2026-11")), archive: [first] };
    const next = rolloverIfNeeded(state, "2026-12");
    expect(next.archive.map((j) => j.month)).toEqual(["2026-10", "2026-11"]);
  });

  it("copes with a legacy jar that has no biome", () => {
    const legacy = { month: "2026-11", plants: [plant] };
    const next = rolloverIfNeeded(stateWith(legacy), "2026-12", 7);
    expect(isBiome(next.jar.biome)).toBe(true);
    expect(next.archive).toHaveLength(1);
  });
});