const FETCH_CONFIG = "TERRARIUM_FETCH_CONFIG";

export async function fetchRemoteConfig() {
  try {
    const result = await chrome.runtime.sendMessage({ type: FETCH_CONFIG });

    if (!result || typeof result !== "object") {
      return { auth: true, config: null };
    }

    return {
      auth: Boolean(result.auth),
      config: result.config ?? null,
      status: result.status
    };
  } catch {
    return { auth: true, config: null };
  }
}
