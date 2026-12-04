import { describe, expect, it } from "vitest";
import { buildSlots, idleDelay } from "@/components/jar/jar-layout";
import { JAR_SLOTS } from "@/config/growth";

const plant = (slot, extra = {}) => ({ id: `p${slot}`, species: "fern", points: 0, slot, ...extra });

describe("buildSlots", () => {
  it("always returns one entry per slot", () => {
    expect(buildSlots([])).toHaveLength(JAR_SLOTS);
    expect(buildSlots([]).every((slot) => slot === null)).toBe(true);
  });

  it("puts each plant in its own slot", () => {
    const slots = buildSlots([plant(0), plant(2)]);
    expect(slots[0].id).toBe("p0");
    expect(slots[1]).toBeNull();
    expect(slots[2].id).toBe("p2");
  });

  it("ignores slots outside the jar", () => {
    const slots = buildSlots([plant(-1), plant(JAR_SLOTS), plant(1.5)]);
    expect(slots.every((slot) => slot === null)).toBe(true);
  });

  it("keeps the first plant when two share a slot", () => {
    const slots = buildSlots([plant(1, { id: "first" }), plant(1, { id: "second" })]);
    expect(slots[1].id).toBe("first");
  });

  it("supports a custom size", () => {
    expect(buildSlots([plant(0)], 3)).toHaveLength(3);
  });
});

describe("idleDelay", () => {
  it("is deterministic", () => {
    expect(idleDelay(3)).toBe(idleDelay(3));
  });

  it("differs between neighbouring slots", () => {
    expect(idleDelay(0)).not.toBe(idleDelay(1));
  });

  it("stays within one period", () => {
    for (let slot = 0; slot < 20; slot += 1) {
      expect(idleDelay(slot)).toBeGreaterThanOrEqual(0);
      expect(idleDelay(slot)).toBeLessThan(2.4);
    }
  });
});