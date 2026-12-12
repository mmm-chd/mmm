import { createClient } from "@supabase/supabase-js";

const AUTH_KEY = "terrarium.auth";
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3001";
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const FETCH_CONFIG = "TERRARIUM_FETCH_CONFIG";
const COMMAND = "TERRARIUM_COMMAND";
const SYNC = "TERRARIUM_SYNC";
const SNAPSHOT = "TERRARIUM_SNAPSHOT";

let supabase = null;
let channel = null;
let realtimeExpiresAt = 0;
let refreshTimer = null;
let reconnectTimer = null;
let snapshotTimer = null;
let reconnectAttempt = 0;
let syncGeneration = 0;
let lastSnapshot = null;

async function loadAuth() {
  const stored = await chrome.storage.local.get(AUTH_KEY);
  const auth = stored[AUTH_KEY];

  if (!auth || typeof auth.token !== "string" || !auth.token) return null;

  if (auth.expiresAt && Date.parse(auth.expiresAt) <= Date.now()) {
    await chrome.storage.local.remove(AUTH_KEY);
    return null;
  }

  return auth;
}

async function broadcast(message) {
  const tabs = await chrome.tabs.query({});

  await Promise.allSettled(
    tabs
      .filter((tab) => typeof tab.id === "number")
      .map((tab) => chrome.tabs.sendMessage(tab.id, message))
  );
}

async function publishSnapshot(snapshot, auth = true) {
  lastSnapshot = snapshot;
  await broadcast({ type: SNAPSHOT, snapshot, auth });
}

async function fetchSnapshot(auth) {
  try {
    const response = await fetch(`${API_BASE}/api/terrarium`, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });

    if (response.status === 401) {
      await chrome.storage.local.remove(AUTH_KEY);
      return { auth: false, snapshot: null };
    }

    const data = await response.json().catch(() => null);

    return { auth: true, snapshot: response.ok ? data : null };
  } catch {
    return { auth: true, snapshot: null, offline: true };
  }
}

async function fetchRealtimeToken(auth) {
  try {
    const response = await fetch(`${API_BASE}/api/realtime/token`, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });

    if (response.status === 401) {
      await chrome.storage.local.remove(AUTH_KEY);
      return null;
    }

    const data = await response.json().catch(() => null);

    if (!response.ok || typeof data?.token !== "string") return null;

    realtimeExpiresAt = Date.parse(data.expiresAt) || 0;
    return data.token;
  } catch {
    return null;
  }
}

async function stopRealtime() {
  clearTimeout(refreshTimer);
  clearTimeout(reconnectTimer);
  clearTimeout(snapshotTimer);
  refreshTimer = null;
  reconnectTimer = null;
  snapshotTimer = null;
  realtimeExpiresAt = 0;

  const client = supabase;
  const current = channel;

  supabase = null;
  channel = null;

  if (!client) return;

  if (current) {
    try {
      await client.removeChannel(current);
    } catch {
      // a dead socket is already disconnected
    }
  }

  try {
    await client.removeAllChannels();
  } catch {
    // ignore cleanup failures
  }

  try {
    client.realtime.disconnect();
  } catch {
    // ignore cleanup failures
  }
}

function scheduleRefresh(auth, generation) {
  clearTimeout(refreshTimer);

  if (!realtimeExpiresAt) return;

  const delay = Math.max(30_000, realtimeExpiresAt - Date.now() - 60_000);

  refreshTimer = setTimeout(async () => {
    if (generation !== syncGeneration) return;

    const token = await fetchRealtimeToken(auth);

    if (generation !== syncGeneration) return;

    if (!token) {
      scheduleReconnect(auth, generation);
      return;
    }

    supabase?.realtime.setAuth(token);
    scheduleRefresh(auth, generation);
  }, delay);
}

function scheduleSnapshot(auth, generation) {
  clearTimeout(snapshotTimer);

  snapshotTimer = setTimeout(async () => {
    if (generation !== syncGeneration) return;

    const { snapshot, auth: stillAuth } = await fetchSnapshot(auth);

    if (generation !== syncGeneration) return;

    if (!stillAuth) {
      await broadcast({ type: SNAPSHOT, snapshot: null, auth: false });
      return;
    }

    if (snapshot) await publishSnapshot(snapshot, true);
  }, 300);
}

function scheduleReconnect(auth, generation) {
  clearTimeout(reconnectTimer);

  const delay = Math.min(30_000, 1000 * 2 ** reconnectAttempt);
  reconnectAttempt += 1;

  reconnectTimer = setTimeout(() => {
    if (generation !== syncGeneration) return;
    connectRealtime(auth, generation);
  }, delay);
}

async function connectRealtime(auth, generation) {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.warn("Terrarium: Supabase Realtime is not configured.");
    return;
  }

  if (generation !== syncGeneration) return;

  const token = await fetchRealtimeToken(auth);

  if (generation !== syncGeneration) return;

  if (!token) {
    scheduleReconnect(auth, generation);
    return;
  }

  if (!supabase) {
    supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false }
    });
  }

  if (channel) {
    try {
      await supabase.removeChannel(channel);
    } catch {
      // the previous channel may already be closed
    }
    channel = null;
  }

  supabase.realtime.setAuth(token);
  channel = supabase.channel(`terrarium:${auth.user?.id ?? "user"}`);

  channel.on(
    "postgres_changes",
    { event: "*", schema: "public", table: "TerrariumConfig" },
    () => scheduleSnapshot(auth, generation)
  );
  channel.on(
    "postgres_changes",
    { event: "*", schema: "public", table: "TerrariumRuntime" },
    () => scheduleSnapshot(auth, generation)
  );
  channel.subscribe((status) => {
    if (generation !== syncGeneration) return;

    if (status === "SUBSCRIBED") {
      reconnectAttempt = 0;
      scheduleRefresh(auth, generation);
    }

    if (
      status === "CHANNEL_ERROR" ||
      status === "TIMED_OUT" ||
      status === "CLOSED"
    ) {
      scheduleReconnect(auth, generation);
    }
  });
}

async function startSync() {
  const generation = ++syncGeneration;

  await stopRealtime();

  const auth = await loadAuth();

  if (generation !== syncGeneration) return;

  lastSnapshot = null;

  if (!auth) {
    await broadcast({ type: SNAPSHOT, snapshot: null, auth: false });
    return;
  }

  const { auth: stillAuth, snapshot } = await fetchSnapshot(auth);

  if (generation !== syncGeneration) return;

  if (!stillAuth) {
    await broadcast({ type: SNAPSHOT, snapshot: null, auth: false });
    return;
  }

  if (!snapshot) {
    await broadcast({ type: SNAPSHOT, snapshot: null, auth: true });
    return;
  }

  await publishSnapshot(snapshot, true);
  await connectRealtime(auth, generation);
}

async function fetchConfig() {
  const auth = await loadAuth();

  if (!auth) return { auth: false, config: null };

  const { auth: stillAuth, snapshot } = await fetchSnapshot(auth);

  return {
    auth: stillAuth,
    config: snapshot?.config ?? null
  };
}

async function handleCommand(command) {
  const auth = await loadAuth();

  if (!auth) {
    return { ok: false, auth: false, error: "Authentication required." };
  }

  if (!command || typeof command.type !== "string") {
    return { ok: false, error: "Invalid command." };
  }

  if (!lastSnapshot) {
    const { snapshot } = await fetchSnapshot(auth);

    if (!snapshot) {
      return { ok: false, error: "Unable to load terrarium." };
    }

    lastSnapshot = snapshot;
  }

  let response;

  try {
    response = await fetch(`${API_BASE}/api/terrarium/commands`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${auth.token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        actionId: crypto.randomUUID(),
        expectedRevision: lastSnapshot.runtime.revision,
        type: command.type,
        payload: command.payload ?? {}
      })
    });
  } catch {
    return { ok: false, offline: true, error: "Cannot reach the server." };
  }

  const data = await response.json().catch(() => null);

  if (response.ok) {
    await publishSnapshot(data, true);
    return { ok: true, snapshot: data };
  }

  if (response.status === 401) {
    await chrome.storage.local.remove(AUTH_KEY);
    return { ok: false, auth: false, error: "Authentication required." };
  }

  if (response.status === 409 && data?.snapshot) {
    await publishSnapshot(data.snapshot, true);
    return {
      ok: false,
      conflict: true,
      error: data.error,
      snapshot: data.snapshot
    };
  }

  return {
    ok: false,
    error: data?.error ?? `Command failed: ${response.status}`
  };
}

chrome.action.onClicked.addListener(async (tab) => {
  if (typeof tab.id !== "number") return;

  try {
    await chrome.tabs.sendMessage(tab.id, {
      type: "TOGGLE_TERRARIUM"
    });
  } catch {
    // pages without the content script (browser UI, web store) are expected
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === FETCH_CONFIG) {
    fetchConfig()
      .then(sendResponse)
      .catch(() => sendResponse({ auth: true, config: null }));

    return true;
  }

  if (message?.type === COMMAND) {
    handleCommand(message.command)
      .then(sendResponse)
      .catch((error) => sendResponse({ ok: false, error: error.message }));

    return true;
  }

  if (message?.type === SYNC) {
    startSync()
      .then(() => sendResponse({ ok: true }))
      .catch(() => sendResponse({ ok: false }));

    return true;
  }
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local" || !changes[AUTH_KEY]) return;
  startSync();
});

startSync().catch((error) => {
  console.warn("Terrarium: sync start failed.", error);
});
