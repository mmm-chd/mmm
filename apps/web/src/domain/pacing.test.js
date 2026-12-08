import { describe, expect, it } from "vitest";
import { BUILD_SEQUENCE, PLANT_SLOTS } from "@/config/build";
import { DAILY_CAP, STAGE_THRESHOLDS } from "@/config/growth";

const WORK_DAYS_PER_MONTH = 20;
const MONTH_CAPACITY = DAILY_CAP * WORK_DAYS_PER_MONTH;

// 1 completion to plant the seed + one per growth point until it blooms.
const PER_PLANT = 1 + STAGE_THRESHOLDS[STAGE_THRESHOLDS.length - 1];
const FULL_JAR = BUILD_SEQUENCE.length + PLANT_SLOTS * PER_PLANT;

describe("pacing", () => {
  it("finishes the build phase within a working week", () => {
    expect(Math.ceil(BUILD_SEQUENCE.length / DAILY_CAP)).toBeLessThanOrEqual(5);
  });

  it("fits a full jar into a month of consistent use", () => {
    expect(FULL_JAR).toBeLessThanOrEqual(MONTH_CAPACITY);
  });

  it("still needs steady use (not trivially fast)", () => {
    expect(FULL_JAR / MONTH_CAPACITY).toBeGreaterThanOrEqual(0.5);
  });
});