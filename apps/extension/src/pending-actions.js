export const PENDING_KEY = "terrarium.pending";
export const PENDING_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;

function normalizeEntry(entry) {
  if (!entry || typeof entry !== "object") return null;
  if (typeof entry.actionId !== "string" || entry.actionId === "") return null;
  if (typeof entry.accountId !== "string" || entry.accountId === "") return null;
  if (typeof entry.type !== "string" || entry.type === "") return null;

  return {
    actionId: entry.actionId,
    accountId: entry.accountId,
    type: entry.type,
    payload:
      entry.payload && typeof entry.payload === "object" ? entry.payload : {},
    createdAt: Number.isFinite(Number(entry.createdAt))
      ? Number(entry.createdAt)
      : Date.now(),
    expectedRevision: Number.isInteger(entry.expectedRevision)
      ? entry.expectedRevision
      : null
  };
}

export function normalizePending(value) {
  if (!Array.isArray(value)) return [];

  return value.map(normalizeEntry).filter(Boolean);
}

export function enqueuePending(queue, entry) {
  const normalized = normalizePending(queue);
  const next = normalizeEntry(entry);

  if (!next || normalized.some((item) => item.actionId === next.actionId)) {
    return normalized;
  }

  return [...normalized, next];
}

export function pendingForAccount(queue, accountId) {
  return normalizePending(queue).filter((entry) => entry.accountId === accountId);
}

export function removePending(queue, actionId) {
  return normalizePending(queue).filter((entry) => entry.actionId !== actionId);
}

export function prunePending(queue, now = Date.now()) {
  return normalizePending(queue).filter(
    (entry) => now - entry.createdAt < PENDING_RETENTION_MS
  );
}
