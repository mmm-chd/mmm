import { describe, expect, it } from "vitest";
import { BUILD_SEQUENCE } from "@/config/build";
import { DAILY_CAP } from "@/config/growth";
import { createInitialState } from "@/storage/schema";
import {
  NOTE_MAX_LENGTH,
  completeActivity,
  createInitialReducerState,
  hydrate,
  syncTime,
  terrariumReducer,
} from "@/store/terrarium-reducer";

const NOW = new Date(2026, 11, 4, 19, 0); // 4 Dec 2026, 19:00
const MONTH = "2026-12";
const DAY = "2026-12-04";
const LEN = BUILD_SEQUENCE.length;
const SEED = 7;

const jarOf = ({ month = MONTH, biome = "forest", buildStep = 0, plants = [] } = {}) => ({
  month,
  biome: { id: biome, seed: 1 },
  buildStep,
  plants,
});

const dataOf = (jar = jarOf()) => ({ ...createInitialState(MONTH), jar });

const ready = (data = dataOf(), isDemo = false) =>
  terrariumReducer(
    createInitialReducerState(),
    hydrate({ data, isDemo, now: NOW, seed: SEED })
  );

const readyBuilt = () => ready(dataOf(jarOf({ buildStep: LEN })));

let counter = 0;
const complete = (state, activityId, extra = {}) =>
  terrariumReducer(
    state,
    completeActivity({
      id: `id-${++counter}`,
      activityId,
      sessionId: "s1",
      now: NOW,
      seed: SEED,
      ...extra,
    })
  );

describe("HYDRATE", () => {
  it("starts not hydrated", () => {
    expect(createInitialReducerState().hydrated).toBe(false);
  });

  it("marks the state as hydrated and sets the logical day and demo flag", () => {
    expect(ready(dataOf(), true)).toMatchObject({ hydrated: true, isDemo: true, day: DAY });
  });

  it("archives a jar from an earlier month and starts a new one with another biome", () => {
    const plant = { id: "2026-11-0", species: "fern", points: 2, slot: 0 };
    const state = ready(
      dataOf(jarOf({ month: "2026-11", biome: "forest", buildStep: LEN, plants: [plant] }))
    );
    expect(state.data.jar.month).toBe(MONTH);
    expect(state.data.jar.buildStep).toBe(0);
    expect(state.data.jar.biome.id).not.toBe("forest");
    expect(state.data.archive).toHaveLength(1);
  });
});

describe("COMPLETE_ACTIVITY: build phase", () => {
  it("is ignored before hydration", () => {
    const initial = createInitialReducerState();
    expect(complete(initial, "walk")).toBe(initial);
  });

  it("records the completion and advances the build, without planting", () => {
    const state = complete(ready(), "walk");
    expect(state.data.completions).toHaveLength(1);
    expect(state.data.completions[0]).toMatchObject({
      date: DAY,
      sessionId: "s1",
      activityId: "walk",
      kind: "body",
    });
    expect(state.data.jar.buildStep).toBe(1);
    expect(state.data.jar.plants).toEqual([]);
  });

  it("builds from different kinds the same way", () => {
    const state = complete(complete(ready(), "walk"), "read");
    expect(state.data.jar.buildStep).toBe(2);
  });
});

describe("COMPLETE_ACTIVITY: growth phase", () => {
  it("plants a seed of the biome's species on the first completion", () => {
    const state = complete(readyBuilt(), "walk");
    expect(state.data.jar.plants[0]).toMatchObject({ species: "fern", points: 0, slot: 0 });
  });

  it("uses the species of another biome", () => {
    const state = complete(ready(dataOf(jarOf({ biome: "desert", buildStep: LEN }))), "walk");
    expect(state.data.jar.plants[0].species).toBe("cactus");
  });

  it("grows the same plant for another activity of the same kind", () => {
    const state = complete(complete(readyBuilt(), "walk"), "stretch");
    expect(state.data.jar.plants).toHaveLength(1);
    expect(state.data.jar.plants[0].points).toBe(1);
  });

  it("finishes the build on the last step without planting yet", () => {
    const almost = ready(dataOf(jarOf({ buildStep: LEN - 1 })));
    const state = complete(almost, "walk");
    expect(state.data.jar.buildStep).toBe(LEN);
    expect(state.data.jar.plants).toEqual([]);
  });
});

describe("COMPLETE_ACTIVITY: rules", () => {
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
    const november = new Date(2026, 10, 30, 19, 0);
    const start = terrariumReducer(
      createInitialReducerState(),
      hydrate({
        data: {
          ...createInitialState("2026-11"),
          jar: jarOf({ month: "2026-11", buildStep: LEN, plants: [plant] }),
        },
        isDemo: false,
        now: november,
        seed: SEED,
      })
    );

    const next = terrariumReducer(
      start,
      completeActivity({
        id: "x1",
        activityId: "walk",
        sessionId: "s1",
        now: new Date(2026, 11, 1, 12, 0),
        seed: SEED,
      })
    );

    expect(next.data.archive.map((jar) => jar.month)).toEqual(["2026-11"]);
    expect(next.data.jar.month).toBe("2026-12");
    expect(next.data.jar.buildStep).toBe(1);
    expect(next.data.jar.plants).toEqual([]);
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
    expect(terrariumReducer(initial, syncTime(NOW, SEED))).toBe(initial);
  });

  it("returns the same state when nothing changed", () => {
    const state = ready();
    expect(terrariumReducer(state, syncTime(NOW, SEED))).toBe(state);
  });

  it("updates the logical day when it changes", () => {
    const next = terrariumReducer(ready(), syncTime(new Date(2026, 11, 5, 12, 0), SEED));
    expect(next.day).toBe("2026-12-05");
  });

  it("rolls over when a new month starts", () => {
    const plant = { id: "2026-12-0", species: "moss", points: 1, slot: 0 };
    const state = ready(dataOf(jarOf({ buildStep: LEN, plants: [plant] })));
    const next = terrariumReducer(state, syncTime(new Date(2027, 0, 2, 12, 0), SEED));
    expect(next.data.jar.month).toBe("2027-01");
    expect(next.data.jar.buildStep).toBe(0);
    expect(next.data.archive.map((jar) => jar.month)).toEqual([MONTH]);
  });
});