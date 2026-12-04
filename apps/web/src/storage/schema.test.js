import { describe, it, expect } from "vitest";
import { createInitialState, parsePersisted } from "@/storage/schema";

const MONTH = "2026-12";

const validState = () => ({
  version: 1,
  completions: [
    { id: "c1", date: "2026-12-04", sessionId: "s1", activityId: "walk", kind: "body" },
  ],
  jar: { month: MONTH, plants: [{ id: "2026-12-0", species: "fern", points: 2, slot: 0 }] },
  archive: [{ month: "2026-11", plants: [{ id: "2026-11-0", species: "moss", points: 6, slot: 0 }] }],
});

describe("parsePersisted", () => {
  it("round-trips a valid state (as JSON string)", () => {
    const state = validState();
    expect(parsePersisted(JSON.stringify(state), MONTH)).toEqual(state);
  });

  it("accepts an already-parsed object", () => {
    const state = validState();
    expect(parsePersisted(state, MONTH)).toEqual(state);
  });

  it("falls back to a fresh state for null or undefined", () => {
    expect(parsePersisted(null, MONTH)).toEqual(createInitialState(MONTH));
    expect(parsePersisted(undefined, MONTH)).toEqual(createInitialState(MONTH));
  });

  it("falls back to a fresh state for broken JSON", () => {
    expect(parsePersisted("{not json", MONTH)).toEqual(createInitialState(MONTH));
  });

  it("falls back to a fresh state for a wrong version", () => {
    expect(parsePersisted({ ...validState(), version: 99 }, MONTH)).toEqual(
      createInitialState(MONTH),
    );
  });

  it("drops invalid completions but keeps valid ones", () => {
    const state = validState();
    state.completions.push({ id: "bad", date: "not-a-date", kind: "nope" });
    const result = parsePersisted(state, MONTH);
    expect(result.completions).toHaveLength(1);
    expect(result.completions[0].id).toBe("c1");
  });

  it("drops invalid plants but keeps the jar", () => {
    const state = validState();
    state.jar.plants.push({ id: "x", species: "cactus", points: -1, slot: 1 });
    const result = parsePersisted(state, MONTH);
    expect(result.jar.plants).toHaveLength(1);
  });

  it("replaces an unusable jar with an empty one for the current month", () => {
    const state = { ...validState(), jar: "oops" };
    expect(parsePersisted(state, MONTH).jar).toEqual({ month: MONTH, plants: [] });
  });

  it("drops unusable archive entries", () => {
    const state = validState();
    state.archive.push(null, { month: "bad", plants: [] });
    expect(parsePersisted(state, MONTH).archive).toHaveLength(1);
  });
});