import { describe, expect, it } from "vitest";
import { formatMonth } from "@/domain/format";

describe("formatMonth", () => {
  it("formats a month key in Indonesian", () => {
    expect(formatMonth("2026-12")).toBe("Desember 2026");
    expect(formatMonth("2027-01")).toBe("Januari 2027");
  });

  it("returns unrecognized input unchanged", () => {
    expect(formatMonth("2026-13")).toBe("2026-13");
    expect(formatMonth("abc")).toBe("abc");
  });
});