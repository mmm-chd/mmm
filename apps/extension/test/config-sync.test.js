import test from "node:test";
import assert from "node:assert/strict";
import { migrateState } from "../src/state.js";
import { syncConfig } from "../src/config-sync.js";

function installStorage(initial = {}, sendMessage) {
  const store = { ...initial };

  globalThis.chrome = {
    storage: {
      local: {
        get: async (key) => ({ [key]: store[key] }),
        set: async (patch) => {
          Object.assign(store, patch);
        },
        remove: async (key) => {
          delete store[key];
        }
      },
      onChanged: {
        addListener() {},
        removeListener() {}
      }
    },
    runtime: {
      sendMessage:
        sendMessage ??
        (async () => {
          throw new Error("unexpected config request");
        })
    }
  };

  return store;
}

function stateWithConfig(config) {
  const state = migrateState(null);

  state.config = config;

  return state;
}

const customConfig = {
  workMinutes: 30,
  breakMinutes: 7,
  workSets: 3,
  breakSets: 3,
  startTime: "08:00",
  endTime: "16:00"
};

test("syncConfig applies a valid backend config when idle", async () => {
  const store = installStorage(
    { terrarium: stateWithConfig(customConfig) },
    async () => ({
      auth: true,
      config: {
        workMinutes: 40,
        breakMinutes: 10,
        workSets: 2,
        breakSets: 2,
        startTime: "07:30",
        endTime: "15:30"
      }
    })
  );

  assert.equal(await syncConfig(), "updated");
  assert.equal(store.terrarium.config.workMinutes, 40);
  assert.equal(store.terrarium.config.workSets, 2);
});

test("syncConfig falls back to defaults when signed out", async () => {
  const store = installStorage(
    { terrarium: stateWithConfig(customConfig) },
    async () => ({ auth: false, config: null })
  );

  assert.equal(await syncConfig(), "default");
  assert.equal(store.terrarium.config.workMinutes, 25);
  assert.equal(store.terrarium.config.startTime, "09:00");
});

test("syncConfig refuses to apply config while a session is running", async () => {
  const state = stateWithConfig(customConfig);

  state.work.state = "working";

  const store = installStorage({ terrarium: state }, async () => {
    throw new Error("should not fetch while a session is running");
  });

  assert.equal(await syncConfig(), "locked");
  assert.equal(store.terrarium.config.workMinutes, 30);
});

test("syncConfig keeps the last valid config when the backend sends garbage", async () => {
  const store = installStorage(
    { terrarium: stateWithConfig(customConfig) },
    async () => ({
      auth: true,
      config: {
        workMinutes: 0,
        breakMinutes: 5,
        workSets: 4,
        startTime: "09:00",
        endTime: "17:00"
      }
    })
  );

  assert.equal(await syncConfig(), "invalid");
  assert.equal(store.terrarium.config.workMinutes, 30);
});
