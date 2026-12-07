import { describe, it, expect } from "vitest";
import {
  canComplete,
  isActivityDone,
  isCapReached,
  remainingForDay,
} from "@/domain/daily-cap";

const make = (date, activityId) => ({
  id: `${date}-${activityId}`,
  date,
  sessionId: "s1",
  activityId,
  kind: "body",
});

const DAY = "2026-12-04";

describe("daily cap", () => {
  const two = [make(DAY, "walk"), make(DAY, "stretch")];
  const three = [...two, make(DAY, "read")];

  it("is not reached below the cap", () => {
    expect(isCapReached(two, DAY)).toBe(false);
    expect(remainingForDay(two, DAY)).toBe(1);
  });

  it("is reached at the cap", () => {
    expect(isCapReached(three, DAY)).toBe(true);
    expect(remainingForDay(three, DAY)).toBe(0);
  });

  it("ignores completions from other days", () => {
    const other = [make("2026-12-03", "walk"), make("2026-12-03", "read"), make("2026-12-03", "tea")];
    expect(isCapReached(other, DAY)).toBe(false);
  });

  it("detects an activity already done today", () => {
    expect(isActivityDone(two, DAY, "walk")).toBe(true);
    expect(isActivityDone(two, DAY, "cook")).toBe(false);
  });

  it("blocks completing when capped or already done", () => {
    expect(canComplete(two, DAY, "cook")).toBe(true);
    expect(canComplete(two, DAY, "walk")).toBe(false);
    expect(canComplete(three, DAY, "cook")).toBe(false);
  });
});
