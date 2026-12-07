import { describe, it, expect } from "vitest";
import { createDemoState, isDemoSearch } from "@/bridge/demo";
import { DAILY_CAP } from "@/config/growth";
import { getActivity } from "@/config/activities";
import { logicalDay, monthKey } from "@/domain/time";
import { parsePersisted } from "@/storage/schema";

const NOW = new Date(2026, 11, 15, 12, 0);

describe("isDemoSearch", () => {
  it("is true only for demo=1", () => {
    expect(isDemoSearch("?demo=1")).toBe(true);
    expect(isDemoSearch("?x=1&demo=1")).toBe(true);
    expect(isDemoSearch("?demo=0")).toBe(false);
    expect(isDemoSearch("?demo=true")).toBe(false);
    expect(isDemoSearch("")).toBe(false);
  });
});

describe("createDemoState", () => {
  it("passes the same validation as real stored data", () => {
    const state = createDemoState(NOW);
    expect(parsePersisted(JSON.stringify(state), monthKey(NOW))).toEqual(state);
  });

  it("uses the current month for the active jar", () => {
    expect(createDemoState(NOW).jar.month).toBe("2026-12");
  });

  it("has archived months before the current one, oldest first", () => {
    const months = createDemoState(NOW).archive.map((jar) => jar.month);
    expect(months).toEqual(["2026-10", "2026-11"]);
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