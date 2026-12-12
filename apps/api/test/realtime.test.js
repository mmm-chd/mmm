import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import { importJWK, jwtVerify } from "jose";
import {
  REALTIME_TOKEN_TTL_SECONDS,
  createRealtimeToken
} from "../src/lib/realtime.js";

const NOW = Date.parse("2026-01-15T09:00:00.000Z");
const { privateKey, publicKey } = generateKeyPairSync("ec", {
  namedCurve: "P-256"
});
const PUBLIC_JWK = publicKey.export({ format: "jwk" });

async function verify(token) {
  return jwtVerify(token, await importJWK(PUBLIC_JWK, "ES256"), {
    audience: "authenticated",
    currentDate: new Date(NOW)
  });
}

test("createRealtimeToken signs the documented ES256 claims from PEM", async () => {
  const privatePem = privateKey.export({ type: "pkcs8", format: "pem" });
  const result = await createRealtimeToken("user-1", {
    now: NOW,
    env: {
      SUPABASE_JWT_PRIVATE_KEY_B64: Buffer.from(privatePem).toString("base64"),
      SUPABASE_JWT_KEY_ID: "test-key"
    }
  });
  const { payload, protectedHeader } = await verify(result.token);
  const issuedAt = Math.floor(NOW / 1000);

  assert.equal(protectedHeader.alg, "ES256");
  assert.equal(protectedHeader.kid, "test-key");
  assert.equal(payload.sub, "user-1");
  assert.equal(payload.role, "authenticated");
  assert.equal(payload.aud, "authenticated");
  assert.equal(payload.iat, issuedAt);
  assert.equal(payload.exp, issuedAt + REALTIME_TOKEN_TTL_SECONDS);
  assert.equal(
    result.expiresAt,
    new Date((issuedAt + REALTIME_TOKEN_TTL_SECONDS) * 1000).toISOString()
  );
});

test("createRealtimeToken also accepts a base64 JWK", async () => {
  const privateJwk = privateKey.export({ format: "jwk" });
  const result = await createRealtimeToken("user-2", {
    now: NOW,
    env: {
      SUPABASE_JWT_PRIVATE_KEY_B64: Buffer.from(
        JSON.stringify(privateJwk)
      ).toString("base64"),
      SUPABASE_JWT_KEY_ID: "test-key"
    }
  });
  const { payload } = await verify(result.token);

  assert.equal(payload.sub, "user-2");
});

test("createRealtimeToken rejects missing signing configuration", async () => {
  await assert.rejects(
    () => createRealtimeToken("user-1", { env: {} }),
    /SUPABASE_JWT_KEY_ID/
  );
  await assert.rejects(
    () =>
      createRealtimeToken("user-1", {
        env: { SUPABASE_JWT_KEY_ID: "test-key" }
      }),
    /SUPABASE_JWT_PRIVATE_KEY_B64/
  );
});
