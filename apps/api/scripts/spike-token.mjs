import { SignJWT, importJWK, importPKCS8 } from "jose";

function required(name) {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`${name} is required.`);
  }

  return value;
}

function decodePrivateKey(encoded) {
  const raw = Buffer.from(encoded, "base64").toString("utf8").trim();

  if (!raw.startsWith("{") && !raw.startsWith("-----BEGIN PRIVATE KEY-----")) {
    throw new Error(
      "SUPABASE_JWT_PRIVATE_KEY_B64 must decode to a PEM PKCS8 key or a JWK JSON object."
    );
  }

  return raw;
}

async function loadKey(encoded, kid) {
  const raw = decodePrivateKey(encoded);

  if (raw.startsWith("{")) {
    const jwk = JSON.parse(raw);

    if (jwk.kid && jwk.kid !== kid) {
      throw new Error("The JWK kid does not match SUPABASE_JWT_KEY_ID.");
    }

    return importJWK(jwk, "ES256");
  }

  return importPKCS8(raw, "ES256");
}

async function assertKeyIsPublished(supabaseUrl, kid) {
  const url = new URL("/auth/v1/.well-known/jwks.json", supabaseUrl);
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Unable to load JWKS: ${response.status}.`);
  }

  const jwks = await response.json();

  if (!Array.isArray(jwks.keys) || !jwks.keys.some((key) => key.kid === kid)) {
    throw new Error("SUPABASE_JWT_KEY_ID was not found in the project JWKS.");
  }
}

const sub = process.argv[2]?.trim();

if (!sub) {
  console.error("Usage: node --env-file=.env scripts/spike-token.mjs <user-id>");
  process.exit(1);
}

try {
  const kid = required("SUPABASE_JWT_KEY_ID");
  const encoded = required("SUPABASE_JWT_PRIVATE_KEY_B64");
  const supabaseUrl = required("SUPABASE_URL");

  await assertKeyIsPublished(supabaseUrl, kid);

  const key = await loadKey(encoded, kid);

  const token = await new SignJWT({ role: "authenticated" })
    .setProtectedHeader({ alg: "ES256", kid })
    .setSubject(sub)
    .setAudience("authenticated")
    .setIssuedAt()
    .setExpirationTime("5m")
    .sign(key);

  process.stdout.write(`${token}\n`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
