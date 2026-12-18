import { createClient } from "@supabase/supabase-js";
import { pomodoroService } from "@/services/pomodoroService";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const SUPABASE_KEY = (
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  ""
).trim();

let sharedRealtimeClient = null;
let sharedRealtimeUsers = 0;

function retainRealtimeClient() {
  sharedRealtimeUsers += 1;
}

function releaseRealtimeClient() {
  sharedRealtimeUsers = Math.max(0, sharedRealtimeUsers - 1);

  if (sharedRealtimeUsers === 0 && sharedRealtimeClient) {
    try {
      sharedRealtimeClient.realtime.disconnect();
    } catch {
      // ignore cleanup failures
    }
  }
}

function getRealtimeClient() {
  if (!sharedRealtimeClient) {
    sharedRealtimeClient = createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }

  return sharedRealtimeClient;
}

export function isPomodoroRealtimeConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

// Realtime hanya pemicu refresh; snapshot API tetap sumber data final.
export function subscribePomodoroRealtime({
  token,
  userId,
  onEvent,
  onError,
}) {
  if (!token || !isPomodoroRealtimeConfigured()) return () => {};

  retainRealtimeClient();

  let cancelled = false;
  let connecting = false;
  let reconnectStopped = false;
  let subscribedOnce = false;
  let client = null;
  let channel = null;
  let refreshTimer = null;
  let reconnectTimer = null;
  let snapshotTimer = null;
  let expiresAt = 0;
  let reconnectAttempt = 0;

  async function fetchRealtimeJwt() {
    const result = await pomodoroService.getRealtimeToken({ token });

    if (typeof result?.token !== "string") {
      throw new Error("Realtime token tidak valid.");
    }

    const parsed = Date.parse(result.expiresAt);
    expiresAt = Number.isFinite(parsed)
      ? parsed
      : Date.now() + 4 * 60 * 1000;

    return result.token;
  }

  function scheduleReconnect() {
    if (cancelled || reconnectStopped) return;

    if (reconnectAttempt >= 3) {
      reconnectStopped = true;
      onError?.("Realtime unavailable; using timer polling.");
      return;
    }

    clearTimeout(reconnectTimer);

    const delay = Math.min(30_000, 1000 * 2 ** reconnectAttempt);
    reconnectAttempt += 1;

    reconnectTimer = setTimeout(() => {
      reconnectTimer = null;
      connect();
    }, delay);
  }

  function scheduleSnapshot() {
    if (cancelled) return;

    clearTimeout(snapshotTimer);
    snapshotTimer = setTimeout(() => {
      snapshotTimer = null;
      if (!cancelled) Promise.resolve(onEvent()).catch(() => {});
    }, 250);
  }

  function scheduleTokenRefresh() {
    clearTimeout(refreshTimer);

    if (cancelled || expiresAt <= 0) return;

    const delay = Math.max(30_000, expiresAt - Date.now() - 60_000);

    refreshTimer = setTimeout(async () => {
      if (cancelled) return;

      try {
        const jwt = await fetchRealtimeJwt();

        if (cancelled || !client) return;

        await client.realtime.setAuth(jwt);
        if (cancelled) return;
        scheduleTokenRefresh();
      } catch (error) {
        if (cancelled || error?.status === 401) return;
        scheduleReconnect();
      }
    }, delay);
  }

  async function connect() {
    if (cancelled || connecting) return;

    connecting = true;

    try {
      const jwt = await fetchRealtimeJwt();

      if (cancelled) return;

      if (!client) client = getRealtimeClient();

      if (channel) {
        const previous = channel;
        channel = null;

        try {
          await client.removeChannel(previous);
        } catch {
          // Channel lama mungkin sudah tertutup.
        }

        if (cancelled) return;
      }

      await client.realtime.setAuth(jwt);

      if (cancelled) return;

      const current = client.channel(`terrarium:${userId ?? "user"}`);
      channel = current;

      const handleChange = () => {
        if (!cancelled && channel === current) scheduleSnapshot();
      };

      current.on(
        "postgres_changes",
        { event: "*", schema: "public", table: "TerrariumConfig" },
        handleChange,
      );
      current.on(
        "postgres_changes",
        { event: "*", schema: "public", table: "TerrariumRuntime" },
        handleChange,
      );

      current.subscribe((status) => {
        if (cancelled || channel !== current) return;

        if (status === "SUBSCRIBED") {
          reconnectAttempt = 0;
          reconnectStopped = false;
          scheduleTokenRefresh();

          // The initial snapshot is fetched by usePomodoro on mount; only
          // refresh on reconnects where events may have been missed.
          if (subscribedOnce) scheduleSnapshot();
          subscribedOnce = true;
          return;
        }

        if (
          status === "CHANNEL_ERROR" ||
          status === "TIMED_OUT" ||
          status === "CLOSED"
        ) {
          scheduleReconnect();
        }
      });
    } catch (error) {
      if (!cancelled && error?.status !== 401) scheduleReconnect();
    } finally {
      connecting = false;
    }
  }

  connect();

  return () => {
    cancelled = true;
    clearTimeout(refreshTimer);
    clearTimeout(reconnectTimer);
    clearTimeout(snapshotTimer);

    const currentChannel = channel;

    client = null;
    channel = null;

    if (currentChannel && sharedRealtimeClient) {
      Promise.resolve(
        sharedRealtimeClient.removeChannel(currentChannel),
      ).catch(() => {});
    }

    releaseRealtimeClient();
  };
}
