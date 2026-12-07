import { describe, it, expect } from "vitest";
import { logicalDay, monthKey } from "@/domain/time";

describe("logicalDay", () => {
  it("keeps the same calendar day during the day", () => {
    expect(logicalDay(new Date(2026, 11, 4, 10, 0))).toBe("2026-12-04");
  });

  it("counts hours before the reset hour as the previous day", () => {
    expect(logicalDay(new Date(2026, 11, 5, 2, 30))).toBe("2026-12-04");
  });

  it("switches to the new day exactly at the reset hour", () => {
    expect(logicalDay(new Date(2026, 11, 5, 4, 0))).toBe("2026-12-05");
  });

  it("respects a custom reset hour", () => {
    expect(logicalDay(new Date(2026, 11, 5, 2, 30), 0)).toBe("2026-12-05");
  });
});

describe("monthKey", () => {
  it("returns YYYY-MM", () => {
    expect(monthKey(new Date(2026, 11, 15, 12, 0))).toBe("2026-12");
  });

  it("keeps the early hours of the 1st in the previous month", () => {
    expect(monthKey(new Date(2026, 11, 1, 3, 0))).toBe("2026-11");
  });

  it("starts the new month at the reset hour", () => {
    expect(monthKey(new Date(2026, 11, 1, 4, 0))).toBe("2026-12");
  });

  it("handles the year boundary", () => {
    expect(monthKey(new Date(2027, 0, 1, 2, 0))).toBe("2026-12");
  });
});