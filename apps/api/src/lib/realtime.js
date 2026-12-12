import { createPrivateKey } from "node:crypto";
import { SignJWT, importJWK } from "jose";

export const REALTIME_TOKEN_TTL_SECONDS = 5 * 60;

function decodePrivateKey(value) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error("SUPABASE_JWT_PRIVATE_KEY_B64 is not configured.");
  }

  const decoded = Buffer.from(value, "base64").toString("utf8").trim();

  if (decoded === "") {
    throw new Error("SUPABASE_JWT_PRIVATE_KEY_B64 is invalid.");
  }

  return decoded;
}

function privateKeyJwk(decoded) {
  if (decoded.startsWith("{")) {
    const jwk = JSON.parse(decoded);

    if (!jwk || jwk.kty !== "EC") {
      throw new Error("SUPABASE_JWT_PRIVATE_KEY_B64 must be an EC key.");
    }

    return jwk;
  }

  return createPrivateKey(decoded).export({ format: "jwk" });
}

export async function createRealtimeToken(
  userId,
  { now = Date.now(), env = process.env } = {}
) {
  const keyId = env.SUPABASE_JWT_KEY_ID;

  if (typeof keyId !== "string" || keyId.trim() === "") {
    throw new Error("SUPABASE_JWT_KEY_ID is not configured.");
  }

  const jwk = privateKeyJwk(decodePrivateKey(env.SUPABASE_JWT_PRIVATE_KEY_B64));
  const key = await importJWK(jwk, "ES256");
  const issuedAt = Math.floor(now / 1000);
  const expiresAt = issuedAt + REALTIME_TOKEN_TTL_SECONDS;

  const token = await new SignJWT({ role: "authenticated" })
    .setProtectedHeader({ alg: "ES256", kid: keyId, typ: "JWT" })
    .setSubject(userId)
    .setAudience("authenticated")
    .setIssuedAt(issuedAt)
    .setExpirationTime(expiresAt)
    .sign(key);

  return {
    token,
    expiresAt: new Date(expiresAt * 1000).toISOString()
  };
}
