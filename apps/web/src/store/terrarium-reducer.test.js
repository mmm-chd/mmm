import { describe, expect, it } from "vitest";
import {
  NOTE_MAX_LENGTH,
  completeActivity,
  createInitialReducerState,
  hydrate,
  syncTime,
  terrariumReducer,
} from "@/store/terrarium-reducer";
import { createInitialState } from "@/storage/schema";
import { DAILY_CAP } from "@/config/growth";

const NOW = new Date(2026, 11, 4, 19, 0); // 4 Dec 2026, 19:00
const MONTH = "2026-12";
const DAY = "2026-12-04";

const ready = (data = createInitialState(MONTH), isDemo = false) =>
  terrariumReducer(createInitialReducerState(), hydrate({ data, isDemo, now: NOW }));

let counter = 0;
const complete = (state, activityId, extra = {}) =>
  terrariumReducer(
    state,
    completeActivity({ id: `id-${++counter}`, activityId, sessionId: "s1", now: NOW, ...extra }),
  );

describe("HYDRATE", () => {
  it("starts not hydrated", () => {
    expect(createInitialReducerState().hydrated).toBe(false);
  });

  it("marks the state as hydrated and sets the logical day and demo flag", () => {
    const state = ready(createInitialState(MONTH), true);
    expect(state).toMatchObject({ hydrated: true, isDemo: true, day: DAY });
  });

  it("archives a jar from an earlier month", () => {
    const plant = { id: "2026-11-0", species: "fern", points: 2, slot: 0 };
    const data = { ...createInitialState("2026-11"), jar: { month: "2026-11", plants: [plant] } };
    const state = ready(data);
    expect(state.data.jar.month).toBe(MONTH);
    expect(state.data.archive).toHaveLength(1);
  });
});

describe("COMPLETE_ACTIVITY", () => {
  it("is ignored before hydration", () => {
    const initial = createInitialReducerState();
    expect(complete(initial, "walk")).toBe(initial);
  });

  it("records the completion and plants a seed", () => {
    const state = complete(ready(), "walk");
    expect(state.data.completions).toHaveLength(1);
    expect(state.data.completions[0]).toMatchObject({
      date: DAY,
      sessionId: "s1",
      activityId: "walk",
      kind: "body",
    });
    expect(state.data.jar.plants[0]).toMatchObject({ species: "fern", points: 0 });
  });

  it("grows the same plant for another activity of the same kind", () => {
    const state = complete(complete(ready(), "walk"), "stretch");
    expect(state.data.jar.plants).toHaveLength(1);
    expect(state.data.jar.plants[0].points).toBe(1);
  });

  it("blocks the same activity twice on the same day", () => {
    const once = complete(ready(), "walk");
    expect(complete(once, "walk")).toBe(once);
  });

  it("blocks completions beyond the daily cap", () => {
    let state = ready();
    for (const id of ["walk", "stretch", "sunlight"]) state = complete(state, id);
    expect(state.data.completions).toHaveLength(DAILY_CAP);
    expect(complete(state, "read")).toBe(state);
  });

  it("ignores an unknown activity", () => {
    const state = ready();
    expect(complete(state, "does-not-exist")).toBe(state);
  });

  it("ignores a completion with an empty id or sessionId", () => {
    const state = ready();
    expect(complete(state, "walk", { id: "" })).toBe(state);
    expect(complete(state, "walk", { sessionId: "" })).toBe(state);
  });

  it("trims the note, drops empty notes, and limits the length", () => {
    expect(complete(ready(), "walk", { note: "  halo  " }).data.completions[0].note).toBe("halo");

    const blank = complete(ready(), "walk", { note: "   " }).data.completions[0];
    expect("note" in blank).toBe(false);

    const long = complete(ready(), "walk", { note: "x".repeat(500) }).data.completions[0];
    expect(long.note).toHaveLength(NOTE_MAX_LENGTH);
  });

  it("rolls the jar over first when the month has changed", () => {
    const plant = { id: "2026-11-0", species: "fern", points: 2, slot: 0 };
    const data = { ...createInitialState("2026-11"), jar: { month: "2026-11", plants: [plant] } };
    const november = new Date(2026, 10, 30, 19, 0);
    const start = terrariumReducer(
      createInitialReducerState(),
      hydrate({ data, isDemo: false, now: november }),
    );

    const next = terrariumReducer(
      start,
      completeActivity({
        id: "x1",
        activityId: "walk",
        sessionId: "s1",
        now: new Date(2026, 11, 1, 12, 0),
      }),
    );

    expect(next.data.archive.map((jar) => jar.month)).toEqual(["2026-11"]);
    expect(next.data.jar.month).toBe("2026-12");
    expect(next.data.jar.plants).toHaveLength(1);
  });

  it("does not mutate the previous state", () => {
    const state = ready();
    const snapshot = JSON.stringify(state);
    complete(state, "walk");
    expect(JSON.stringify(state)).toBe(snapshot);
  });
});

describe("SYNC_TIME", () => {
  it("is ignored before hydration", () => {
    const initial = createInitialReducerState();
    expect(terrariumReducer(initial, syncTime(NOW))).toBe(initial);
  });

  it("returns the same state when nothing changed", () => {
    const state = ready();
    expect(terrariumReducer(state, syncTime(NOW))).toBe(state);
  });

  it("updates the logical day when it changes", () => {
    const next = terrariumReducer(ready(), syncTime(new Date(2026, 11, 5, 12, 0)));
    expect(next.day).toBe("2026-12-05");
  });

  it("rolls over when a new month starts", () => {
    const plant = { id: "2026-12-0", species: "moss", points: 1, slot: 0 };
    const data = { ...createInitialState(MONTH), jar: { month: MONTH, plants: [plant] } };
    const next = terrariumReducer(ready(data), syncTime(new Date(2027, 0, 2, 12, 0)));
    expect(next.data.jar.month).toBe("2027-01");
    expect(next.data.archive.map((jar) => jar.month)).toEqual([MONTH]);
  });
});