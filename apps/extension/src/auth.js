export const AUTH_KEY = "terrarium.auth";

// shortcut: local API only; replace with a build-time origin before release
export const API_BASE = "http://localhost:3001";

function normalizeAuth(value) {
  if (!value || typeof value !== "object") return null;

  const token = typeof value.token === "string" ? value.token : "";
  const expiresAt = typeof value.expiresAt === "string" ? value.expiresAt : "";
  const user = value.user;

  if (
    !token ||
    !expiresAt ||
    !user ||
    typeof user !== "object" ||
    typeof user.email !== "string"
  ) {
    return null;
  }

  return {
    token,
    expiresAt,
    user: {
      id: String(user.id ?? ""),
      email: user.email
    }
  };
}

export async function loadAuth() {
  try {
    const stored = await chrome.storage.local.get(AUTH_KEY);
    const auth = normalizeAuth(stored[AUTH_KEY]);

    if (!auth) return null;

    if (Date.parse(auth.expiresAt) <= Date.now()) {
      await chrome.storage.local.remove(AUTH_KEY);
      return null;
    }

    return auth;
  } catch {
    return null;
  }
}

export async function saveAuth(auth) {
  const normalized = normalizeAuth(auth);

  if (!normalized) return null;

  await chrome.storage.local.set({ [AUTH_KEY]: normalized });
  return normalized;
}

export async function clearAuth() {
  try {
    await chrome.storage.local.remove(AUTH_KEY);
  } catch {
    // storage failure must not keep the UI in a signed-in state
  }
}

export function onAuthChange(callback) {
  function handle(changes, area) {
    if (area !== "local" || !changes[AUTH_KEY]) return;

    callback(normalizeAuth(changes[AUTH_KEY].newValue));
  }

  chrome.storage.onChanged.addListener(handle);

  return () => chrome.storage.onChanged.removeListener(handle);
}

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        ...options.headers,
        ...(options.body ? { "Content-Type": "application/json" } : {})
      }
    });
  } catch {
    const error = new Error("Cannot reach the server.");
    error.offline = true;
    throw error;
  }

  const data =
    response.status === 204
      ? null
      : await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(
      data?.error || `Request failed with status ${response.status}.`
    );
    error.status = response.status;
    throw error;
  }

  return data;
}

export function apiRequest(path, options) {
  return request(path, options);
}

export async function login(email, password) {
  const data = await request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
  const auth = await saveAuth(data);

  if (!auth) {
    throw new Error("The server returned an invalid session.");
  }

  return auth;
}

export async function logout(token) {
  let online = true;

  try {
    await request("/api/auth/logout", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` }
    });
  } catch {
    online = false;
  } finally {
    await clearAuth();
  }

  return { online };
}

export async function restoreSession() {
  const saved = await loadAuth();

  if (!saved) {
    return { auth: null, online: true };
  }

  if (!Number.isFinite(Date.parse(saved.expiresAt)) || Date.parse(saved.expiresAt) <= Date.now()) {
    await clearAuth();
    return { auth: null, online: true };
  }

  try {
    const data = await request("/api/auth/session", {
      headers: { Authorization: `Bearer ${saved.token}` }
    });
    const auth = await saveAuth({
      token: saved.token,
      expiresAt: data.expiresAt,
      user: data.user
    });

    return { auth, online: true };
  } catch (error) {
    if (error.status === 401) {
      await clearAuth();
      return { auth: null, online: true };
    }

    return {
      auth: saved,
      online: false,
      error: error.message
    };
  }
}
