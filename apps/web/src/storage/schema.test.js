import { describe, expect, it } from "vitest";
import { BUILD_SEQUENCE, PLANT_SLOTS } from "@/config/build";
import { STATE_VERSION, createInitialState, parsePersisted } from "@/storage/schema";

const MONTH = "2026-12";
const LEN = BUILD_SEQUENCE.length;

const validState = () => ({
  version: 2,
  completions: [
    { id: "c1", date: "2026-12-04", sessionId: "s1", activityId: "walk", kind: "body" },
  ],
  jar: {
    month: MONTH,
    biome: { id: "forest", seed: 11 },
    shapeId: "round",
    buildStep: LEN,
    plants: [{ id: "2026-12-0", species: "fern", points: 2, slot: 0 }],
  },
  archive: [
    {
      month: "2026-11",
      biome: { id: "desert", seed: 22 },
      shapeId: "round",
      buildStep: LEN,
      plants: [{ id: "2026-11-0", species: "cactus", points: 6, slot: 0 }],
    },
  ],
});

describe("parsePersisted", () => {
  it("uses version 2", () => {
    expect(STATE_VERSION).toBe(2);
  });

  it("round-trips a valid state (as JSON string)", () => {
    const state = validState();
    expect(parsePersisted(JSON.stringify(state), MONTH)).toEqual(state);
  });

  it("accepts an already-parsed object", () => {
    const state = validState();
    expect(parsePersisted(state, MONTH)).toEqual(state);
  });

  it("falls back to a fresh state for null or undefined", () => {
    expect(parsePersisted(null, MONTH, 5)).toEqual(createInitialState(MONTH, 5));
    expect(parsePersisted(undefined, MONTH, 5)).toEqual(createInitialState(MONTH, 5));
  });

  it("falls back to a fresh state for broken JSON", () => {
    expect(parsePersisted("{not json", MONTH, 5)).toEqual(createInitialState(MONTH, 5));
  });

  it("falls back to a fresh state for an old or unknown version", () => {
    expect(parsePersisted({ ...validState(), version: 1 }, MONTH, 5)).toEqual(
      createInitialState(MONTH, 5)
    );
    expect(parsePersisted({ ...validState(), version: 99 }, MONTH, 5)).toEqual(
      createInitialState(MONTH, 5)
    );
  });

  it("drops invalid completions but keeps valid ones", () => {
    const state = validState();
    state.completions.push({ id: "bad", date: "not-a-date", kind: "nope" });
    const result = parsePersisted(state, MONTH);
    expect(result.completions).toHaveLength(1);
    expect(result.completions[0].id).toBe("c1");
  });

  it("drops plants with an unknown species, bad points, or a slot outside the jar", () => {
    const state = validState();
    state.jar.plants.push(
      { id: "x1", species: "dragon", points: 1, slot: 1 },
      { id: "x2", species: "fern", points: -1, slot: 2 },
      { id: "x3", species: "fern", points: 1, slot: PLANT_SLOTS }
    );
    expect(parsePersisted(state, MONTH).jar.plants).toHaveLength(1);
  });

  it("accepts plants from any biome's species", () => {
    const state = validState();
    state.jar.plants.push({ id: "x4", species: "hibiscus", points: 1, slot: 1 });
    expect(parsePersisted(state, MONTH).jar.plants).toHaveLength(2);
  });

  it("keeps the first plant when two share a slot", () => {
    const state = validState();
    state.jar.plants.push({ id: "dup", species: "moss", points: 1, slot: 0 });
    const plants = parsePersisted(state, MONTH).jar.plants;
    expect(plants).toHaveLength(1);
    expect(plants[0].id).toBe("2026-12-0");
  });

  it("clamps the build step", () => {
    const high = validState();
    high.jar.plants = [];
    high.jar.buildStep = 99;
    expect(parsePersisted(high, MONTH).jar.buildStep).toBe(LEN);

    const low = validState();
    low.jar.plants = [];
    low.jar.buildStep = -3;
    expect(parsePersisted(low, MONTH).jar.buildStep).toBe(0);

    const junk = validState();
    junk.jar.plants = [];
    junk.jar.buildStep = 2.5;
    expect(parsePersisted(junk, MONTH).jar.buildStep).toBe(0);
  });

  it("treats a jar with plants as fully built", () => {
    const state = validState();
    state.jar.buildStep = 2;
    expect(parsePersisted(state, MONTH).jar.buildStep).toBe(LEN);
  });

  it("replaces an unusable jar with a fresh one", () => {
    const fresh = createInitialState(MONTH, 5).jar;
    expect(parsePersisted({ ...validState(), jar: "oops" }, MONTH, 5).jar).toEqual(fresh);
  });

  it("replaces a jar with an unknown biome", () => {
    const state = validState();
    state.jar.biome = { id: "moon", seed: 1 };
    expect(parsePersisted(state, MONTH, 5).jar).toEqual(createInitialState(MONTH, 5).jar);
  });

  it("drops unusable archive entries", () => {
    const state = validState();
    state.archive.push(null, { month: "bad", biome: { id: "forest", seed: 1 }, plants: [] });
    expect(parsePersisted(state, MONTH).archive).toHaveLength(1);
  });
});

describe("createInitialState", () => {
  it("starts with an unbuilt jar for the month", () => {
    const state = createInitialState(MONTH, 5);
    expect(state.jar).toMatchObject({ month: MONTH, buildStep: 0, plants: [] });
    expect(state.completions).toEqual([]);
    expect(state.archive).toEqual([]);
  });

  it("picks the same biome for the same seed", () => {
    expect(createInitialState(MONTH, 5).jar.biome).toEqual(createInitialState(MONTH, 5).jar.biome);
  });
});