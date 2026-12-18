const FETCH_CONFIG = "TERRARIUM_FETCH_CONFIG";
const COMMAND = "TERRARIUM_COMMAND";
const SYNC = "TERRARIUM_SYNC";
const REFRESH = "TERRARIUM_REFRESH";

export async function fetchRemoteConfig() {
  try {
    const result = await chrome.runtime.sendMessage({ type: FETCH_CONFIG });

    if (!result || typeof result !== "object") {
      return { auth: true, config: null };
    }

    return {
      auth: Boolean(result.auth),
      config: result.config ?? null,
      status: result.status,
      error: result.error ?? null
    };
  } catch {
    return {
      auth: true,
      config: null,
      error: { code: "offline", message: "Cannot reach the server." }
    };
  }
}

export async function sendTerrariumCommand(type, payload = {}) {
  try {
    const result = await chrome.runtime.sendMessage({
      type: COMMAND,
      command: { type, payload }
    });

    return result && typeof result === "object" ? result : { ok: false };
  } catch {
    return { ok: false, offline: true };
  }
}

export async function requestTerrariumSync() {
  try {
    return await chrome.runtime.sendMessage({ type: SYNC });
  } catch {
    return { ok: false };
  }
}

export async function requestTerrariumRefresh() {
  try {
    return await chrome.runtime.sendMessage({ type: REFRESH });
  } catch {
    return { ok: false };
  }
}
