import test from "node:test";
import assert from "node:assert/strict";
import {
  assertSessionConfig,
  bearerToken,
  createSessionToken,
  hashSessionToken,
  sessionExpiresAt
} from "../src/modules/auth/session.js";
import { hashPassword, verifyPassword } from "../src/modules/auth/password.js";
import {
  normalizeEmail,
  validateCredentials
} from "../src/modules/auth/validation.js";

process.env.SESSION_SECRET = "test-secret-that-is-long-enough-123456";
process.env.SESSION_TTL_DAYS = "30";

test("assertSessionConfig rejects a missing or short secret", () => {
  const original = process.env.SESSION_SECRET;

  delete process.env.SESSION_SECRET;
  assert.throws(() => assertSessionConfig(), /at least 32 characters/);

  process.env.SESSION_SECRET = original;
});

test("normalizeEmail trims and lowercases", () => {
  assert.equal(normalizeEmail("  User@Example.COM "), "user@example.com");
});

test("validateCredentials rejects malformed input", () => {
  assert.equal(validateCredentials(null).error, "Enter a valid email address.");
  assert.equal(
    validateCredentials({ email: "not-an-email", password: "password" }).error,
    "Enter a valid email address."
  );
  assert.equal(
    validateCredentials({ email: "user@example.com", password: "short" }).error,
    "Password must be between 8 and 72 characters."
  );
});

test("validateCredentials returns normalized credentials", () => {
  assert.deepEqual(
    validateCredentials({
      email: " User@Example.COM ",
      password: "password123"
    }),
    { email: "user@example.com", password: "password123" }
  );
});

test("password hashing verifies the original password only", async () => {
  const passwordHash = await hashPassword("password123");

  assert.equal(await verifyPassword("password123", passwordHash), true);
  assert.equal(await verifyPassword("password124", passwordHash), false);
});

test("session tokens are random and hashed before lookup", () => {
  const first = createSessionToken();
  const second = createSessionToken();

  assert.notEqual(first, second);
  assert.equal(hashSessionToken(first), hashSessionToken(first));
  assert.notEqual(hashSessionToken(first), first);
});

test("session expiry follows SESSION_TTL_DAYS", () => {
  const now = Date.UTC(2026, 0, 1);
  const expiresAt = sessionExpiresAt(now);

  assert.equal(expiresAt.getTime(), now + 30 * 24 * 60 * 60 * 1000);
});

test("bearerToken reads only Bearer authorization headers", () => {
  assert.equal(
    bearerToken(
      new Request("http://localhost/api", {
        headers: { authorization: "Bearer session-token" }
      })
    ),
    "session-token"
  );
  assert.equal(
    bearerToken(
      new Request("http://localhost/api", {
        headers: { authorization: "Basic session-token" }
      })
    ),
    null
  );
  assert.equal(bearerToken(new Request("http://localhost/api")), null);
});
