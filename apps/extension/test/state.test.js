import test from "node:test";
import assert from "node:assert/strict";
import {
  addSets,
  addTask,
  deleteTask,
  endSession,
  extendWorkday,
  markCompletion,
  markWorkdayWarning,
  migrateState,
  onStateChange,
  setConfig,
  snapshotToState,
  startSession,
  syncPomodoro,
  toggleTask,
  updateTask
} from "../src/state.js";
import { WORK_STATE } from "@techcom/shared";

const at = (hour, minute = 0) =>
  new Date(2026, 0, 5, hour, minute, 0, 0).getTime();

function installStorage(initial) {
  const store = { terrarium: initial };

  globalThis.chrome = {
    storage: {
      local: {
        get: async (key) => ({ [key]: store[key] }),
        set: async (patch) => {
          Object.assign(store, patch);
        }
      },
      onChanged: {
        addListener() {},
        removeListener() {}
      }
    }
  };

  return store;
}

test("migrateState maps a running v1 session to v3", () => {
  const startedAt = at(10, 0);

  const state = migrateState({
    version: 1,
    view: { mode: "rail", height: 60 },
    work: {
      state: "working",
      sessionId: "legacy",
      startedAt,
      endedAt: null,
      focusSessions: 2
    },
    todo: [{ id: 1, title: "a", done: true }],
    pomodoro: { startedAt, durationMs: 30 * 60 * 1000 },
    schedule: { endTime: "18:00" }
  });

  assert.equal(state.version, 3);
  assert.equal(state.view.mode, "minimized");
  assert.equal(state.view.height, 60);
  assert.equal(state.config.workMinutes, 30);
  assert.equal(state.config.endTime, "18:00");
  assert.equal(state.config.workSets, 1);
  assert.equal(state.config.breakSets, 1);
  assert.equal(state.pomodoro.phase, "work");
  assert.equal(state.pomodoro.totalSets, 1);
  assert.equal(state.pomodoro.endsAt, at(10, 30));
  assert.equal(state.work.focusSessions, 2);
  assert.equal(state.todo.length, 1);
});

test("migrateState clamps a legacy session that crosses the end time", () => {
  const state = migrateState({
    version: 1,
    pomodoro: { startedAt: at(16, 50), durationMs: 30 * 60 * 1000 },
    schedule: { endTime: "17:00" }
  });

  assert.equal(state.pomodoro.endsAt, at(17, 0));
});

test("migrateState keeps the active slide and defaults older views", () => {
  const kept = migrateState(
    { version: 3, view: { mode: "expanded", height: 60, slide: 0 } },
    at(9)
  );
  const legacy = migrateState(
    { version: 3, view: { mode: "expanded", height: 60 } },
    at(9)
  );

  assert.equal(kept.view.slide, 0);
  assert.equal(legacy.view.slide, 1);
});

test("migrateState upgrades v2 settings to a pair-based config", () => {
  const state = migrateState({
    version: 2,
    view: { mode: "sheet", height: 100 },
    settings: { workSets: 4, breakSets: 2 },
    pomodoro: { phase: "break", setIndex: 2, startedAt: at(9, 0), endsAt: at(9, 5) },
    work: { state: "working", focusSessions: 1 },
    todo: []
  });

  assert.equal(state.version, 3);
  assert.equal(state.view.mode, "expanded");
  assert.equal(state.config.workSets, 4);
  assert.equal(state.config.breakSets, 4);
  assert.equal(state.pomodoro.phase, "break");
  assert.equal(state.pomodoro.setIndex, 2);
  assert.equal(state.pomodoro.totalSets, 4);
  assert.equal(state.pomodoro.endTime, "17:00");
  assert.equal(state.work.focusSessions, 1);
  assert.deepEqual(state.todo, []);
});

test("migrateState returns defaults for empty storage", () => {
  const state = migrateState(null);

  assert.equal(state.version, 3);
  assert.equal(state.config.workSets, 4);
  assert.equal(state.config.breakSets, 4);
  assert.equal(state.work.state, WORK_STATE.IDLE);
  assert.equal(state.pomodoro.phase, null);
  assert.equal(state.todo.length, 3);
});

test("work progression ends with the final break", async () => {
  const store = installStorage(null);

  await setConfig(
    { workMinutes: 25, breakMinutes: 5, workSets: 2 },
    at(9, 0)
  );
  await startSession(at(9, 0));

  assert.equal(store.terrarium.pomodoro.endsAt, at(9, 25));

  await syncPomodoro(at(9, 25));
  assert.equal(store.terrarium.pomodoro.phase, "break");
  assert.equal(store.terrarium.work.focusSessions, 1);

  await syncPomodoro(at(9, 30));
  assert.equal(store.terrarium.pomodoro.phase, "work");
  assert.equal(store.terrarium.pomodoro.setIndex, 2);

  await syncPomodoro(at(9, 55));
  assert.equal(store.terrarium.pomodoro.phase, "break");
  assert.equal(store.terrarium.work.focusSessions, 2);

  await syncPomodoro(at(10, 0));
  assert.equal(store.terrarium.pomodoro.phase, null);
  assert.equal(store.terrarium.work.state, WORK_STATE.WORKING);
  assert.equal(store.terrarium.work.focusSessions, 2);
});

test("addSets starts a new pair after the cycle is done", async () => {
  const store = installStorage(null);

  await setConfig(
    { workMinutes: 25, breakMinutes: 5, workSets: 1 },
    at(9, 0)
  );
  await startSession(at(9, 0));
  await syncPomodoro(at(9, 26));
  await syncPomodoro(at(9, 31));

  assert.equal(store.terrarium.pomodoro.phase, null);

  await addSets(1, at(9, 31));

  assert.equal(store.terrarium.pomodoro.phase, "work");
  assert.equal(store.terrarium.pomodoro.setIndex, 2);
  assert.equal(store.terrarium.pomodoro.totalSets, 2);
  assert.equal(store.terrarium.pomodoro.endsAt, at(9, 56));

  await addSets(3, at(9, 31));

  assert.equal(store.terrarium.pomodoro.totalSets, 5);
  assert.equal(store.terrarium.config.workSets, 1);
});

test("addSets continues 4/4 to 5/5 and completes the added pair", async () => {
  const store = installStorage(null);

  await setConfig(
    { workMinutes: 25, breakMinutes: 5, workSets: 4 },
    at(9, 0)
  );
  await startSession(at(9, 0));
  await syncPomodoro(at(11, 0));

  assert.equal(store.terrarium.pomodoro.phase, null);
  assert.equal(store.terrarium.pomodoro.setIndex, 4);
  assert.equal(store.terrarium.pomodoro.totalSets, 4);

  await addSets(1, at(11, 0));

  assert.equal(store.terrarium.pomodoro.phase, "work");
  assert.equal(store.terrarium.pomodoro.setIndex, 5);
  assert.equal(store.terrarium.pomodoro.totalSets, 5);
  assert.equal(store.terrarium.pomodoro.endsAt, at(11, 25));

  await syncPomodoro(at(11, 25));
  assert.equal(store.terrarium.pomodoro.phase, "break");
  assert.equal(store.terrarium.pomodoro.setIndex, 5);

  await syncPomodoro(at(11, 30));
  assert.equal(store.terrarium.pomodoro.phase, null);
  assert.equal(store.terrarium.pomodoro.setIndex, 5);
  assert.equal(store.terrarium.pomodoro.totalSets, 5);
});

test("addSets continues 4/4 to 5/7 through 7/7", async () => {
  const store = installStorage(null);

  await setConfig(
    { workMinutes: 25, breakMinutes: 5, workSets: 4 },
    at(9, 0)
  );
  await startSession(at(9, 0));
  await syncPomodoro(at(11, 0));
  await addSets(3, at(11, 0));

  assert.equal(store.terrarium.pomodoro.phase, "work");
  assert.equal(store.terrarium.pomodoro.setIndex, 5);
  assert.equal(store.terrarium.pomodoro.totalSets, 7);

  await syncPomodoro(at(11, 25));
  assert.equal(store.terrarium.pomodoro.phase, "break");
  assert.equal(store.terrarium.pomodoro.setIndex, 5);
  assert.equal(store.terrarium.pomodoro.totalSets, 7);

  await syncPomodoro(at(12, 30));
  assert.equal(store.terrarium.pomodoro.phase, null);
  assert.equal(store.terrarium.pomodoro.setIndex, 7);
  assert.equal(store.terrarium.pomodoro.totalSets, 7);
});

test("syncPomodoro ends the session when the workday ends during Break", async () => {
  const store = installStorage(null);

  await setConfig(
    { workMinutes: 25, breakMinutes: 30, workSets: 1 },
    at(16, 30)
  );
  await startSession(at(16, 30));
  await syncPomodoro(at(16, 55));

  assert.equal(store.terrarium.pomodoro.phase, "break");
  assert.equal(store.terrarium.pomodoro.endsAt, at(17, 0));

  await syncPomodoro(at(17, 0));

  assert.equal(store.terrarium.work.state, WORK_STATE.ENDED);
  assert.equal(store.terrarium.work.endedAt, at(17, 0));
});

test("syncPomodoro clamps a Focus phase to the workday end", async () => {
  const store = installStorage(null);

  await setConfig({ workMinutes: 25, breakMinutes: 5 }, at(16, 50));
  await startSession(at(16, 50));

  assert.equal(store.terrarium.pomodoro.endsAt, at(17, 0));

  await syncPomodoro(at(17, 0));

  assert.equal(store.terrarium.work.state, WORK_STATE.ENDED);
  assert.equal(store.terrarium.work.endedAt, at(17, 0));
});

test("startSession starts a fresh first set after End session", async () => {
  const store = installStorage(null);

  await setConfig(
    { workMinutes: 25, breakMinutes: 5, workSets: 4 },
    at(9, 0)
  );
  await startSession(at(9, 0));
  await endSession(at(10, 0));
  await startSession(at(10, 5));

  assert.equal(store.terrarium.work.state, WORK_STATE.WORKING);
  assert.equal(store.terrarium.pomodoro.phase, "work");
  assert.equal(store.terrarium.pomodoro.setIndex, 1);
  assert.equal(store.terrarium.pomodoro.totalSets, 4);
  assert.equal(store.terrarium.pomodoro.startedAt, at(10, 5));
});

test("addSets is rejected after the workday end", async () => {
  const store = installStorage(null);

  await setConfig(
    {
      workMinutes: 25,
      breakMinutes: 5,
      workSets: 1,
      endTime: "10:00"
    },
    at(9, 0)
  );
  await startSession(at(9, 0));
  await syncPomodoro(at(9, 30));

  assert.equal(store.terrarium.pomodoro.phase, null);

  await addSets(1, at(10, 0));

  assert.equal(store.terrarium.pomodoro.totalSets, 1);
  assert.equal(store.terrarium.pomodoro.phase, null);
});

test("migrateState keeps the session set count at cycle complete", () => {
  const state = migrateState(
    {
      version: 3,
      config: { workSets: 1 },
      work: { state: "working" },
      pomodoro: {
        phase: null,
        setIndex: 2,
        totalSets: 2,
        workMinutes: 25,
        breakMinutes: 5,
        endTime: "17:00"
      }
    },
    at(10, 0)
  );

  assert.equal(state.pomodoro.phase, null);
  assert.equal(state.pomodoro.setIndex, 2);
  assert.equal(state.pomodoro.totalSets, 2);
});

test("extendWorkday moves the running session end", async () => {
  const store = installStorage(null);

  await setConfig(
    { workMinutes: 60, breakMinutes: 5, workSets: 1 },
    at(9, 0)
  );
  await startSession(at(16, 30));

  assert.equal(store.terrarium.pomodoro.endsAt, at(17, 0));

  await extendWorkday(at(16, 45));

  assert.equal(store.terrarium.workday.extraMinutes, 30);
  assert.equal(store.terrarium.pomodoro.endTime, "17:30");
  assert.equal(store.terrarium.pomodoro.endsAt, at(17, 30));

  await syncPomodoro(at(17, 30));

  assert.equal(store.terrarium.work.state, WORK_STATE.ENDED);
  assert.equal(store.terrarium.work.endedAt, at(17, 30));
});

test("extendWorkday changes the next session when idle", async () => {
  const store = installStorage(null);

  await extendWorkday(at(17, 10));
  await startSession(at(17, 10));

  assert.equal(store.terrarium.pomodoro.endTime, "17:30");
  assert.equal(store.terrarium.pomodoro.endsAt, at(17, 30));
});

test("syncPomodoro ends the session at the workday end", async () => {
  const store = installStorage(null);

  await setConfig({ workMinutes: 60, breakMinutes: 5 }, at(9, 0));
  await startSession(at(16, 30));
  await syncPomodoro(at(17, 0));

  assert.equal(store.terrarium.work.state, WORK_STATE.ENDED);
  assert.equal(store.terrarium.work.endedAt, at(17, 0));
  assert.equal(store.terrarium.pomodoro.phase, null);
});

test("endSession moves a running cycle to ended", async () => {
  const store = installStorage(null);

  await setConfig({ workMinutes: 25 }, at(9, 0));
  await startSession(at(9, 0));
  await endSession(at(9, 10));

  assert.equal(store.terrarium.work.state, WORK_STATE.ENDED);
  assert.equal(store.terrarium.work.endedAt, at(9, 10));
  assert.equal(store.terrarium.pomodoro.phase, null);
});

test("setConfig is rejected while a session is running", async () => {
  const store = installStorage(null);

  await setConfig({ workMinutes: 25 }, at(9, 0));
  await startSession(at(9, 0));

  const result = await setConfig({ workMinutes: 50 }, at(9, 5));

  assert.equal(result, null);
  assert.equal(store.terrarium.config.workMinutes, 25);
});

test("todo CRUD keeps the newest task first and rejects empty titles", async () => {
  const store = installStorage({ version: 3, todo: [] });

  await addTask("  First  ");
  await addTask("Second");

  assert.equal(store.terrarium.todo.length, 2);
  assert.equal(store.terrarium.todo[0].title, "Second");
  assert.equal(store.terrarium.todo[1].title, "First");

  const id = store.terrarium.todo[1].id;

  await updateTask(id, "First edited");
  assert.equal(store.terrarium.todo[1].title, "First edited");

  assert.equal(await updateTask(id, "  "), null);

  await toggleTask(id);
  assert.equal(store.terrarium.todo[1].done, true);

  assert.equal(await addTask("  "), null);

  await deleteTask(id);
  assert.equal(store.terrarium.todo.length, 1);
});

test("onStateChange forwards local To-do edits to every overlay", () => {
  let listener;

  globalThis.chrome = {
    storage: {
      local: { get: async () => ({}), set: async () => {} },
      onChanged: {
        addListener(fn) {
          listener = fn;
        },
        removeListener(fn) {
          if (listener === fn) listener = null;
        }
      }
    }
  };

  let received = null;
  const stop = onStateChange((next) => {
    received = next;
  });

  listener(
    {
      terrarium: {
        newValue: {
          version: 3,
          todo: [{ id: "shared", title: "Cross tab", done: true }]
        }
      }
    },
    "local"
  );

  assert.equal(received.todo[0].title, "Cross tab");
  assert.equal(received.todo[0].done, true);

  listener({ terrarium: { newValue: { version: 3, todo: [] } } }, "sync");
  assert.equal(received.todo.length, 1);

  stop();
  assert.equal(listener, null);
});

test("notification markers are stored per day and per completion", async () => {
  const store = installStorage(null);

  await markWorkdayWarning("2026-01-05");
  await markCompletion("session-1", 4);

  assert.equal(store.terrarium.notices.workdayWarningDate, "2026-01-05");
  assert.equal(store.terrarium.notices.completionKey, "session-1:4");
});

test("a remote snapshot continues through local phase advancement", async () => {
  const store = installStorage(null);
  const now = at(9);
  const state = migrateState(store.terrarium, now);
  const snapshot = {
    config: {
      workMinutes: 25,
      breakMinutes: 5,
      workSets: 2,
      breakSets: 2,
      startTime: "09:00",
      endTime: "23:59",
      timezone: "UTC",
      revision: 1
    },
    runtime: {
      state: "working",
      phase: "focus",
      sessionId: "remote-session",
      setIndex: 1,
      totalSets: 2,
      startedAt: new Date(now).toISOString(),
      phaseStartedAt: new Date(now).toISOString(),
      phaseEndsAt: new Date(now + 25 * 60 * 1000).toISOString(),
      workdayEndsAt: null,
      focusSessions: 0,
      cycleCompletedAt: null,
      endedAt: null,
      endedReason: null,
      revision: 1
    }
  };

  store.terrarium = snapshotToState(snapshot, state, now);
  await syncPomodoro(now + 26 * 60 * 1000);

  assert.equal(store.terrarium.pomodoro.phase, "break");
  assert.equal(store.terrarium.work.focusSessions, 1);
});

test("a remote snapshot keeps the account timezone", () => {
  const store = installStorage(null);
  const now = Date.UTC(2026, 0, 6, 12, 0);
  const state = migrateState(store.terrarium, now);
  const next = snapshotToState(
    {
      config: {
        workMinutes: 25,
        breakMinutes: 5,
        workSets: 4,
        startTime: "09:00",
        endTime: "17:00",
        timezone: "Asia/Jakarta"
      },
      runtime: { state: "idle" }
    },
    state,
    now
  );

  assert.equal(next.config.timezone, "Asia/Jakarta");
});

test("migrateState falls back safely from a corrupt stored shape", () => {
  const state = migrateState(
    {
      version: 3,
      config: "bad",
      work: "bad",
      pomodoro: [],
      workday: null,
      notices: 1,
      todo: "no"
    },
    at(9)
  );

  assert.equal(state.version, 3);
  assert.equal(state.work.state, WORK_STATE.IDLE);
  assert.equal(state.pomodoro.phase, null);
  assert.ok(Array.isArray(state.todo));
});
