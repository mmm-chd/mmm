import { describe, it, expect } from "vitest";
import { deriveGate } from "@/domain/gate";
import { GATE } from "@/domain/types";

describe("deriveGate", () => {
  it("is locked while idle or working", () => {
    expect(deriveGate({ workState: "idle", capReached: false, isDemo: false })).toBe(GATE.LOCKED);
    expect(deriveGate({ workState: "working", capReached: false, isDemo: false })).toBe(GATE.LOCKED);
  });

  it("stays locked even if the cap is reached", () => {
    expect(deriveGate({ workState: "idle", capReached: true, isDemo: false })).toBe(GATE.LOCKED);
  });

  it("opens when work has ended", () => {
    expect(deriveGate({ workState: "ended", capReached: false, isDemo: false })).toBe(GATE.OPEN);
  });

  it("is capped when work has ended and the daily cap is reached", () => {
    expect(deriveGate({ workState: "ended", capReached: true, isDemo: false })).toBe(GATE.CAPPED);
  });

  it("demo mode opens the gate but still respects the cap", () => {
    expect(deriveGate({ workState: "idle", capReached: false, isDemo: true })).toBe(GATE.OPEN);
    expect(deriveGate({ workState: "idle", capReached: true, isDemo: true })).toBe(GATE.CAPPED);
  });
});