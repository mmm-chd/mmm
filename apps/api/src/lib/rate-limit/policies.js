// Provisional limits approved for the first deployment. Revisit with real
// traffic; keep the reasoning next to each policy.

export const POLICIES = Object.freeze({
  // Credential stuffing and password guessing.
  "auth.login.ip": {
    limit: 10,
    windowMs: 60_000,
    identity: "ip",
    sensitive: true,
    onStoreError: "fail-closed"
  },
  // Independent of IP so one host cannot hammer a single account.
  "auth.login.email": {
    limit: 5,
    windowMs: 60_000,
    identity: "email",
    sensitive: true,
    onStoreError: "fail-closed"
  },
  // Account creation abuse.
  "auth.register.ip": {
    limit: 5,
    windowMs: 3_600_000,
    identity: "ip",
    sensitive: true,
    onStoreError: "fail-closed"
  },
  // Password reset email abuse; also capped per account below.
  "auth.forgot-password.ip": {
    limit: 5,
    windowMs: 3_600_000,
    identity: "ip",
    sensitive: true,
    onStoreError: "fail-closed"
  },
  // Prevent flooding one inbox regardless of source IP.
  "auth.forgot-password.email": {
    limit: 3,
    windowMs: 3_600_000,
    identity: "email",
    sensitive: true,
    onStoreError: "fail-closed"
  },
  // Throttle reset token guessing and password-change attempts.
  "auth.reset-password.ip": {
    limit: 10,
    windowMs: 3_600_000,
    identity: "ip",
    sensitive: true,
    onStoreError: "fail-closed"
  },
  // One gacha roll per new Terrarium; retries are idempotent.
  "terrariums.gacha": {
    limit: 5,
    windowMs: 60_000,
    identity: "user",
    sensitive: true,
    onStoreError: "fail-closed"
  },
  // Four assignments per day plus retries.
  "activities.completion": {
    limit: 20,
    windowMs: 60_000,
    identity: "user",
    sensitive: true,
    onStoreError: "fail-closed"
  },
  // Timer actions are user-driven and can burst.
  "pomodoro.command": {
    limit: 30,
    windowMs: 60_000,
    identity: "user",
    sensitive: true,
    onStoreError: "fail-closed"
  },
  "pomodoro.config": {
    limit: 30,
    windowMs: 60_000,
    identity: "user",
    sensitive: true,
    onStoreError: "fail-closed"
  },
  // Reads should stay available even if the limiter store is down.
  "general.read": {
    limit: 120,
    windowMs: 60_000,
    identity: "ip",
    sensitive: false,
    onStoreError: "fail-open"
  },
  // Admin-only destructive cleanup.
  "admin.delete": {
    limit: 5,
    windowMs: 60_000,
    identity: "user",
    sensitive: true,
    onStoreError: "fail-closed"
  }
});

export const IDENTITIES = Object.freeze(["ip", "user", "email"]);
export const STORE_ERROR_BEHAVIORS = Object.freeze(["fail-open", "fail-closed"]);

export function getPolicy(name) {
  const policy = Object.hasOwn(POLICIES, name) ? POLICIES[name] : null;

  if (!policy) throw new TypeError(`Unknown rate limit policy: ${name}.`);

  return policy;
}
