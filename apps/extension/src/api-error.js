export const ERROR_CODE = Object.freeze({
  OFFLINE: "offline",
  AUTH: "auth",
  CONFLICT: "conflict",
  INVALID: "invalid",
  RATE_LIMIT: "rate-limit",
  SERVER: "server",
  UNKNOWN: "unknown"
});

function result(code, status, message, retryable) {
  return { code, status, message, retryable };
}

export function normalizeApiError(error) {
  if (!error || typeof error !== "object") {
    return result(ERROR_CODE.UNKNOWN, null, "Unknown error.", false);
  }

  if (error.offline) {
    return result(
      ERROR_CODE.OFFLINE,
      null,
      error.message || "Cannot reach the server.",
      true
    );
  }

  const status = Number.isInteger(error.status) ? error.status : null;
  const message = error.message || "Request failed.";

  if (status === 401) return result(ERROR_CODE.AUTH, status, message, false);
  if (status === 409) return result(ERROR_CODE.CONFLICT, status, message, false);
  if (status === 400 || status === 422) {
    return result(ERROR_CODE.INVALID, status, message, false);
  }
  if (status === 429) {
    return result(ERROR_CODE.RATE_LIMIT, status, message, true);
  }
  if (status !== null && status >= 500) {
    return result(ERROR_CODE.SERVER, status, message, true);
  }

  return result(ERROR_CODE.UNKNOWN, status, message, false);
}

export function errorFromResponse(status, data) {
  const error = new Error(
    data?.error || `Request failed with status ${status}.`
  );

  error.status = status;
  return normalizeApiError(error);
}
