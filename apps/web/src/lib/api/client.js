const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";

let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;

  return () => {
    if (unauthorizedHandler === handler) unauthorizedHandler = null;
  };
}

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export async function apiRequest(path, options = {}) {
  const {
    method = "GET",
    body,
    token,
    headers = {},
    signal,
    expectedStatuses = [],
    timeoutMs = 20_000,
  } = options;

  const controller = new AbortController();
  let timedOut = false;
  const timeoutId =
    timeoutMs > 0
      ? setTimeout(() => {
          timedOut = true;
          controller.abort();
        }, timeoutMs)
      : null;
  const abortFromCaller = () => controller.abort();

  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener("abort", abortFromCaller, { once: true });
  }

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        Accept: "application/json",
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (error) {
    if (timedOut) throw new ApiError("Request timed out.", 0, null);
    throw error;
  } finally {
    if (timeoutId !== null) clearTimeout(timeoutId);
    signal?.removeEventListener("abort", abortFromCaller);
  }

  const responseText = await response.text();

  let data = null;

  try {
    data = responseText ? JSON.parse(responseText) : null;
  } catch {
    data = responseText;
  }

  if (!response.ok) {
    const quiet =
      response.status === 429 ||
      expectedStatuses.includes(response.status) ||
      (response.status === 401 && Boolean(token));

    if (!quiet) {
      console.error("API request failed.", {
        path,
        method,
        status: response.status,
      });
    }

    if (response.status === 401 && token) unauthorizedHandler?.();

    throw new ApiError(
      data?.error ||
        data?.message ||
        data?.detail ||
        `API request failed: ${response.status}`,
      response.status,
      data,
    );
  }

  return data;
}
