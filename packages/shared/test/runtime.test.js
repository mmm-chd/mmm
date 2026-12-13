import test from "node:test";
import assert from "node:assert/strict";
import {
  RUNTIME_PHASE,
  RUNTIME_STATE,
  deriveRuntime,
  nextPhase,
  normalizePhase,
  remainingMs,
  serverTime,
  workdayEndAt,
  workdayStartAt
} from "../src/index.js";

const START = Date.parse("2026-01-15T09:00:00.000Z");
const CONFIG = {
  workMinutes: 25,
  breakMinutes: 5,
  workSets: 2,
  endTime: "17:00",
  timezone: "UTC"
};
const RUNTIME = {
  state: RUNTIME_STATE.WORKING,
  phase: RUNTIME_PHASE.FOCUS,
  sessionId: "session-1",
  setIndex: 1,
  totalSets: 2,
  startedAt: START,
  phaseStartedAt: START,
  phaseEndsAt: START + 25 * 60 * 1000,
  workdayEndsAt: Date.parse("2026-01-15T17:00:00.000Z"),
  focusSessions: 0,
  revision: 1
};

test("normalizePhase maps the extension work phase to focus", () => {
  assert.equal(normalizePhase("work"), RUNTIME_PHASE.FOCUS);
  assert.equal(normalizePhase("focus"), RUNTIME_PHASE.FOCUS);
  assert.equal(normalizePhase("break"), RUNTIME_PHASE.BREAK);
  assert.equal(normalizePhase("pause"), null);
});

test("nextPhase follows focus, break, and cycle completion", () => {
  assert.deepEqual(nextPhase({ phase: "focus", setIndex: 1, totalSets: 2 }), {
    phase: RUNTIME_PHASE.BREAK,
    setIndex: 1
  });
  assert.deepEqual(nextPhase({ phase: "break", setIndex: 1, totalSets: 2 }), {
    phase: RUNTIME_PHASE.FOCUS,
    setIndex: 2
  });
  assert.equal(nextPhase({ phase: "break", setIndex: 2, totalSets: 2 }), null);
  assert.deepEqual(nextPhase({ phase: "work", setIndex: 1, totalSets: 2 }), {
    phase: RUNTIME_PHASE.BREAK,
    setIndex: 1
  });
});

test("workdayEndAt resolves the configured timezone and DST", () => {
  const noon = Date.parse("2026-01-15T12:00:00.000Z");

  assert.equal(
    workdayEndAt(noon, "17:00", "Asia/Jakarta"),
    Date.parse("2026-01-15T10:00:00.000Z")
  );
  assert.equal(
    workdayEndAt(noon, "17:00", "America/New_York"),
    Date.parse("2026-01-15T22:00:00.000Z")
  );
  assert.equal(
    workdayEndAt(Date.parse("2026-03-08T12:00:00.000Z"), "17:00", "America/New_York"),
    Date.parse("2026-03-08T21:00:00.000Z")
  );
  assert.equal(workdayEndAt(noon, "nope", "UTC"), null);
  assert.equal(workdayEndAt(noon, "17:00", "Not/AZone"), null);
});

test("workdayStartAt resolves the configured timezone and DST", () => {
  const noon = Date.parse("2026-01-15T12:00:00.000Z");

  assert.equal(
    workdayStartAt(noon, "09:00", "Asia/Jakarta"),
    Date.parse("2026-01-15T02:00:00.000Z")
  );
  assert.equal(
    workdayStartAt(noon, "09:00", "America/New_York"),
    Date.parse("2026-01-15T14:00:00.000Z")
  );
  assert.equal(
    workdayStartAt(
      Date.parse("2026-03-08T12:00:00.000Z"),
      "09:00",
      "America/New_York"
    ),
    Date.parse("2026-03-08T13:00:00.000Z")
  );
  assert.equal(workdayStartAt(noon, "nope", "UTC"), null);
  assert.equal(workdayStartAt(noon, "09:00", "Not/AZone"), null);
});

test("remainingMs and serverTime normalize boundary values", () => {
  const now = Date.parse("2026-01-15T10:00:00.000Z");

  assert.equal(remainingMs("2026-01-15T10:00:10.000Z", now), 10_000);
  assert.equal(remainingMs(null, now), 0);
  assert.equal(serverTime(0), "1970-01-01T00:00:00.000Z");
});

test("deriveRuntime keeps a running focus phase unchanged", () => {
  const snapshot = { ...RUNTIME };
  const derived = deriveRuntime({
    config: CONFIG,
    runtime: RUNTIME,
    now: START + 10 * 60 * 1000
  });

  assert.equal(derived.phase, RUNTIME_PHASE.FOCUS);
  assert.equal(derived.focusSessions, 0);
  assert.deepEqual(RUNTIME, snapshot);
});

test("deriveRuntime advances focus to break", () => {
  const derived = deriveRuntime({
    config: CONFIG,
    runtime: RUNTIME,
    now: START + 26 * 60 * 1000
  });

  assert.equal(derived.phase, RUNTIME_PHASE.BREAK);
  assert.equal(derived.setIndex, 1);
  assert.equal(derived.focusSessions, 1);
  assert.equal(derived.phaseStartedAt, START + 25 * 60 * 1000);
  assert.equal(derived.phaseEndsAt, START + 30 * 60 * 1000);
});

test("deriveRuntime advances break to the next focus set", () => {
  const derived = deriveRuntime({
    config: CONFIG,
    runtime: RUNTIME,
    now: START + 31 * 60 * 1000
  });

  assert.equal(derived.phase, RUNTIME_PHASE.FOCUS);
  assert.equal(derived.setIndex, 2);
  assert.equal(derived.focusSessions, 1);
  assert.equal(derived.phaseStartedAt, START + 30 * 60 * 1000);
  assert.equal(derived.phaseEndsAt, START + 55 * 60 * 1000);
});

test("deriveRuntime marks cycle completion without ending the session", () => {
  const finalBreak = {
    ...RUNTIME,
    phase: RUNTIME_PHASE.BREAK,
    setIndex: 2,
    phaseStartedAt: START + 55 * 60 * 1000,
    phaseEndsAt: START + 60 * 60 * 1000,
    focusSessions: 2
  };
  const derived = deriveRuntime({
    config: CONFIG,
    runtime: finalBreak,
    now: START + 61 * 60 * 1000
  });

  assert.equal(derived.phase, null);
  assert.equal(derived.state, RUNTIME_STATE.WORKING);
  assert.equal(derived.cycleCompletedAt, START + 60 * 60 * 1000);
  assert.equal(derived.phaseEndsAt, null);
});

test("deriveRuntime ends the session at the workday boundary", () => {
  const workdayEnd = Date.parse("2026-01-15T17:00:00.000Z");
  const derived = deriveRuntime({
    config: CONFIG,
    runtime: RUNTIME,
    now: workdayEnd
  });

  assert.equal(derived.state, RUNTIME_STATE.ENDED);
  assert.equal(derived.endedReason, "workday");
  assert.equal(derived.endedAt, workdayEnd);
  assert.equal(derived.phase, null);
});

test("deriveRuntime derives workday end from config timezone", () => {
  const derived = deriveRuntime({
    config: { ...CONFIG, timezone: "Asia/Jakarta" },
    runtime: { ...RUNTIME, workdayEndsAt: null },
    now: Date.parse("2026-01-15T10:30:00.000Z")
  });

  assert.equal(derived.state, RUNTIME_STATE.ENDED);
  assert.equal(derived.endedAt, Date.parse("2026-01-15T10:00:00.000Z"));
});

test("deriveRuntime ends a session that crosses into the next day", () => {
  const derived = deriveRuntime({
    config: CONFIG,
    runtime: { ...RUNTIME, workdayEndsAt: null },
    now: Date.parse("2026-01-16T01:00:00.000Z")
  });

  assert.equal(derived.state, RUNTIME_STATE.ENDED);
  assert.equal(derived.endedReason, "workday");
  assert.equal(derived.endedAt, Date.parse("2026-01-15T17:00:00.000Z"));
});

test("deriveRuntime clamps a phase to the workday boundary", () => {
  const derived = deriveRuntime({
    config: CONFIG,
    runtime: {
      ...RUNTIME,
      workdayEndsAt: START + 20 * 60 * 1000
    },
    now: START + 10 * 60 * 1000
  });

  assert.equal(derived.phaseEndsAt, START + 20 * 60 * 1000);
});

test("deriveRuntime normalizes runtime fields", () => {
  const derived = deriveRuntime({
    config: CONFIG,
    runtime: {
      state: "working",
      phase: "work",
      setIndex: 0,
      totalSets: 0,
      startedAt: START,
      phaseStartedAt: START,
      phaseEndsAt: START + 1,
      focusSessions: -1
    },
    now: START
  });

  assert.equal(derived.phase, RUNTIME_PHASE.FOCUS);
  assert.equal(derived.setIndex, 1);
  assert.equal(derived.totalSets, 2);
  assert.equal(derived.focusSessions, 0);
});

test("deriveRuntime returns an idle runtime when none is stored", () => {
  const derived = deriveRuntime({ config: CONFIG, runtime: null, now: START });

  assert.equal(derived.state, RUNTIME_STATE.IDLE);
  assert.equal(derived.phase, null);
  assert.equal(derived.totalSets, 2);
});

test("deriveRuntime completes a full cycle in one pass", () => {
  const derived = deriveRuntime({
    config: CONFIG,
    runtime: {
      ...RUNTIME,
      workdayEndsAt: START + 2 * 60 * 60 * 1000
    },
    now: START + 90 * 60 * 1000
  });

  assert.equal(derived.phase, null);
  assert.equal(derived.cycleCompletedAt, START + 60 * 60 * 1000);
  assert.equal(derived.focusSessions, 2);
});
