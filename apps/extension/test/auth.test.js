import test from "node:test";
import assert from "node:assert/strict";
import {
  API_BASE,
  AUTH_KEY,
  loadAuth,
  login,
  logout,
  restoreSession
} from "../src/auth.js";

function installStorage(initial = {}) {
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
      }
    }
  };

  return store;
}

const future = () => new Date(Date.now() + 60 * 60 * 1000).toISOString();

test("API_BASE defaults to the production origin without a trailing slash", () => {
  assert.equal(API_BASE, "https://api-hesper.vercel.app");
});

test("loadAuth drops an expired stored session", async () => {
  const store = installStorage({
    [AUTH_KEY]: {
      token: "expired",
      expiresAt: new Date(Date.now() - 1000).toISOString(),
      user: { id: "user-1", email: "user@example.com" }
    }
  });

  assert.equal(await loadAuth(), null);
  assert.equal(store[AUTH_KEY], undefined);
});

test("login stores the session without storing the password", async () => {
  const store = installStorage();
  let request = null;

  globalThis.fetch = async (url, options) => {
    request = { url, options };
    return Response.json({
      token: "session-token",
      expiresAt: future(),
      user: { id: "user-1", email: "user@example.com" },
      password: "must-not-be-stored"
    });
  };

  const auth = await login("user@example.com", "password123");

  assert.equal(request.url, `${API_BASE}/api/auth/login`);
  assert.deepEqual(JSON.parse(request.options.body), {
    email: "user@example.com",
    password: "password123"
  });
  assert.equal(store[AUTH_KEY].token, "session-token");
  assert.equal(store[AUTH_KEY].password, undefined);
  assert.equal(auth.user.email, "user@example.com");
});

test("restoreSession clears a token rejected by the server", async () => {
  const store = installStorage({
    [AUTH_KEY]: {
      token: "expired-token",
      expiresAt: future(),
      user: { id: "user-1", email: "user@example.com" }
    }
  });

  globalThis.fetch = async () =>
    Response.json({ error: "Authentication required." }, { status: 401 });

  const result = await restoreSession();

  assert.equal(result.auth, null);
  assert.equal(store[AUTH_KEY], undefined);
});

test("restoreSession keeps a saved session when offline", async () => {
  const saved = {
    token: "offline-token",
    expiresAt: future(),
    user: { id: "user-1", email: "user@example.com" }
  };
  const store = installStorage({ [AUTH_KEY]: saved });

  globalThis.fetch = async () => {
    throw new Error("network down");
  };

  const result = await restoreSession();

  assert.equal(result.online, false);
  assert.equal(result.auth.token, saved.token);
  assert.match(result.error, /Cannot reach the server/);
  assert.equal(store[AUTH_KEY].token, saved.token);
});

test("restoreSession drops a locally expired session without a request", async () => {
  const store = installStorage({
    [AUTH_KEY]: {
      token: "old-token",
      expiresAt: new Date(Date.now() - 60_000).toISOString(),
      user: { id: "user-1", email: "user@example.com" }
    }
  });

  globalThis.fetch = async () => {
    throw new Error("should not be called");
  };

  const result = await restoreSession();

  assert.equal(result.auth, null);
  assert.equal(store[AUTH_KEY], undefined);
});

test("logout clears the local token even when the server is unreachable", async () => {
  const store = installStorage({
    [AUTH_KEY]: {
      token: "session-token",
      expiresAt: future(),
      user: { id: "user-1", email: "user@example.com" }
    }
  });

  globalThis.fetch = async () => {
    throw new Error("network down");
  };

  const result = await logout("session-token");

  assert.deepEqual(result, { online: false });
  assert.equal(store[AUTH_KEY], undefined);
});
