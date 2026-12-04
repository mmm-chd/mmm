import { describe, it, expect } from "vitest";
import { createEmptyJar, rolloverIfNeeded } from "@/domain/rollover";

const plant = { id: "2026-11-0", species: "fern", points: 2, slot: 0 };

const stateWith = (jar) => ({ version: 1, completions: [], jar, archive: [] });

describe("rolloverIfNeeded", () => {
  it("returns the same state within the same month", () => {
    const state = stateWith({ month: "2026-12", plants: [plant] });
    expect(rolloverIfNeeded(state, "2026-12")).toBe(state);
  });

  it("archives the old jar and starts a new empty one", () => {
    const old = { month: "2026-11", plants: [plant] };
    const next = rolloverIfNeeded(stateWith(old), "2026-12");
    expect(next.archive).toEqual([old]);
    expect(next.jar).toEqual(createEmptyJar("2026-12"));
  });

  it("does not archive an empty jar", () => {
    const next = rolloverIfNeeded(stateWith(createEmptyJar("2026-11")), "2026-12");
    expect(next.archive).toEqual([]);
    expect(next.jar.month).toBe("2026-12");
  });

  it("ignores a month earlier than the current jar", () => {
    const state = stateWith({ month: "2026-12", plants: [plant] });
    expect(rolloverIfNeeded(state, "2026-11")).toBe(state);
  });

  it("keeps older archived jars in order", () => {
    const first = { month: "2026-10", plants: [plant] };
    const state = { ...stateWith({ month: "2026-11", plants: [plant] }), archive: [first] };
    const next = rolloverIfNeeded(state, "2026-12");
    expect(next.archive.map((jar) => jar.month)).toEqual(["2026-10", "2026-11"]);
  });
});