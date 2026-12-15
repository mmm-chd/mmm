// Fixed-window rate limiting. The store is an interface so production can use
// shared storage (Redis/Upstash) or edge infrastructure; the in-memory store is
// for tests and local development only and does NOT limit across instances.

function positiveInteger(value, name) {
  if (!Number.isInteger(value) || value < 1) {
    throw new TypeError(`${name} must be a positive integer.`);
  }

  return value;
}

/**
 * @typedef {Object} RateLimitStore
 * @property {(key: string, windowMs: number, now: number) => Promise<{ count: number, resetAt: number }>} hit
 * @property {(key: string) => Promise<void>} [reset]
 */

/** In-memory store: tests and a single process only. */
export function createMemoryStore() {
  const buckets = new Map();

  return {
    async hit(key, windowMs, now) {
      const current = buckets.get(key);

      if (!current || current.resetAt <= now) {
        const next = { count: 1, resetAt: now + windowMs };
        buckets.set(key, next);
        return { ...next };
      }

      current.count += 1;
      return { ...current };
    },
    async reset(key) {
      buckets.delete(key);
    }
  };
}

/**
 * @param {{ store: RateLimitStore, limit: number, windowMs: number }} options
 */
export function createRateLimiter({ store, limit, windowMs }) {
  if (!store || typeof store.hit !== "function") {
    throw new TypeError("A shared rate-limit store is required.");
  }

  positiveInteger(limit, "limit");
  positiveInteger(windowMs, "windowMs");

  return {
    async check(key, now = Date.now()) {
      const { count, resetAt } = await store.hit(key, windowMs, now);
      const allowed = count <= limit;

      return {
        allowed,
        limit,
        remaining: Math.max(0, limit - count),
        resetAt,
        retryAfter: allowed
          ? 0
          : Math.max(1, Math.ceil((resetAt - now) / 1000))
      };
    }
  };
}

/** Standard `429` response for a rejected check. */
export function tooManyRequests(result) {
  return Response.json(
    { error: "Too many requests." },
    {
      status: 429,
      headers: { "Retry-After": String(result.retryAfter) }
    }
  );
}
