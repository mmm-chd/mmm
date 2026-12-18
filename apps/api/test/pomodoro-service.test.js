import test from "node:test";
import assert from "node:assert/strict";
import { ensureTerrarium } from "../src/modules/pomodoro/repository.js";
import { sendCommand } from "../src/modules/pomodoro/service.js";

const NOW = Date.parse("2026-01-15T09:00:00.000Z");
const CONFIG = {
  workMinutes: 25,
  breakMinutes: 5,
  workSets: 2,
  startTime: "09:00",
  endTime: "17:00",
  timezone: "UTC",
  revision: 1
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
const COMMAND = {
  actionId: "action-1",
  expectedRevision: 1,
  type: "start",
  payload: {}
};

function createRepository({ failFirst = false } = {}) {
  let transactions = 0;
  let lastUpdate = null;

  const repository = {
    get transactions() {
      return transactions;
    },
    get lastUpdate() {
      return lastUpdate;
    },
    async transaction(work) {
      transactions += 1;

      if (failFirst && transactions === 1) {
        const error = new Error("write conflict");
        error.code = "P2034";
        throw error;
      }

      return work(repository);
    },
    async findAction() {
      return null;
    },
    async ensureTerrarium() {
      return { config: CONFIG, runtime: IDLE };
    },
    async updateRuntime(_userId, _revision, data) {
      lastUpdate = data;
      return { count: 1 };
    },
    async createAction() {},
    async findRuntime() {
      return { ...IDLE, state: "working", phase: "focus", revision: 2 };
    }
  };

  return repository;
}

test("sendCommand retries one transient transaction failure", async () => {
  const repository = createRepository({ failFirst: true });
  const result = await sendCommand("user-1", COMMAND, NOW, { repository });

  assert.equal(repository.transactions, 2);
  assert.equal(repository.lastUpdate.state, "working");
  assert.equal(result.snapshot.runtime.state, "working");
});

test("ensureTerrarium reads both rows without writing when they exist", async () => {
  let writes = 0;
  const tx = {
    terrariumConfig: {
      findUnique: async () => ({ ...CONFIG }),
      upsert: async () => {
        writes += 1;
      }
    },
    terrariumRuntime: {
      findUnique: async () => ({ ...IDLE }),
      upsert: async () => {
        writes += 1;
      }
    }
  };

  const result = await ensureTerrarium("user-1", tx);

  assert.equal(writes, 0);
  assert.equal(result.config.revision, 1);
  assert.equal(result.runtime.state, "idle");
});

test("ensureTerrarium creates only the missing row", async () => {
  const writes = [];
  const tx = {
    terrariumConfig: {
      findUnique: async () => ({ ...CONFIG }),
      upsert: async () => {
        writes.push("config");
      }
    },
    terrariumRuntime: {
      findUnique: async () => null,
      upsert: async () => {
        writes.push("runtime");
        return { ...IDLE };
      }
    }
  };

  const result = await ensureTerrarium("user-1", tx);

  assert.deepEqual(writes, ["runtime"]);
  assert.equal(result.runtime.state, "idle");
});
