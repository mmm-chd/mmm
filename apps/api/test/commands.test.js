import test from "node:test";
import assert from "node:assert/strict";
import { applyCommand, parseCommand } from "../src/domain/pomodoro/commands.js";

const NOW = Date.parse("2026-01-15T09:00:00.000Z");
const WORKDAY_END = Date.parse("2026-01-15T17:00:00.000Z");
const CONFIG = {
  workMinutes: 25,
  breakMinutes: 5,
  workSets: 2,
  startTime: "09:00",
  endTime: "17:00",
  timezone: "UTC"
};
const IDLE = {
  state: "idle",
  phase: null,
  sessionId: null,
  setIndex: 1,
  totalSets: 2,
  startedAt: null,
  phaseStartedAt: null,
  phaseEndsAt: null,
  workdayEndsAt: null,
  focusSessions: 0,
  cycleCompletedAt: null,
  endedAt: null,
  endedReason: null,
  revision: 1
};
const WORKING = {
  ...IDLE,
  state: "working",
  phase: "focus",
  sessionId: "session-1",
  startedAt: NOW,
  phaseStartedAt: NOW,
  phaseEndsAt: NOW + 25 * 60 * 1000,
  workdayEndsAt: WORKDAY_END
};

function parse(overrides) {
  return parseCommand({
    actionId: "action-1",
    expectedRevision: 1,
    type: "start",
    payload: {},
    ...overrides
  });
}

function command(overrides) {
  return parse(overrides).command;
}

test("parseCommand validates each command payload", () => {
  assert.deepEqual(command({}), {
    actionId: "action-1",
    expectedRevision: 1,
    type: "start",
    payload: {}
  });
  assert.deepEqual(command({ type: "addSets", payload: { sets: 3 } }), {
    actionId: "action-1",
    expectedRevision: 1,
    type: "addSets",
    payload: { sets: 3 }
  });
  assert.deepEqual(command({ type: "extendWorkday", payload: { minutes: 30 } }), {
    actionId: "action-1",
    expectedRevision: 1,
    type: "extendWorkday",
    payload: { minutes: 30 }
  });

  assert.equal(command({ actionId: " " }), null);
  assert.equal(command({ expectedRevision: 0 }), null);
  assert.equal(command({ type: "pause" }), null);
  assert.equal(command({ type: "addSets", payload: { sets: 2 } }), null);
  assert.equal(
    command({ type: "extendWorkday", payload: { minutes: 0 } }),
    null
  );
});

test("parseCommand separates malformed requests from invalid payloads", () => {
  assert.equal(parse({ actionId: " " }).error.status, 400);
  assert.equal(parse({ expectedRevision: 0 }).error.status, 400);
  assert.equal(parse({ expectedRevision: "nope" }).error.status, 400);
  assert.equal(parse({ type: 42 }).error.status, 400);
  assert.equal(parse({ payload: [] }).error.status, 400);

  assert.equal(parse({ type: "pause" }).error.status, 422);
  assert.equal(parse({ type: "addSets", payload: { sets: 2 } }).error.status, 422);
  assert.equal(
    parse({ type: "extendWorkday", payload: { minutes: 721 } }).error.status,
    422
  );
  assert.equal(
    parse({ type: "extendWorkday", payload: { minutes: 30 } }).error,
    null
  );
});

test("start creates a focus session and clamps it to the workday", () => {
  const snapshot = { ...IDLE };
  const result = applyCommand({
    config: CONFIG,
    runtime: IDLE,
    command: command({}),
    now: NOW
  });

  assert.equal(result.runtime.state, "working");
  assert.equal(result.runtime.phase, "focus");
  assert.equal(result.runtime.setIndex, 1);
  assert.equal(result.runtime.totalSets, 2);
  assert.equal(result.runtime.startedAt, NOW);
  assert.equal(result.runtime.phaseStartedAt, NOW);
  assert.equal(result.runtime.phaseEndsAt, NOW + 25 * 60 * 1000);
  assert.equal(result.runtime.workdayEndsAt, WORKDAY_END);
  assert.ok(result.runtime.sessionId);
  assert.deepEqual(IDLE, snapshot);
});

test("start rejects before the workday begins", () => {
  assert.equal(
    applyCommand({
      config: CONFIG,
      runtime: IDLE,
      command: command({}),
      now: NOW - 1
    }).conflict,
    "Workday has not started."
  );
});

test("start rejects a running session or an ended workday", () => {
  assert.equal(
    applyCommand({
      config: CONFIG,
      runtime: WORKING,
      command: command({}),
      now: NOW
    }).conflict,
    "Session already running."
  );

  assert.equal(
    applyCommand({
      config: CONFIG,
      runtime: IDLE,
      command: command({}),
      now: WORKDAY_END
    }).conflict,
    "Workday has ended."
  );
});

test("end closes the running session", () => {
  const result = applyCommand({
    config: CONFIG,
    runtime: WORKING,
    command: command({ type: "end" }),
    now: NOW + 1000
  });

  assert.equal(result.runtime.state, "ended");
  assert.equal(result.runtime.phase, null);
  assert.equal(result.runtime.endedAt, NOW + 1000);
  assert.equal(result.runtime.endedReason, "manual");

  assert.equal(
    applyCommand({
      config: CONFIG,
      runtime: IDLE,
      command: command({ type: "end" }),
      now: NOW
    }).conflict,
    "No running session."
  );
});

test("addSets continues the next focus set after cycle completion", () => {
  const completed = {
    ...WORKING,
    phase: null,
    setIndex: 2,
    phaseEndsAt: null,
    cycleCompletedAt: NOW
  };
  const result = applyCommand({
    config: CONFIG,
    runtime: completed,
    command: command({ type: "addSets", payload: { sets: 1 } }),
    now: NOW + 1000
  });

  assert.equal(result.runtime.phase, "focus");
  assert.equal(result.runtime.setIndex, 3);
  assert.equal(result.runtime.totalSets, 3);
  assert.equal(result.runtime.startedAt, NOW + 1000);
  assert.equal(result.runtime.phaseStartedAt, NOW + 1000);
  assert.equal(result.runtime.phaseEndsAt, NOW + 1000 + 25 * 60 * 1000);
  assert.equal(result.runtime.cycleCompletedAt, null);
});

test("addSets rejects a running phase, the set limit, and an ended workday", () => {
  assert.equal(
    applyCommand({
      config: CONFIG,
      runtime: WORKING,
      command: command({ type: "addSets", payload: { sets: 1 } }),
      now: NOW
    }).conflict,
    "Add sets is only available after the cycle completes."
  );

  assert.equal(
    applyCommand({
      config: CONFIG,
      runtime: { ...WORKING, phase: null, totalSets: 24 },
      command: command({ type: "addSets", payload: { sets: 1 } }),
      now: NOW
    }).conflict,
    "Set limit reached."
  );

  assert.equal(
    applyCommand({
      config: CONFIG,
      runtime: { ...WORKING, phase: null },
      command: command({ type: "addSets", payload: { sets: 1 } }),
      now: WORKDAY_END
    }).conflict,
    "Workday has ended."
  );
});

test("extendWorkday moves the workday and a phase parked at its old end", () => {
  const atBoundary = {
    ...WORKING,
    phaseEndsAt: WORKDAY_END
  };
  const result = applyCommand({
    config: CONFIG,
    runtime: atBoundary,
    command: command({ type: "extendWorkday", payload: { minutes: 30 } }),
    now: WORKDAY_END - 60 * 1000
  });

  assert.equal(result.runtime.workdayEndsAt, WORKDAY_END + 30 * 60 * 1000);
  assert.equal(result.runtime.phaseEndsAt, WORKDAY_END + 30 * 60 * 1000);
});

test("extendWorkday updates an idle schedule and rejects an ended workday", () => {
  const idle = applyCommand({
    config: CONFIG,
    runtime: IDLE,
    command: command({ type: "extendWorkday", payload: { minutes: 30 } }),
    now: NOW
  });

  assert.equal(idle.runtime.workdayEndsAt, WORKDAY_END + 30 * 60 * 1000);
  assert.equal(idle.runtime.phaseEndsAt, null);

  assert.equal(
    applyCommand({
      config: CONFIG,
      runtime: WORKING,
      command: command({ type: "extendWorkday", payload: { minutes: 30 } }),
      now: WORKDAY_END
    }).conflict,
    "Workday has ended."
  );
});
