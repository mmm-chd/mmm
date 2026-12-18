const env = import.meta.env || {};

export const API_BASE = (
  env.VITE_API_BASE || "https://api-hesper.vercel.app"
).replace(/\/+$/, "");

export const REQUEST_TIMEOUT_MS = 10_000;

export async function fetchWithTimeout(
  url,
  options = {},
  timeoutMs = REQUEST_TIMEOUT_MS
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}
