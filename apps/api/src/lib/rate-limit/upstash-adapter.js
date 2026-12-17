// Upstash Redis backend for the shared rate limiter. Sliding windows and
// atomicity come from @upstash/ratelimit; nothing else imports the SDK.

import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

export function createUpstashBackend({
  url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL,
  token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN
} = {}) {
  if (!url || !token) return null;

  const redis = new Redis({ url, token });
  const limiters = new Map();

  function limiterFor({ limit, windowMs }) {
    const cacheKey = `${limit}:${windowMs}`;
    let limiter = limiters.get(cacheKey);

    if (!limiter) {
      limiter = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(limit, `${Math.round(windowMs / 1000)} s`),
        prefix: "techcom:ratelimit",
        analytics: false
      });
      limiters.set(cacheKey, limiter);
    }

    return limiter;
  }

  return {
    async hit(key, policy) {
      const result = await limiterFor(policy).limit(key);

      return {
        count: result.success
          ? result.limit - result.remaining
          : result.limit + 1,
        resetAt: result.reset
      };
    }
  };
}
