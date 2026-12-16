import test from "node:test";
import assert from "node:assert/strict";
import { alarmSchedule, currentEndTime, workdayEndForState } from "../src/alarms.js";
import { localDateKey } from "../src/pomodoro.js";
import { migrateState } from "../src/state.js";

const NOW = Date.parse("2026-01-15T09:00:00.000Z");

test("currentEndTime applies today's extra minutes only", () => {
  const today = {
    ...migrateState(null, NOW),
    workday: { date: localDateKey(NOW), extraMinutes: 30 }
  };

  assert.equal(currentEndTime(today, NOW), "17:30");

  assert.equal(
    currentEndTime({ ...today, workday: { date: "2000-01-01", extraMinutes: 30 } }, NOW),
    "17:00"
  );
});

test("alarmSchedule places the warning 15 minutes before the workday end", () => {
  const state = migrateState(null, NOW);
  const endAt = workdayEndForState(state, NOW);
  const schedule = alarmSchedule(state, NOW);

  assert.equal(schedule.endAt, endAt);
  assert.equal(schedule.warningAt, endAt - 15 * 60 * 1000);
  assert.equal(schedule.phaseAt, null);
});

test("alarmSchedule skips the warning after it was shown today", () => {
  const state = {
    ...migrateState(null, NOW),
    notices: {
      workdayWarningDate: localDateKey(NOW),
      completionKey: null
    }
  };

  assert.equal(alarmSchedule(state, NOW).warningAt, null);
});

test("alarmSchedule moves a missed warning to the next second", () => {
  const base = migrateState(null, NOW);
  const endAt = workdayEndForState(base, NOW);
  const lateNow = endAt - 10 * 60 * 1000;
  const state = {
    ...base,
    workday: { date: localDateKey(lateNow), extraMinutes: 0 }
  };

  assert.equal(alarmSchedule(state, lateNow).warningAt, lateNow + 1000);
});

test("alarmSchedule tracks a running phase", () => {
  const base = migrateState(null, NOW);
  const state = {
    ...base,
    work: { ...base.work, state: "working" },
    pomodoro: { ...base.pomodoro, endsAt: NOW + 10 * 60 * 1000 }
  };

  assert.equal(alarmSchedule(state, NOW).phaseAt, NOW + 10 * 60 * 1000);
});
