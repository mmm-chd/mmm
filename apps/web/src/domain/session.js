/**
 * Session id to store with a completion.
 * Uses the extension's session when there is one, otherwise a per-day fallback.
 * @param {string | null | undefined} workSessionId
 * @param {string | null | undefined} day  logical day "YYYY-MM-DD"
 */
export function resolveSessionId(workSessionId, day) {
  if (typeof workSessionId === "string" && workSessionId.length > 0) return workSessionId;
  return `web-${day ?? "unknown"}`;
}