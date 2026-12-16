import test from "node:test";
import assert from "node:assert/strict";
import {
  createSnapshot,
  toApiRuntime,
  toStoredRuntime
} from "../src/domain/pomodoro/snapshot.js";

const START = Date.parse("2026-01-15T09:00:00.000Z");
const CONFIG = {
  workMinutes: 25,
  breakMinutes: 5,
  workSets: 2,
  breakSets: 2,
  startTime: "09:00",
  endTime: "17:00",
  timezone: "UTC",
  revision: 3
};
const STORED = {
  id: "runtime-1",
  userId: "user-1",
  state: "working",
  phase: "focus",
  setIndex: 1,
  totalSets: 2,
  startedAt: new Date(START),
  phaseStartedAt: new Date(START),
  phaseEndsAt: new Date(START + 25 * 60 * 1000),
  workdayEndsAt: new Date("2026-01-15T17:00:00.000Z"),
  focusSessions: 0,
  revision: 1,
  updatedAt: new Date(START)
};

test("toApiRuntime converts runtime timestamps to ISO strings", () => {
  const derived = {
    ...STORED,
    phase: "break",
    phaseStartedAt: START + 25 * 60 * 1000,
    phaseEndsAt: START + 30 * 60 * 1000
  };
  const runtime = toApiRuntime(STORED, derived);

  assert.equal(runtime.phase, "break");
  assert.equal(runtime.startedAt, new Date(START).toISOString());
  assert.equal(
    runtime.phaseStartedAt,
    new Date(START + 25 * 60 * 1000).toISOString()
  );
  assert.equal(runtime.id, "runtime-1");
  assert.equal(runtime.updatedAt, STORED.updatedAt);
});

test("toStoredRuntime converts timestamps to Date values", () => {
  const stored = toStoredRuntime({
    ...STORED,
    startedAt: START,
    phaseEndsAt: null
  });

  assert.ok(stored.startedAt instanceof Date);
  assert.equal(stored.startedAt.getTime(), START);
  assert.equal(stored.phaseEndsAt, null);
});

test("createSnapshot includes serverTime and derived runtime", () => {
  const now = START + 26 * 60 * 1000;
  const snapshot = createSnapshot({ config: CONFIG, runtime: STORED, now });

  assert.equal(snapshot.serverTime, new Date(now).toISOString());
  assert.equal(snapshot.runtime.phase, "break");
  assert.equal(snapshot.runtime.focusSessions, 1);
  assert.equal(
    snapshot.runtime.phaseEndsAt,
    new Date(START + 30 * 60 * 1000).toISOString()
  );
  assert.deepEqual(snapshot.config, {
    workMinutes: 25,
    breakMinutes: 5,
    workSets: 2,
    breakSets: 2,
    startTime: "09:00",
    endTime: "17:00",
    timezone: "UTC",
    revision: 3
  });
  assert.equal(snapshot.runtime.revision, 1);
  assert.equal("id" in snapshot.config, false);
  assert.equal("userId" in snapshot.config, false);
  assert.equal("id" in snapshot.runtime, false);
  assert.equal("userId" in snapshot.runtime, false);
  assert.equal("updatedAt" in snapshot.runtime, false);
});
