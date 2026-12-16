import { describe, expect, it } from "vitest";
import { previousDay, setPlantPoints, shiftCompletionsBack } from "@/dev/dev-actions";
import { createInitialState } from "@/storage/schema";

describe("previousDay", () => {
  it("goes back one day", () => {
    expect(previousDay("2026-12-04")).toBe("2026-12-03");
  });

  it("crosses month and year boundaries", () => {
    expect(previousDay("2026-12-01")).toBe("2026-11-30");
    expect(previousDay("2027-01-01")).toBe("2026-12-31");
  });

  it("goes back several days", () => {
    expect(previousDay("2026-12-04", 5)).toBe("2026-11-29");
  });

  it("returns invalid input unchanged", () => {
    expect(previousDay("abc")).toBe("abc");
  });
});

describe("shiftCompletionsBack", () => {
  const state = {
    ...createInitialState("2026-12"),
    completions: [
      { id: "1", date: "2026-12-04", sessionId: "s", activityId: "walk", kind: "body" },
      { id: "2", date: "2026-12-03", sessionId: "s", activityId: "read", kind: "calm" },
    ],
  };

  it("moves every completion date back", () => {
    expect(shiftCompletionsBack(state).completions.map((c) => c.date)).toEqual([
      "2026-12-03",
      "2026-12-02",
    ]);
  });

  it("does not mutate the original state", () => {
    shiftCompletionsBack(state);
    expect(state.completions[0].date).toBe("2026-12-04");
  });
});

describe("setPlantPoints", () => {
  const state = {
    ...createInitialState("2026-12"),
    jar: { month: "2026-12", plants: [{ id: "p0", species: "fern", points: 1, slot: 0 }] },
  };

  it("sets the points of the chosen plant", () => {
    expect(setPlantPoints(state, 0, 5).jar.plants[0].points).toBe(5);
  });

  it("ignores a missing plant", () => {
    expect(setPlantPoints(state, 3, 5)).toBe(state);
  });

  it("sanitizes bad values", () => {
    expect(setPlantPoints(state, 0, -4).jar.plants[0].points).toBe(0);
    expect(setPlantPoints(state, 0, NaN).jar.plants[0].points).toBe(0);
    expect(setPlantPoints(state, 0, 2.9).jar.plants[0].points).toBe(2);
  });

  it("does not mutate the original state", () => {
    setPlantPoints(state, 0, 5);
    expect(state.jar.plants[0].points).toBe(1);
  });
});