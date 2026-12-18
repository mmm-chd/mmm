import test from "node:test";
import assert from "node:assert/strict";
import { workdayEndAt } from "@techcom/shared";
import { migrateState, snapshotToState } from "../src/state.js";

const NOW = Date.parse("2026-01-15T09:00:00.000Z");
const CONFIG = {
  workMinutes: 25,
  breakMinutes: 5,
  workSets: 2,
  breakSets: 2,
  startTime: "09:00",
  endTime: "17:00"
};
const WORKDAY_END = workdayEndAt(NOW, CONFIG.endTime, "UTC");

function snapshot(overrides = {}) {
  return {
    config: { ...CONFIG, timezone: "UTC", revision: 1 },
    runtime: {
      state: "working",
      phase: "focus",
      sessionId: "session-1",
      setIndex: 1,
      totalSets: 2,
      startedAt: "2026-01-15T09:00:00.000Z",
      phaseStartedAt: "2026-01-15T09:00:00.000Z",
      phaseEndsAt: "2026-01-15T09:25:00.000Z",
      workdayEndsAt: new Date(WORKDAY_END).toISOString(),
      focusSessions: 0,
      cycleCompletedAt: null,
      endedAt: null,
      endedReason: null,
      revision: 1,
      ...overrides
    },
    serverTime: new Date(NOW).toISOString()
  };
}

test("snapshotToState maps the API runtime into extension state", () => {
  const state = migrateState(null, NOW);
  const next = snapshotToState(snapshot(), state, NOW);

  assert.equal(next.config.workMinutes, 25);
  assert.equal(next.clockOffsetMs, 0);
  assert.equal(next.work.state, "working");
  assert.equal(next.work.sessionId, "session-1");
  assert.equal(next.pomodoro.phase, "work");
  assert.equal(next.pomodoro.setIndex, 1);
  assert.equal(next.pomodoro.totalSets, 2);
  assert.equal(
    next.pomodoro.endsAt,
    Date.parse("2026-01-15T09:25:00.000Z")
  );
  assert.equal(next.workday.extraMinutes, 0);
});

test("snapshotToState maps break and an extended workday", () => {
  const state = migrateState(null, NOW);
  const next = snapshotToState(
    snapshot({
      phase: "break",
      phaseStartedAt: "2026-01-15T09:25:00.000Z",
      phaseEndsAt: "2026-01-15T09:30:00.000Z",
      workdayEndsAt: new Date(WORKDAY_END + 30 * 60 * 1000).toISOString()
    }),
    state,
    NOW
  );

  assert.equal(next.pomodoro.phase, "break");
  assert.equal(next.workday.extraMinutes, 30);
  assert.equal(next.pomodoro.endTime, "17:30");
});

test("snapshotToState clears an inactive phase and keeps local lists", () => {
  const state = {
    ...migrateState(null, NOW),
    todo: [{ id: "task-1", title: "Keep me", done: false }]
  };
  const next = snapshotToState(
    snapshot({ state: "ended", phase: null, endedAt: new Date(NOW).toISOString() }),
    state,
    NOW
  );

  assert.equal(next.work.state, "ended");
  assert.equal(next.pomodoro.phase, null);
  assert.deepEqual(next.todo, state.todo);
});

test("snapshotToState stores the server clock offset", () => {
  const state = migrateState(null, NOW);
  const next = snapshotToState(snapshot(), state, NOW + 5000);

  assert.equal(next.clockOffsetMs, -5000);

  const persisted = migrateState(next, NOW);
  assert.equal(persisted.clockOffsetMs, -5000);
});

test("snapshotToState ignores a snapshot without runtime", () => {
  const state = migrateState(null, NOW);

  assert.equal(snapshotToState({ config: CONFIG }, state, NOW), null);
});
