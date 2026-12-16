import {
  createMemoryBackend,
  serviceUnavailable,
  tooManyRequests
} from "./core.js";
import { POLICIES } from "./policies.js";
import { createUpstashBackend } from "./upstash-adapter.js";

const KEY_PREFIX = "techcom:rl";

/**
 * Client IP as seen behind the deployment proxy.
 * Vercel sets x-forwarded-for; trusting it is only safe behind such a proxy.
 */
export function clientIp(request) {
  const forwarded = request?.headers?.get("x-forwarded-for");

  if (forwarded) return forwarded.split(",")[0].trim();

  return request?.headers?.get("x-real-ip")?.trim() || "unknown";
}

export function createRateLimitService({
  backend,
  policies = POLICIES,
  now = Date.now
} = {}) {
  if (!backend) throw new TypeError("A rate-limit backend is required.");

  function policyFor(name) {
    const policy = Object.hasOwn(policies, name) ? policies[name] : null;

    if (!policy) throw new TypeError(`Unknown rate limit policy: ${name}.`);

    return policy;
  }

  async function check(policyName, { request, userId, email, identity } = {}) {
    const policy = policyFor(policyName);
    let subject = identity;

    if (subject === undefined) {
      if (policy.identity === "user") subject = userId;
      else if (policy.identity === "email") subject = email;
      else subject = clientIp(request);
    }

    if (subject === undefined || subject === null || subject === "") {
      subject = "anonymous";
    }

    const timestamp = now();

    try {
      const { count, resetAt } = await backend.hit(
        `${KEY_PREFIX}:${policyName}:${subject}`,
        { ...policy, now: timestamp }
      );
      const allowed = count <= policy.limit;

      return {
        allowed,
        policy: policyName,
        limit: policy.limit,
        remaining: Math.max(0, policy.limit - count),
        resetAt,
        retryAfter: allowed
          ? 0
          : Math.max(1, Math.ceil((resetAt - timestamp) / 1000))
      };
    } catch (error) {
      // Never leak infrastructure details to the client.
      console.error("Rate limit store unavailable.", error?.message);

      if (policy.onStoreError === "fail-open") {
        return { allowed: true, degraded: true, policy: policyName };
      }

      return { allowed: false, storeError: true, retryAfter: 5, policy: policyName };
    }
  }

  async function enforce(request, policyName, options = {}) {
    const decision = await check(policyName, { request, ...options });

    if (decision.storeError) return serviceUnavailable(decision.retryAfter);
    if (!decision.allowed) return tooManyRequests(decision);

    return null;
  }

  return { check, enforce };
}

let defaultService;

function resolveBackend() {
  const upstash = createUpstashBackend();

  if (upstash) return upstash;

  if (process.env.NODE_ENV === "production") {
    console.warn(
      "Rate limiting uses in-memory storage; configure Upstash for multi-instance safety."
    );
  }

  return createMemoryBackend();
}

function defaultRateLimitService() {
  defaultService ??= createRateLimitService({ backend: resolveBackend() });

  return defaultService;
}

/** Returns a Response when the request must stop, otherwise null. */
export function enforceRateLimit(request, policyName, options) {
  return defaultRateLimitService().enforce(request, policyName, options);
}

export function checkRateLimit(policyName, options) {
  return defaultRateLimitService().check(policyName, options);
}
