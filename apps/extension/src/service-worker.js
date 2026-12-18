import { createClient } from "@supabase/supabase-js";
import { WORK_STATE } from "@techcom/shared";
import { API_BASE, fetchWithTimeout } from "./api-base.js";
import { ERROR_CODE, normalizeApiError } from "./api-error.js";
import { completionKey, isCycleDone, localDateKey } from "./pomodoro.js";
import { alarmSchedule, workdayEndForState } from "./alarms.js";
import {
  addSets,
  applyRemoteSnapshot,
  extendWorkday,
  loadState,
  markCompletion,
  markWorkdayWarning,
  syncPomodoro
} from "./state.js";
import {
  PENDING_KEY,
  enqueuePending,
  normalizePending,
  pendingForAccount,
  prunePending,
  removePending
} from "./pending-actions.js";

const AUTH_KEY = "terrarium.auth";
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const FETCH_CONFIG = "TERRARIUM_FETCH_CONFIG";
const COMMAND = "TERRARIUM_COMMAND";
const SYNC = "TERRARIUM_SYNC";
const REFRESH = "TERRARIUM_REFRESH";
const OPEN = "TERRARIUM_OPEN";
const SNAPSHOT = "TERRARIUM_SNAPSHOT";
const STATE_KEY = "terrarium";
const ALARM_WARNING = "terrarium:workday-warning";
const ALARM_PHASE = "terrarium:phase-end";
const ALARM_WORKDAY = "terrarium:workday-end";
const NOTIFICATION_WARNING = "terrarium-workday-warning";
const NOTIFICATION_COMPLETE = "terrarium-cycle-complete";
const WORKDAY_ENDED_KEY = "terrarium.workday-ended";
const WORKDAY_ENDED = "TERRARIUM_WORKDAY_ENDED";

let supabase = null;
let channel = null;
let realtimeExpiresAt = 0;
let refreshTimer = null;
let reconnectTimer = null;
let snapshotTimer = null;
let reconnectAttempt = 0;
let syncRetryTimer = null;
let syncRetryAttempt = 0;
let syncGeneration = 0;
let lastSnapshot = null;
let flushing = null;
let syncInFlight = null;
let syncQueued = false;
let refreshInFlight = null;
// shortcut: own-write echo suppression window; use revision filtering if multi-tab edits matter
let lastLocalWriteAt = 0;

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

async function updateActionPopup(auth) {
  const current = auth === undefined ? await loadAuth() : auth;

  await chrome.action.setPopup({ popup: current ? "" : "popup.html" });
}

async function openTerrarium() {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  if (typeof tab?.id !== "number") return;

  try {
    await chrome.tabs.sendMessage(tab.id, { type: "OPEN_TERRARIUM" });
  } catch {
    // Restricted pages do not host the content script.
  }
}

async function broadcast(message) {
  const tabs = await chrome.tabs.query({});

  await Promise.allSettled(
    tabs
      .filter((tab) => typeof tab.id === "number")
      .map((tab) => chrome.tabs.sendMessage(tab.id, message))
  );
}

async function checkWorkdayEnded(snapshot) {
  const workdayEndsAt = snapshot?.runtime?.workdayEndsAt;
  const serverTime = snapshot?.serverTime;

  if (!workdayEndsAt || !serverTime) return;

  const endTime = Date.parse(workdayEndsAt);
  const currentTime = Date.parse(serverTime);

  if (
    !Number.isFinite(endTime) ||
    !Number.isFinite(currentTime) ||
    currentTime < endTime
  ) {
    return;
  }

  const workdayKey = `${snapshot.config?.timezone ?? "unknown"}:${workdayEndsAt}`;

  const stored = await chrome.storage.local.get(WORKDAY_ENDED_KEY);

  if (stored[WORKDAY_ENDED_KEY] === workdayKey) return;

  await chrome.storage.local.set({
    [WORKDAY_ENDED_KEY]: workdayKey
  });

  await broadcast({
    type: WORKDAY_ENDED,
    workdayEndsAt
  });
}

async function publishSnapshot(snapshot, auth = true) {
  const incomingRevision = snapshot?.runtime?.revision;
  const currentRevision = lastSnapshot?.runtime?.revision;

  if (
    Number.isInteger(incomingRevision) &&
    Number.isInteger(currentRevision) &&
    incomingRevision < currentRevision
  ) {
    return;
  }

  lastSnapshot = snapshot;

  if (snapshot) {
    await applyRemoteSnapshot(snapshot);
    await checkWorkdayEnded(snapshot);
  }

  await broadcast({ type: SNAPSHOT, snapshot, auth });
}

async function fetchSnapshot(auth) {
  try {
    const response = await fetchWithTimeout(`${API_BASE}/api/pomodoro/snapshot`, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    const data = await response.json().catch(() => null);

    if (response.status === 401) {
      await chrome.storage.local.remove(AUTH_KEY);

      return {
        auth: false,
        snapshot: null,
        error: normalizeApiError({
          status: 401,
          message: data?.error || "Authentication required."
        })
      };
    }

    if (!response.ok) {
      const error = new Error(
        data?.error || `Request failed with status ${response.status}.`
      );

      error.status = response.status;

      return { auth: true, snapshot: null, error: normalizeApiError(error) };
    }

    return { auth: true, snapshot: data };
  } catch {
    return {
      auth: true,
      snapshot: null,
      error: normalizeApiError({ offline: true })
    };
  }
}

async function fetchRealtimeToken(auth) {
  try {
    const response = await fetchWithTimeout(`${API_BASE}/api/realtime/token`, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    const data = await response.json().catch(() => null);

    if (response.status === 401) {
      await chrome.storage.local.remove(AUTH_KEY);

      return {
        token: null,
        error: normalizeApiError({
          status: 401,
          message: data?.error || "Authentication required."
        })
      };
    }

    if (!response.ok || typeof data?.token !== "string") {
      const error = new Error(
        data?.error || `Request failed with status ${response.status}.`
      );

      error.status = response.status;

      return { token: null, error: normalizeApiError(error) };
    }

    realtimeExpiresAt = Date.parse(data.expiresAt) || 0;
    return { token: data.token, error: null };
  } catch {
    return { token: null, error: normalizeApiError({ offline: true }) };
  }
}

async function loadPending() {
  const stored = await chrome.storage.local.get(PENDING_KEY);

  return prunePending(stored[PENDING_KEY]);
}

async function savePending(queue) {
  await chrome.storage.local.set({
    [PENDING_KEY]: normalizePending(queue)
  });
}

async function sendCommandRequest(auth, command) {
  let response;

  try {
    response = await fetchWithTimeout(`${API_BASE}/api/pomodoro/commands`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${auth.token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        actionId: command.actionId,
        expectedRevision: command.expectedRevision,
        type: command.type,
        payload: command.payload ?? {}
      })
    });
  } catch {
    const error = normalizeApiError({ offline: true });

    return {
      ok: false,
      offline: true,
      error: error.message,
      code: error.code
    };
  }

  const data = await response.json().catch(() => null);

  if (response.ok) {
    return { ok: true, snapshot: data };
  }

  if (response.status === 401) {
    await chrome.storage.local.remove(AUTH_KEY);

    const error = normalizeApiError({
      status: 401,
      message: data?.error || "Authentication required."
    });

    return { ok: false, auth: false, error: error.message, code: error.code };
  }

  if (response.status === 409) {
    const error = normalizeApiError({
      status: 409,
      message: data?.error || "Revision conflict."
    });

    return {
      ok: false,
      conflict: true,
      error: error.message,
      code: error.code,
      snapshot: data?.snapshot
    };
  }

  const failure = new Error(
    data?.error || `Command failed: ${response.status}`
  );

  failure.status = response.status;
  const error = normalizeApiError(failure);

  return {
    ok: false,
    error: error.message,
    code: error.code,
    retryable: error.retryable
  };
}

async function enqueueCommand(auth, command, actionId, expectedRevision) {
  const queue = await loadPending();
  const entry = {
    actionId,
    accountId: auth.user?.id ?? "",
    type: command.type,
    payload: command.payload ?? {},
    createdAt: Date.now(),
    expectedRevision: expectedRevision ?? lastSnapshot?.runtime.revision ?? null
  };

  await savePending(enqueuePending(queue, entry));

  return entry;
}

async function flushPending(auth, generation) {
  if (flushing) {
    if (flushing.generation === generation) return flushing.promise;

    await flushing.promise.catch(() => {});
  }

  const accountId = auth.user?.id ?? "";

  const promise = (async () => {
    let queue = await loadPending();
    let entries = pendingForAccount(queue, accountId);

    if (entries.length === 0) return;

    // Always reconcile against a fresh server snapshot before replaying.
    const { snapshot } = await fetchSnapshot(auth);

    if (!snapshot || generation !== syncGeneration) return;

    lastSnapshot = snapshot;
    await publishSnapshot(snapshot, true);

    const base = entries[0].expectedRevision ?? snapshot.runtime.revision;

    async function discard(remaining, detail) {
      for (const entry of remaining) {
        queue = removePending(queue, entry.actionId);
      }

      await savePending(queue);
      await broadcast({
        type: "TERRARIUM_NOTICE",
        title: "Queued action discarded",
        detail
      });
    }

    // The server moved on while offline: never force an old intent onto it.
    if (snapshot.runtime.revision !== base) {
      await discard(
        entries,
        "The session changed elsewhere, so your offline action was not applied."
      );
      return;
    }

    let expected = base;

    while (entries.length > 0 && generation === syncGeneration) {
      const entry = entries[0];
      const result = await sendCommandRequest(auth, {
        ...entry,
        expectedRevision: expected
      });

      if (result.offline || result.retryable || result.auth === false) break;

      if (result.ok) {
        queue = removePending(queue, entry.actionId);
        await savePending(queue);
        entries = pendingForAccount(queue, accountId);

        if (result.snapshot) {
          lastSnapshot = result.snapshot;
          await publishSnapshot(result.snapshot, true);

          if (result.snapshot.runtime.revision !== expected + 1) {
            await discard(
              entries,
              "The session changed elsewhere, so the remaining actions were not applied."
            );
            return;
          }

          expected = result.snapshot.runtime.revision;
        } else {
          expected += 1;
        }

        continue;
      }

      if (result.conflict) {
        if (result.snapshot) {
          lastSnapshot = result.snapshot;
          await publishSnapshot(result.snapshot, true);
        }

        await discard(
          entries,
          "The session changed elsewhere, so your offline action was not applied."
        );
        return;
      }

      // Non-retryable failure (400/422): drop the entry, keep the chain.
      queue = removePending(queue, entry.actionId);
      await savePending(queue);
      entries = pendingForAccount(queue, accountId);
    }
  })();

  flushing = { generation, promise };

  try {
    return await promise;
  } finally {
    if (flushing?.promise === promise) flushing = null;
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

    const { token, error } = await fetchRealtimeToken(auth);

    if (generation !== syncGeneration) return;

    if (!token) {
      if (error?.code !== ERROR_CODE.AUTH) {
        scheduleReconnect(auth, generation);
      }

      return;
    }

    await supabase?.realtime.setAuth(token);
    scheduleRefresh(auth, generation);
  }, delay);
}

function scheduleSnapshot(auth, generation) {
  clearTimeout(snapshotTimer);

  snapshotTimer = setTimeout(async () => {
    if (generation !== syncGeneration) return;

    const { snapshot, auth: stillAuth, error } = await fetchSnapshot(auth);

    if (generation !== syncGeneration) return;

    if (!stillAuth) {
      await broadcast({ type: SNAPSHOT, snapshot: null, auth: false });
      return;
    }

    if (snapshot) {
      syncRetryAttempt = 0;
      await publishSnapshot(snapshot, true);
      await flushPending(auth, generation);
    } else if (error?.retryable) {
      await broadcast({
        type: SNAPSHOT,
        snapshot: null,
        auth: true,
        error
      });
      scheduleSyncRetry(generation);
    }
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

function scheduleSyncRetry(generation) {
  clearTimeout(syncRetryTimer);

  const delay = Math.min(60_000, 5000 * 2 ** syncRetryAttempt);
  syncRetryAttempt += 1;

  syncRetryTimer = setTimeout(() => {
    if (generation !== syncGeneration) return;
    startSync({ force: true });
  }, delay);
}

async function connectRealtime(auth, generation) {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.warn("Terrarium: Supabase Realtime is not configured.");
    return;
  }

  if (generation !== syncGeneration) return;

  const { token, error } = await fetchRealtimeToken(auth);

  if (generation !== syncGeneration) return;

  if (!token) {
    if (error?.code !== ERROR_CODE.AUTH) {
      scheduleReconnect(auth, generation);
    }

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

  await supabase.realtime.setAuth(token);
  channel = supabase.channel(`terrarium:${auth.user?.id ?? "user"}`);

  const handleChange = () => {
    if (Date.now() - lastLocalWriteAt < 2000) return;
    scheduleSnapshot(auth, generation);
  };

  channel.on(
    "postgres_changes",
    { event: "*", schema: "public", table: "TerrariumConfig" },
    handleChange
  );
  channel.on(
    "postgres_changes",
    { event: "*", schema: "public", table: "TerrariumRuntime" },
    handleChange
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

function startSync({ force = false } = {}) {
  if (syncInFlight) {
    if (force) syncQueued = true;
    return syncInFlight.catch(() => {});
  }

  syncInFlight = (async () => {
    do {
      syncQueued = false;
      await runStartSync();
    } while (syncQueued);
  })().finally(() => {
    syncInFlight = null;
  });

  return syncInFlight;
}

async function refreshSnapshot(auth) {
  if (refreshInFlight) return refreshInFlight;

  const generation = syncGeneration;

  refreshInFlight = (async () => {
    const { auth: stillAuth, snapshot, error } = await fetchSnapshot(auth);

    if (generation !== syncGeneration) return { ok: false };

    if (!stillAuth) {
      await broadcast({ type: SNAPSHOT, snapshot: null, auth: false });
      return { ok: false, auth: false };
    }

    if (!snapshot) {
      if (error?.retryable) scheduleSyncRetry(generation);
      return { ok: false, auth: true, error: error ?? null };
    }

    await publishSnapshot(snapshot, true);
    await flushPending(auth, generation);
    return { ok: true, snapshot };
  })();

  try {
    return await refreshInFlight;
  } finally {
    refreshInFlight = null;
  }
}

async function runStartSync() {
  const generation = ++syncGeneration;

  clearTimeout(syncRetryTimer);
  await stopRealtime();

  const auth = await loadAuth();

  if (generation !== syncGeneration) return;

  await updateActionPopup(auth);
  lastSnapshot = null;

  if (!auth) {
    await broadcast({ type: SNAPSHOT, snapshot: null, auth: false });
    return;
  }

  const { auth: stillAuth, snapshot, error } = await fetchSnapshot(auth);

  if (generation !== syncGeneration) return;

  if (!stillAuth) {
    await broadcast({ type: SNAPSHOT, snapshot: null, auth: false });
    return;
  }

  if (!snapshot) {
    await broadcast({
      type: SNAPSHOT,
      snapshot: null,
      auth: true,
      error: error ?? null
    });

    if (error?.retryable) scheduleSyncRetry(generation);

    return;
  }

  syncRetryAttempt = 0;
  await publishSnapshot(snapshot, true);
  connectRealtime(auth, generation).catch(() => {
    scheduleReconnect(auth, generation);
  });
  await flushPending(auth, generation);
}

async function fetchConfig() {
  const auth = await loadAuth();

  if (!auth) return { auth: false, config: null };

  const { auth: stillAuth, snapshot, error } = await fetchSnapshot(auth);

  return {
    auth: stillAuth,
    config: snapshot?.config ?? null,
    error: error ?? null
  };
}

async function handleCommand(command) {
  if (syncInFlight) await syncInFlight.catch(() => {});
  if (refreshInFlight) await refreshInFlight.catch(() => {});

  const auth = await loadAuth();

  if (!auth) {
    return { ok: false, auth: false, error: "Authentication required." };
  }

  if (!command || typeof command.type !== "string") {
    return { ok: false, error: "Invalid command." };
  }

  if (!lastSnapshot) {
    await refreshSnapshot(auth);

    if (!lastSnapshot) {
      return { ok: false, error: "Unable to load terrarium." };
    }
  }

  const actionId = crypto.randomUUID();
  const expectedRevision = lastSnapshot.runtime.revision;
  lastLocalWriteAt = Date.now();
  const result = await sendCommandRequest(auth, {
    actionId,
    expectedRevision,
    type: command.type,
    payload: command.payload ?? {}
  });

  if (result.offline || result.retryable) {
    const entry = await enqueueCommand(
      auth,
      command,
      actionId,
      expectedRevision
    );

    return { ...result, queued: true, actionId: entry.actionId };
  }

  if (result.ok && result.snapshot) {
    lastSnapshot = result.snapshot;
    await publishSnapshot(result.snapshot, true);
  }

  if (result.conflict && result.snapshot) {
    lastSnapshot = result.snapshot;
    await publishSnapshot(result.snapshot, true);
  }

  return result;
}

async function workdayOpen() {
  const state = await loadState();
  const now = Date.now();
  const endAt = workdayEndForState(state, now);

  return { state, now, endAt, open: endAt !== null && now < endAt };
}

async function clearStaleNotifications(state, now) {
  let active = {};

  try {
    active = await chrome.notifications.getAll();
  } catch {
    return;
  }

  const endAt = workdayEndForState(state, now);
  const today = localDateKey(now, state.config.timezone);

  if (
    active[NOTIFICATION_WARNING] &&
    (endAt === null ||
      now >= endAt ||
      state.notices.workdayWarningDate !== today)
  ) {
    await chrome.notifications.clear(NOTIFICATION_WARNING);
  }

  if (
    active[NOTIFICATION_COMPLETE] &&
    (state.work.state !== WORK_STATE.WORKING ||
      !isCycleDone(state.pomodoro))
  ) {
    await chrome.notifications.clear(NOTIFICATION_COMPLETE);
  }
}

async function scheduleAlarms() {
  const now = Date.now();
  const state = await loadState();
  const { endAt, warningAt, phaseAt } = alarmSchedule(state, now);

  await clearStaleNotifications(state, now);
  await chrome.alarms.clear(ALARM_WARNING);
  await chrome.alarms.clear(ALARM_PHASE);
  await chrome.alarms.clear(ALARM_WORKDAY);

  if (endAt !== null && endAt > now) {
    if (warningAt !== null) {
      chrome.alarms.create(ALARM_WARNING, { when: warningAt });
    }

    chrome.alarms.create(ALARM_WORKDAY, { when: endAt });
  }

  if (phaseAt !== null) {
    chrome.alarms.create(ALARM_PHASE, { when: phaseAt });
  }
}

async function showWorkdayWarning() {
  const { state, now, open } = await workdayOpen();

  if (!open) return;
  if (state.notices.workdayWarningDate === localDateKey(now, state.config.timezone)) {
    return;
  }

  try {
    await chrome.notifications.create(NOTIFICATION_WARNING, {
      type: "basic",
      iconUrl: "icon-128.png",
      title: "Terrarium",
      message: "15 minutes left in the workday.",
      buttons: [{ title: "+30 min" }, { title: "Keep schedule" }],
      priority: 2
    });
  } catch {
    return;
  }

  await markWorkdayWarning(localDateKey(now, state.config.timezone));
  await scheduleAlarms();
}

async function showCompletionNotification() {
  try {
    await chrome.notifications.create(NOTIFICATION_COMPLETE, {
      type: "basic",
      iconUrl: "icon-128.png",
      title: "Terrarium",
      message: "All sets complete. Add sets or end the session.",
      buttons: [{ title: "+1 set" }, { title: "+3 sets" }],
      priority: 2,
      requireInteraction: true
    });

    return true;
  } catch {
    return false;
  }
}

async function handlePhaseAlarm() {
  await syncPomodoro();

  const state = await loadState();
  const now = Date.now();
  const endAt = workdayEndForState(state, now);

  if (
    state.work.state === WORK_STATE.WORKING &&
    isCycleDone(state.pomodoro) &&
    endAt !== null &&
    now < endAt
  ) {
    const key = completionKey(state.work.sessionId, state.pomodoro.totalSets);

    if (state.notices.completionKey !== key) {
      const shown = await showCompletionNotification();

      if (shown) {
        await markCompletion(state.work.sessionId, state.pomodoro.totalSets);
      }
    }
  }

  await scheduleAlarms();
}

async function handleWorkdayAlarm() {
  const auth = await loadAuth();

  if (auth) {
    try {
      const result = await fetchSnapshot(auth);

      if (result?.snapshot) {
        await publishSnapshot(result.snapshot, true);
      }
    } catch (error) {
      console.warn("Terrarium: unable to refresh workday snapshot", error);
    }
  }

  await syncPomodoro();
  await scheduleAlarms();
}

async function applyNotificationCommand(type, payload) {
  const auth = await loadAuth();

  if (auth) {
    const result = await handleCommand({ type, payload });

    if (!result.offline) {
      await scheduleAlarms();
      return;
    }
  }

  if (type === "extendWorkday") {
    await extendWorkday(Date.now(), payload.minutes);
  } else if (type === "addSets") {
    await addSets(payload.sets);
  }

  await scheduleAlarms();
}

async function handleNotificationButton(notificationId, buttonIndex) {
  const { open } = await workdayOpen();

  if (!open) {
    await chrome.notifications.clear(notificationId);
    return;
  }

  if (notificationId === NOTIFICATION_WARNING) {
    if (buttonIndex === 0) {
      await applyNotificationCommand("extendWorkday", { minutes: 30 });
    }

    await chrome.notifications.clear(notificationId);
    return;
  }

  if (notificationId === NOTIFICATION_COMPLETE) {
    if (buttonIndex === 0) {
      await applyNotificationCommand("addSets", { sets: 1 });
    } else if (buttonIndex === 1) {
      await applyNotificationCommand("addSets", { sets: 3 });
    }

    await chrome.notifications.clear(notificationId);
  }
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

  if (message?.type === OPEN) {
    openTerrarium()
      .then(() => sendResponse({ ok: true }))
      .catch(() => sendResponse({ ok: false }));

    return true;
  }

  if (message?.type === SYNC) {
    startSync()
      .then(() => sendResponse({ ok: true }))
      .catch(() => sendResponse({ ok: false }));

    return true;
  }

  if (message?.type === REFRESH) {
    loadAuth()
      .then((auth) =>
        auth ? refreshSnapshot(auth) : { ok: false, auth: false }
      )
      .then(sendResponse)
      .catch(() => sendResponse({ ok: false }));

    return true;
  }
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;

  if (changes[AUTH_KEY]) startSync({ force: true });

  if (changes[STATE_KEY]) {
    scheduleAlarms().catch((error) => {
      console.warn("Terrarium: alarm scheduling failed.", error);
    });
  }
});

chrome.alarms.onAlarm.addListener((alarm) => {
  let task = null;

  if (alarm.name === ALARM_WARNING) task = showWorkdayWarning;
  else if (alarm.name === ALARM_PHASE) task = handlePhaseAlarm;
  else if (alarm.name === ALARM_WORKDAY) task = handleWorkdayAlarm;

  task?.().catch((error) => {
    console.warn("Terrarium: alarm handling failed.", error);
  });
});

chrome.notifications.onButtonClicked.addListener((notificationId, buttonIndex) => {
  handleNotificationButton(notificationId, buttonIndex).catch((error) => {
    console.warn("Terrarium: notification action failed.", error);
  });
});

chrome.notifications.onClicked.addListener((notificationId) => {
  chrome.notifications.clear(notificationId);
});

startSync().catch((error) => {
  console.warn("Terrarium: sync start failed.", error);
});

syncPomodoro()
  .then(() => scheduleAlarms())
  .catch((error) => {
    console.warn("Terrarium: alarm initialization failed.", error);
  });
