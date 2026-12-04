import { describe, expect, it } from "vitest";
import { selectPlantsWithStage, selectToday } from "@/store/selectors";
import { createInitialState } from "@/storage/schema";
import { DAILY_CAP } from "@/config/growth";

const DAY = "2026-12-04";

const completion = (date, activityId) => ({
  id: `${date}-${activityId}`,
  date,
  sessionId: "s1",
  activityId,
  kind: "body",
});

const stateWith = (completions) => ({
  hydrated: true,
  isDemo: false,
  day: DAY,
  data: { ...createInitialState("2026-12"), completions },
});

describe("selectToday", () => {
  it("returns neutral values before hydration", () => {
    const state = { hydrated: false, isDemo: false, day: null, data: createInitialState("0000-00") };
    expect(selectToday(state)).toEqual({
      day: null,
      completions: [],
      doneIds: [],
      capReached: false,
      remaining: DAILY_CAP,
    });
  });

  it("counts only today's completions", () => {
    const state = stateWith([
      completion("2026-12-03", "walk"),
      completion(DAY, "stretch"),
    ]);
    const today = selectToday(state);
    expect(today.doneIds).toEqual(["stretch"]);
    expect(today.remaining).toBe(DAILY_CAP - 1);
    expect(today.capReached).toBe(false);
  });

  it("reports the cap as reached", () => {
    const state = stateWith([
      completion(DAY, "walk"),
      completion(DAY, "stretch"),
      completion(DAY, "sunlight"),
    ]);
    const today = selectToday(state);
    expect(today.capReached).toBe(true);
    expect(today.remaining).toBe(0);
  });
});

describe("selectPlantsWithStage", () => {
  const jar = {
    month: "2026-12",
    plants: [
      { id: "a", species: "fern", points: 0, slot: 0 },
      { id: "b", species: "moss", points: 3, slot: 1 },
      { id: "c", species: "flower", points: 6, slot: 2 },
    ],
  };

  it("adds the derived stage", () => {
    expect(selectPlantsWithStage(jar).map((p) => p.stage)).toEqual([0, 2, 3]);
  });

  it("does not mutate the jar", () => {
    const snapshot = JSON.stringify(jar);
    selectPlantsWithStage(jar);
    expect(JSON.stringify(jar)).toBe(snapshot);
  });
});