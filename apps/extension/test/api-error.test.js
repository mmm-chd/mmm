import test from "node:test";
import assert from "node:assert/strict";
import {
  ERROR_CODE,
  errorFromResponse,
  normalizeApiError
} from "../src/api-error.js";

function withStatus(status, message = "failed") {
  const error = new Error(message);

  error.status = status;
  return error;
}

test("normalizeApiError classifies transport and HTTP failures", () => {
  assert.equal(
    normalizeApiError({ offline: true, message: "No network" }).code,
    ERROR_CODE.OFFLINE
  );
  assert.equal(normalizeApiError(withStatus(401)).code, ERROR_CODE.AUTH);
  assert.equal(normalizeApiError(withStatus(409)).code, ERROR_CODE.CONFLICT);
  assert.equal(normalizeApiError(withStatus(400)).code, ERROR_CODE.INVALID);
  assert.equal(normalizeApiError(withStatus(422)).code, ERROR_CODE.INVALID);
  assert.equal(
    normalizeApiError(withStatus(429)).code,
    ERROR_CODE.RATE_LIMIT
  );
  assert.equal(normalizeApiError(withStatus(500)).code, ERROR_CODE.SERVER);
  assert.equal(normalizeApiError(withStatus(418)).code, ERROR_CODE.UNKNOWN);
});

test("normalizeApiError marks only transient failures as retryable", () => {
  assert.equal(normalizeApiError({ offline: true }).retryable, true);
  assert.equal(normalizeApiError(withStatus(429)).retryable, true);
  assert.equal(normalizeApiError(withStatus(503)).retryable, true);
  assert.equal(normalizeApiError(withStatus(401)).retryable, false);
  assert.equal(normalizeApiError(withStatus(409)).retryable, false);
  assert.equal(normalizeApiError(withStatus(400)).retryable, false);
});

test("errorFromResponse keeps the API message and status", () => {
  const error = errorFromResponse(500, { error: "Unable to load terrarium." });

  assert.equal(error.code, ERROR_CODE.SERVER);
  assert.equal(error.status, 500);
  assert.equal(error.message, "Unable to load terrarium.");
  assert.equal(error.retryable, true);
});
