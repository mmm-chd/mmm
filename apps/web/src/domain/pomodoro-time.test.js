import { describe, expect, it } from "vitest";
import {
  computeServerClockOffset,
  phaseEndDelayMs,
  remainingSecondsUntil,
} from "./pomodoro-time";

describe("pomodoro time helpers", () => {
  it("uses the request midpoint to correct server clock offset", () => {
    expect(
      computeServerClockOffset({
        requestStartedAt: 10_000,
        responseReceivedAt: 10_500,
        serverTime: "2026-12-17T10:00:15.250Z",
      }),
    ).toBe(Date.parse("2026-12-17T10:00:15.250Z") - 10_250);
  });

  it("falls back to zero offset for invalid server time", () => {
    expect(
      computeServerClockOffset({
        requestStartedAt: 10_000,
        responseReceivedAt: 10_500,
        serverTime: "not-a-date",
      }),
    ).toBe(0);
  });

  it("rounds remaining time up and clamps at zero", () => {
    const phaseEndsAt = "2026-12-17T10:00:10.000Z";
    const endsAt = Date.parse(phaseEndsAt);

    expect(remainingSecondsUntil(phaseEndsAt, endsAt - 1500, 0)).toBe(2);
    expect(remainingSecondsUntil(phaseEndsAt, endsAt + 10_000, 0)).toBe(0);
  });

  it("adds grace time to the phase-end refresh delay", () => {
    const phaseEndsAt = "2026-12-17T10:00:10.000Z";
    const endsAt = Date.parse(phaseEndsAt);

    expect(phaseEndDelayMs(phaseEndsAt, endsAt - 1000, 0)).toBe(1200);
    expect(phaseEndDelayMs(phaseEndsAt, endsAt + 1000, 0)).toBe(200);
    expect(phaseEndDelayMs("bad", endsAt, 0)).toBeNull();
  });
});
