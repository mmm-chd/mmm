import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_CONFIG,
  clampPhaseEnd,
  completionKey,
  extendEndTime,
  isBeforeWorkday,
  isCycleDone,
  isValidConfig,
  isWorkdayOver,
  localDateKey,
  nextStep,
  parseTime,
  phaseDurationMs,
  remainingMs,
  sanitizeConfig,
  workdayEnd
} from "../src/pomodoro.js";

const at = (hour, minute = 0) =>
  new Date(2026, 0, 5, hour, minute, 0, 0).getTime();

function sequence(totalSets, session = {}) {
  const steps = [];
  let step = {
    phase: "work",
    setIndex: 1,
    totalSets,
    workMinutes: 25,
    breakMinutes: 5,
    ...session
  };

  while (step) {
    steps.push(`${step.phase}${step.setIndex}`);

    const next = nextStep(step);

    step = next ? { ...step, ...next } : null;
  }

  return steps;
}

test("isValidConfig accepts a complete backend config", () => {
  assert.equal(
    isValidConfig({
      workMinutes: 25,
      breakMinutes: 5,
      workSets: 4,
      breakSets: 4,
      startTime: "09:00",
      endTime: "17:00"
    }),
    true
  );
});

test("isValidConfig rejects malformed or out-of-range backend config", () => {
  assert.equal(isValidConfig(null), false);
  assert.equal(
    isValidConfig({
      workMinutes: 0,
      breakMinutes: 5,
      workSets: 4,
      startTime: "09:00",
      endTime: "17:00"
    }),
    false
  );
  assert.equal(
    isValidConfig({
      workMinutes: 25,
      breakMinutes: 5,
      workSets: 4,
      startTime: "17:00",
      endTime: "09:00"
    }),
    false
  );
});

test("sanitizeConfig returns usable defaults", () => {
  const config = sanitizeConfig({});

  assert.equal(config.workMinutes, 25);
  assert.equal(config.breakMinutes, 5);
  assert.equal(config.workSets, 4);
  assert.equal(config.breakSets, 4);
  assert.equal(config.startTime, "09:00");
  assert.equal(config.endTime, "17:00");
});

test("sanitizeConfig clamps ranges and normalizes clock times", () => {
  const config = sanitizeConfig({
    workMinutes: 999,
    breakMinutes: 0,
    workSets: 99,
    startTime: "9:05",
    endTime: "8:00"
  });

  assert.equal(config.workMinutes, 180);
  assert.equal(config.breakMinutes, 1);
  assert.equal(config.workSets, 24);
  assert.equal(config.breakSets, 24);
  assert.equal(config.startTime, "09:05");
  assert.equal(config.endTime, "17:00");
});

test("sanitizeConfig always derives breakSets from workSets", () => {
  assert.equal(sanitizeConfig({ workSets: 4, breakSets: 2 }).breakSets, 4);
  assert.equal(sanitizeConfig({ workSets: 1, breakSets: 0 }).breakSets, 1);
});

test("phase order ends with the final break", () => {
  assert.deepEqual(sequence(3), [
    "work1",
    "break1",
    "work2",
    "break2",
    "work3",
    "break3"
  ]);
});

test("phaseDurationMs separates work and break", () => {
  const session = { workMinutes: 30, breakMinutes: 8 };

  assert.equal(phaseDurationMs("work", session), 30 * 60 * 1000);
  assert.equal(phaseDurationMs("break", session), 8 * 60 * 1000);
  assert.equal(phaseDurationMs(null, session), 0);
});

test("isWorkdayOver re-enables Start on the next local date", () => {
  assert.equal(isWorkdayOver(at(16, 59), "17:00"), false);
  assert.equal(isWorkdayOver(at(17, 0), "17:00"), true);
  assert.equal(
    isWorkdayOver(new Date(2026, 0, 6, 8, 0).getTime(), "17:00"),
    false
  );
});

test("isBeforeWorkday blocks Start before the local start time", () => {
  assert.equal(isBeforeWorkday(at(8, 59), "09:00"), true);
  assert.equal(isBeforeWorkday(at(9, 0), "09:00"), false);
  assert.equal(isBeforeWorkday(at(12, 0), "09:00"), false);
  assert.equal(isBeforeWorkday(at(8, 0), "nope"), false);
});

test("remainingMs never goes negative", () => {
  assert.equal(remainingMs({ endsAt: at(10, 5) }, at(10, 0)), 5 * 60 * 1000);
  assert.equal(remainingMs({ endsAt: at(10, 0) }, at(11, 0)), 0);
  assert.equal(remainingMs({ endsAt: null }, at(11, 0)), 0);
});

test("clampPhaseEnd never crosses the workday end", () => {
  assert.equal(clampPhaseEnd(at(16, 50), 25 * 60 * 1000, "17:00"), at(17, 0));
  assert.equal(clampPhaseEnd(at(9, 0), 25 * 60 * 1000, "17:00"), at(9, 25));
});

test("workday math follows the configured timezone", () => {
  const now = Date.UTC(2026, 0, 6, 12, 0);
  const jakartaEnd = Date.UTC(2026, 0, 6, 10, 0);

  assert.equal(workdayEnd(now, "17:00", "Asia/Jakarta"), jakartaEnd);
  assert.equal(isWorkdayOver(now, "17:00", "Asia/Jakarta"), true);
  assert.equal(
    isBeforeWorkday(Date.UTC(2026, 0, 6, 1, 0), "09:00", "Asia/Jakarta"),
    true
  );
  assert.equal(
    clampPhaseEnd(Date.UTC(2026, 0, 6, 9, 50), 25 * 60 * 1000, "17:00", "Asia/Jakarta"),
    jakartaEnd
  );
});

test("workdayEnd follows DST in the configured timezone", () => {
  // 17:00 in New York: UTC-5 in January, UTC-4 in July.
  assert.equal(
    workdayEnd(Date.UTC(2026, 0, 6, 12, 0), "17:00", "America/New_York"),
    Date.UTC(2026, 0, 6, 22, 0)
  );
  assert.equal(
    workdayEnd(Date.UTC(2026, 6, 6, 12, 0), "17:00", "America/New_York"),
    Date.UTC(2026, 6, 6, 21, 0)
  );
});

test("sanitizeConfig keeps a valid timezone and falls back to Jakarta", () => {
  assert.equal(
    sanitizeConfig({ timezone: "Asia/Tokyo" }).timezone,
    "Asia/Tokyo"
  );
  assert.equal(sanitizeConfig({ timezone: "  " }).timezone, "Asia/Jakarta");
  assert.equal(sanitizeConfig({}).timezone, "Asia/Jakarta");
  assert.equal(sanitizeConfig({ timezone: "Not/AZone" }).timezone, "Asia/Jakarta");
  assert.equal(DEFAULT_CONFIG.timezone, "Asia/Jakarta");
});

test("localDateKey uses the configured timezone", () => {
  const now = Date.UTC(2026, 0, 5, 20, 0);

  assert.equal(localDateKey(now, "UTC"), "2026-01-05");
  assert.equal(localDateKey(now, "Asia/Jakarta"), "2026-01-06");
  assert.equal(localDateKey(now, "America/New_York"), "2026-01-05");
});

test("extendEndTime adds minutes and caps at the last minute", () => {
  assert.equal(extendEndTime("16:45", 30), "17:15");
  assert.equal(extendEndTime("23:45", 30), "23:59");
  assert.equal(extendEndTime("nope", 30), "17:30");
});

test("isCycleDone is true on the final break", () => {
  assert.equal(isCycleDone({ phase: "work", setIndex: 3, totalSets: 3 }), false);
  assert.equal(isCycleDone({ phase: "break", setIndex: 3, totalSets: 3 }), true);
  assert.equal(isCycleDone({ phase: null }), true);
});

test("completionKey is unique per session and set count", () => {
  assert.equal(completionKey("s1", 4), "s1:4");
  assert.notEqual(completionKey("s1", 4), completionKey("s1", 5));
});

test("parseTime rejects malformed input", () => {
  assert.equal(parseTime("09:30"), 570);
  assert.equal(parseTime("24:00"), null);
  assert.equal(parseTime("9:75"), null);
  assert.equal(parseTime("nope"), null);
  assert.equal(parseTime(null), null);
});
