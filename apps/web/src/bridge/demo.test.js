import { describe, expect, it } from "vitest";
import { createDemoState, isDemoSearch, parseDemoOptions } from "@/bridge/demo";
import { BUILD_SEQUENCE } from "@/config/build";
import { DAILY_CAP } from "@/config/growth";
import { getActivity } from "@/config/activities";
import { logicalDay, monthKey } from "@/domain/time";
import { parsePersisted } from "@/storage/schema";

const NOW = new Date(2026, 11, 15, 12, 0);
const LEN = BUILD_SEQUENCE.length;

describe("isDemoSearch", () => {
  it("is true only for demo=1", () => {
    expect(isDemoSearch("?demo=1")).toBe(true);
    expect(isDemoSearch("?x=1&demo=1")).toBe(true);
    expect(isDemoSearch("?demo=0")).toBe(false);
    expect(isDemoSearch("?demo=true")).toBe(false);
    expect(isDemoSearch("")).toBe(false);
  });
});

describe("parseDemoOptions", () => {
  it("reads a known biome and a numeric step", () => {
    expect(parseDemoOptions("?demo=1&biome=desert&step=3")).toEqual({ biome: "desert", step: 3 });
  });

  it("returns null for unknown or missing values", () => {
    expect(parseDemoOptions("?demo=1")).toEqual({ biome: null, step: null });
    expect(parseDemoOptions("?biome=moon&step=abc")).toEqual({ biome: null, step: null });
    expect(parseDemoOptions("?step=-2")).toEqual({ biome: null, step: null });
  });
});

describe("createDemoState", () => {
  it("passes the same validation as real stored data", () => {
    const state = createDemoState(NOW);
    expect(parsePersisted(JSON.stringify(state), monthKey(NOW))).toEqual(state);
  });

  it("passes validation for every biome and for a half-built jar", () => {
    for (const biome of ["forest", "desert", "tropical"]) {
      for (const step of [0, 3, LEN]) {
        const state = createDemoState(NOW, { biome, step });
        expect(parsePersisted(JSON.stringify(state), monthKey(NOW))).toEqual(state);
      }
    }
  });

  it("uses the current month and a finished forest jar by default", () => {
    const { jar } = createDemoState(NOW);
    expect(jar.month).toBe("2026-12");
    expect(jar.biome.id).toBe("forest");
    expect(jar.buildStep).toBe(LEN);
    expect(jar.plants.length).toBeGreaterThan(0);
  });

  it("uses the requested biome", () => {
    expect(createDemoState(NOW, { biome: "desert" }).jar.biome.id).toBe("desert");
    expect(createDemoState(NOW, { biome: "moon" }).jar.biome.id).toBe("forest");
  });

  it("can stop at an earlier build step, without plants", () => {
    const { jar } = createDemoState(NOW, { step: 3 });
    expect(jar.buildStep).toBe(3);
    expect(jar.plants).toEqual([]);
  });

  it("clamps the step", () => {
    expect(createDemoState(NOW, { step: 99 }).jar.buildStep).toBe(LEN);
  });

  it("has archived jars with different biomes, oldest first", () => {
    const archive = createDemoState(NOW).archive;
    expect(archive.map((jar) => jar.month)).toEqual(["2026-10", "2026-11"]);
    expect(archive.map((jar) => jar.biome.id)).toEqual(["desert", "tropical"]);
  });

  it("handles the year boundary", () => {
    const months = createDemoState(new Date(2027, 0, 15, 12, 0)).archive.map((j) => j.month);
    expect(months).toEqual(["2026-11", "2026-12"]);
  });

  it("leaves room today so a visitor can try completing tasks", () => {
    const today = logicalDay(NOW);
    const todays = createDemoState(NOW).completions.filter((c) => c.date === today);
    expect(todays.length).toBeLessThan(DAILY_CAP);
  });

  it("only references real activities with matching kinds", () => {
    for (const completion of createDemoState(NOW).completions) {
      const activity = getActivity(completion.activityId);
      expect(activity).toBeDefined();
      expect(activity.kind).toBe(completion.kind);
    }
  });
});