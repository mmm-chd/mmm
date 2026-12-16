import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

const API_BASE = (
  process.env.API_BASE ||
  process.env.VITE_API_BASE ||
  "https://api-hesper.vercel.app"
).replace(/\/+$/, "");
const SUPABASE_URL =
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY =
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const TOKEN_A = process.env.SESSION_TOKEN_A;
const TOKEN_B = process.env.SESSION_TOKEN_B;

if (!SUPABASE_URL || !SUPABASE_KEY || !TOKEN_A || !TOKEN_B) {
  console.error(
    "Set SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SESSION_TOKEN_A, and SESSION_TOKEN_B."
  );
  process.exit(1);
}

const results = [];

function check(name, ok, detail = "") {
  results.push({ name, ok: Boolean(ok) });
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? `: ${detail}` : ""}`);
}

async function api(path, token, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.error || `HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return data;
}

async function tokenFor(token) {
  const response = await fetch(`${API_BASE}/api/realtime/token`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || `Token request failed: ${response.status}`);
  }

  return {
    ...data,
    cacheControl: response.headers.get("cache-control")
  };
}

function decodeJwt(token) {
  const payload = token.split(".")[1];
  return JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
}

function clientFor(jwt) {
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: jwt
      ? { headers: { Authorization: `Bearer ${jwt}` } }
      : undefined
  });
}

function subscribe(client, label, events) {
  const channel = client.channel(`verify-${label}-${randomUUID()}`);

  channel.on(
    "postgres_changes",
    { event: "*", schema: "public", table: "TerrariumConfig" },
    (payload) => events.push(payload)
  );
  channel.on(
    "postgres_changes",
    { event: "*", schema: "public", table: "TerrariumRuntime" },
    (payload) => events.push(payload)
  );

  const ready = new Promise((resolve, reject) => {
    const timeout = setTimeout(
      () => reject(new Error(`Subscribe timeout: ${label}`)),
      10_000
    );

    channel.subscribe((status) => {
      if (status === "SUBSCRIBED") {
        clearTimeout(timeout);
        resolve();
      }

      if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        clearTimeout(timeout);
        reject(new Error(`${label}: ${status}`));
      }
    });
  });

  return { channel, ready };
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForEvent(events, timeoutMs) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    if (events.length > 0) return events[0];
    await wait(100);
  }

  return null;
}

async function triggerChange(token, snapshot) {
  if (snapshot.runtime.state === "working") {
    try {
      await api("/api/pomodoro/commands", token, {
        method: "POST",
        body: JSON.stringify({
          actionId: randomUUID(),
          expectedRevision: snapshot.runtime.revision,
          type: "extendWorkday",
          payload: { minutes: 1 }
        })
      });
      return;
    } catch (error) {
      if (error.status !== 409) throw error;
    }
  }

  await api("/api/pomodoro/config", token, {
    method: "PUT",
    body: JSON.stringify({
      expectedRevision: snapshot.config.revision,
      workMinutes: snapshot.config.workMinutes,
      breakMinutes: snapshot.config.breakMinutes,
      workSets: snapshot.config.workSets,
      startTime: snapshot.config.startTime,
      endTime: snapshot.config.endTime,
      timezone: snapshot.config.timezone
    })
  });
}

async function main() {
  const noAuth = await fetch(`${API_BASE}/api/realtime/token`);
  check(
    "token endpoint rejects missing auth",
    noAuth.status === 401,
    `status ${noAuth.status}`
  );

  const sessionA = await api("/api/auth/session", TOKEN_A);
  const sessionB = await api("/api/auth/session", TOKEN_B);
  check(
    "two distinct accounts",
    sessionA.user.id !== sessionB.user.id
  );

  const realtimeA = await tokenFor(TOKEN_A);
  const realtimeB = await tokenFor(TOKEN_B);
  const claimsA = decodeJwt(realtimeA.token);

  check("token subject is the session user", claimsA.sub === sessionA.user.id);
  check("token role", claimsA.role === "authenticated", claimsA.role);
  check("token audience", claimsA.aud === "authenticated", claimsA.aud);
  check(
    "token lifetime",
    claimsA.exp - claimsA.iat === 300,
    `${claimsA.exp - claimsA.iat}s`
  );
  check(
    "token response is no-store",
    /no-store/.test(realtimeA.cacheControl || ""),
    realtimeA.cacheControl || "missing"
  );
  check(
    "expiresAt matches exp",
    new Date(claimsA.exp * 1000).toISOString() === realtimeA.expiresAt
  );

  const clientA = clientFor(realtimeA.token);
  const clientB = clientFor(realtimeB.token);
  const eventsA = [];
  const eventsB = [];

  clientA.realtime.setAuth(realtimeA.token);
  clientB.realtime.setAuth(realtimeB.token);

  const subA = subscribe(clientA, "a", eventsA);
  const subB = subscribe(clientB, "b", eventsB);

  try {
    await Promise.all([subA.ready, subB.ready]);
    check("realtime channels subscribed", true);

    const snapshot = await api("/api/pomodoro/snapshot", TOKEN_A);
    await triggerChange(TOKEN_A, snapshot);

    const eventA = await waitForEvent(eventsA, 5000);
    check(
      "A receives own change",
      eventA !== null,
      eventA ? eventA.table : "timeout"
    );

    await wait(2000);
    check(
      "B receives no A event",
      eventsB.length === 0,
      `${eventsB.length} event(s)`
    );

    const { data: configsA, error: configErrorA } = await clientA
      .from("TerrariumConfig")
      .select("userId");
    check("A can read config", !configErrorA, configErrorA?.message);
    check(
      "A only reads own config",
      (configsA ?? []).every((row) => row.userId === sessionA.user.id)
    );

    const { data: runtimesA, error: runtimeErrorA } = await clientA
      .from("TerrariumRuntime")
      .select("userId");
    check("A can read runtime", !runtimeErrorA, runtimeErrorA?.message);
    check(
      "A only reads own runtime",
      (runtimesA ?? []).every((row) => row.userId === sessionA.user.id)
    );

    const { data: otherConfig } = await clientA
      .from("TerrariumConfig")
      .select("userId")
      .eq("userId", sessionB.user.id);
    check("A cannot select B config", (otherConfig ?? []).length === 0);

    const anon = clientFor(null);
    const { data: anonConfig, error: anonError } = await anon
      .from("TerrariumConfig")
      .select("userId")
      .limit(1);
    check(
      "anon cannot read config",
      Boolean(anonError) || (anonConfig ?? []).length === 0
    );

    const { data: updated, error: updateError } = await clientA
      .from("TerrariumConfig")
      .update({ workMinutes: snapshot.config.workMinutes })
      .eq("userId", sessionA.user.id)
      .select("userId");
    check(
      "A cannot update config",
      Boolean(updateError) || (updated ?? []).length === 0,
      updateError?.message
    );
  } finally {
    await clientA.removeChannel(subA.channel);
    await clientB.removeChannel(subB.channel);
  }
}

main()
  .catch((error) => {
    console.error(`Verification failed: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => {
    const failed = results.filter((result) => !result.ok);

    console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);

    if (failed.length > 0) process.exitCode = 1;
  });
