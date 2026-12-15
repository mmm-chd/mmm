import test from "node:test";
import assert from "node:assert/strict";
import {
  createMemoryStore,
  createRateLimiter,
  tooManyRequests
} from "../src/lib/security/rate-limit.js";

const WINDOW = 60_000;

test("allows up to the limit, then blocks", async () => {
  const limiter = createRateLimiter({
    store: createMemoryStore(),
    limit: 2,
    windowMs: WINDOW
  });

  assert.equal((await limiter.check("user-1", 1000)).allowed, true);
  assert.equal((await limiter.check("user-1", 1000)).allowed, true);

  const blocked = await limiter.check("user-1", 1000);

  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.equal(blocked.retryAfter, 60);
});

test("the window resets after it expires", async () => {
  const limiter = createRateLimiter({
    store: createMemoryStore(),
    limit: 1,
    windowMs: WINDOW
  });

  assert.equal((await limiter.check("key", 0)).allowed, true);
  assert.equal((await limiter.check("key", 1)).allowed, false);
  assert.equal((await limiter.check("key", WINDOW)).allowed, true);
});

test("keys are independent", async () => {
  const limiter = createRateLimiter({
    store: createMemoryStore(),
    limit: 1,
    windowMs: WINDOW
  });

  assert.equal((await limiter.check("a", 0)).allowed, true);
  assert.equal((await limiter.check("b", 0)).allowed, true);
  assert.equal((await limiter.check("a", 0)).allowed, false);
});

test("remaining count decreases", async () => {
  const limiter = createRateLimiter({
    store: createMemoryStore(),
    limit: 3,
    windowMs: WINDOW
  });

  assert.equal((await limiter.check("k", 0)).remaining, 2);
  assert.equal((await limiter.check("k", 0)).remaining, 1);
  assert.equal((await limiter.check("k", 0)).remaining, 0);
});

test("invalid configuration is rejected", () => {
  assert.throws(() => createRateLimiter({ limit: 1, windowMs: WINDOW }), /store/);
  assert.throws(
    () => createRateLimiter({ store: createMemoryStore(), limit: 0, windowMs: WINDOW }),
    /limit/
  );
  assert.throws(
    () => createRateLimiter({ store: createMemoryStore(), limit: 1, windowMs: 0 }),
    /windowMs/
  );
});

test("a rejected check maps to 429 with Retry-After", async () => {
  const limiter = createRateLimiter({
    store: createMemoryStore(),
    limit: 1,
    windowMs: WINDOW
  });

  await limiter.check("k", 0);

  const response = tooManyRequests(await limiter.check("k", 0));

  assert.equal(response.status, 429);
  assert.equal(response.headers.get("Retry-After"), "60");
  assert.deepEqual(await response.json(), { error: "Too many requests." });
});
