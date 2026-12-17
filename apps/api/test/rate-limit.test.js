import test from "node:test";
import assert from "node:assert/strict";
import {
  createMemoryBackend,
  tooManyRequests
} from "../src/lib/rate-limit/core.js";
import {
  clientIp,
  createRateLimitService
} from "../src/lib/rate-limit/index.js";
import {
  IDENTITIES,
  POLICIES,
  STORE_ERROR_BEHAVIORS
} from "../src/lib/rate-limit/policies.js";

const BASE = {
  limit: 2,
  windowMs: 60_000,
  identity: "ip",
  sensitive: true,
  onStoreError: "fail-closed"
};
const TEST_POLICIES = {
  test: BASE,
  open: { ...BASE, onStoreError: "fail-open" }
};

function request(headers = {}) {
  return new Request("http://localhost/api", { headers });
}

test("memory backend counts within a window and resets after it", async () => {
  const backend = createMemoryBackend();
  const first = await backend.hit("k", { windowMs: 1000, now: 0 });
  const second = await backend.hit("k", { windowMs: 1000, now: 10 });
  const reset = await backend.hit("k", { windowMs: 1000, now: 1001 });

  assert.equal(first.count, 1);
  assert.equal(second.count, 2);
  assert.equal(reset.count, 1);
});

test("service allows up to the limit and then blocks with Retry-After", async () => {
  const service = createRateLimitService({
    backend: createMemoryBackend(),
    policies: TEST_POLICIES,
    now: () => 1000
  });

  await service.check("test", { identity: "a" });
  await service.check("test", { identity: "a" });

  const blocked = await service.check("test", { identity: "a" });

  assert.equal(blocked.allowed, false);

  const response = tooManyRequests(blocked);

  assert.equal(response.status, 429);
  assert.equal(response.headers.get("Retry-After"), "60");
});

test("identities are independent", async () => {
  const service = createRateLimitService({
    backend: createMemoryBackend(),
    policies: TEST_POLICIES
  });

  await service.check("test", { identity: "a" });
  await service.check("test", { identity: "a" });

  const other = await service.check("test", { identity: "b" });

  assert.equal(other.allowed, true);
});

test("two service instances share counters through one backend", async () => {
  const backend = createMemoryBackend();
  const first = createRateLimitService({ backend, policies: TEST_POLICIES });
  const second = createRateLimitService({ backend, policies: TEST_POLICIES });

  await first.check("test", { identity: "shared" });
  await first.check("test", { identity: "shared" });

  const blocked = await second.check("test", { identity: "shared" });

  assert.equal(blocked.allowed, false);
});

test("fail-closed on store error returns 503", async () => {
  const backend = {
    hit: async () => {
      throw new Error("down");
    }
  };
  const service = createRateLimitService({ backend, policies: TEST_POLICIES });
  const response = await service.enforce(request(), "test");

  assert.equal(response.status, 503);
  assert.equal(response.headers.get("Retry-After"), "5");
});

test("fail-open on store error lets the request continue", async () => {
  const backend = {
    hit: async () => {
      throw new Error("down");
    }
  };
  const service = createRateLimitService({ backend, policies: TEST_POLICIES });

  assert.equal(await service.enforce(request(), "open"), null);
});

test("clientIp uses the first forwarded hop, then x-real-ip", () => {
  assert.equal(
    clientIp(request({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" })),
    "203.0.113.7"
  );
  assert.equal(clientIp(request({ "x-real-ip": "203.0.113.8" })), "203.0.113.8");
  assert.equal(clientIp(request()), "unknown");
});

test("unknown policies are rejected", async () => {
  const service = createRateLimitService({
    backend: createMemoryBackend(),
    policies: TEST_POLICIES
  });

  await assert.rejects(service.check("nope", {}), /Unknown rate limit policy/);
});

test("the policy catalog is well formed", () => {
  for (const [name, policy] of Object.entries(POLICIES)) {
    assert.ok(Number.isInteger(policy.limit) && policy.limit > 0, name);
    assert.ok(Number.isInteger(policy.windowMs) && policy.windowMs > 0, name);
    assert.ok(IDENTITIES.includes(policy.identity), name);
    assert.equal(typeof policy.sensitive, "boolean", name);
    assert.ok(STORE_ERROR_BEHAVIORS.includes(policy.onStoreError), name);

    if (policy.sensitive) {
      assert.equal(policy.onStoreError, "fail-closed", `${name} must fail closed`);
    }
  }
});

test("password reset policies match the approved limits", () => {
  const expected = [
    ["auth.forgot-password.ip", "ip", 5],
    ["auth.forgot-password.email", "email", 3],
    ["auth.reset-password.ip", "ip", 10]
  ];

  for (const [name, identity, limit] of expected) {
    const policy = POLICIES[name];

    assert.ok(policy, `${name} is missing`);
    assert.equal(policy.identity, identity, name);
    assert.equal(policy.limit, limit, name);
    assert.equal(policy.windowMs, 3_600_000, name);
    assert.equal(policy.sensitive, true, name);
    assert.equal(policy.onStoreError, "fail-closed", name);
  }
});
