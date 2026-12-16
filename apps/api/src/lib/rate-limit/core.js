// Shared rate-limit primitives. Storage lives behind a small backend interface
// so business modules never touch the Upstash SDK directly.

export function createMemoryBackend() {
  const buckets = new Map();

  return {
    async hit(key, { windowMs, now = Date.now() }) {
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

export function tooManyRequests(decision) {
  return Response.json(
    { error: "Too many requests." },
    {
      status: 429,
      headers: { "Retry-After": String(decision.retryAfter) }
    }
  );
}

export function serviceUnavailable(retryAfter = 5) {
  return Response.json(
    { error: "Service temporarily unavailable." },
    {
      status: 503,
      headers: { "Retry-After": String(retryAfter) }
    }
  );
}
