const AUTH_KEY = "terrarium.auth";
const FETCH_CONFIG = "TERRARIUM_FETCH_CONFIG";

// shortcut: local API only; replace with a build-time origin before release
const API_BASE = "http://localhost:3001";

async function fetchConfig() {
  const stored = await chrome.storage.local.get(AUTH_KEY);
  const token = stored[AUTH_KEY]?.token;

  if (typeof token !== "string" || !token) {
    return { auth: false, config: null };
  }

  try {
    const response = await fetch(`${API_BASE}/api/terrarium`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (response.status === 401) {
      await chrome.storage.local.remove(AUTH_KEY);
      return { auth: false, config: null, status: 401 };
    }

    const data = await response.json().catch(() => null);

    return {
      auth: true,
      config: response.ok ? data?.config ?? null : null,
      status: response.status
    };
  } catch {
    return { auth: true, config: null, offline: true };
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
  if (message?.type !== FETCH_CONFIG) return;

  fetchConfig()
    .then(sendResponse)
    .catch(() => sendResponse({ auth: true, config: null }));

  return true;
});
