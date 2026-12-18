import test from "node:test";
import assert from "node:assert/strict";
import { corsHeaders, isAllowedOrigin } from "../src/lib/cors.js";

const EXTENSION = "chrome-extension://abcdefghijklmnop";

test("isAllowedOrigin permits extension and local web origins in development", () => {
  assert.equal(
    isAllowedOrigin(EXTENSION, { nodeEnv: "development" }),
    true
  );
  assert.equal(
    isAllowedOrigin("http://localhost:3000", { nodeEnv: "development" }),
    true
  );
  assert.equal(
    isAllowedOrigin("http://127.0.0.1:3000", { nodeEnv: "development" }),
    true
  );
  assert.equal(
    isAllowedOrigin("http://127.0.0.1:3000", {
      nodeEnv: "development",
      webOrigin: "http://localhost:3000"
    }),
    true
  );
  assert.equal(
    isAllowedOrigin("https://example.com", { nodeEnv: "development" }),
    false
  );
});

test("isAllowedOrigin requires configured origins in production", () => {
  assert.equal(
    isAllowedOrigin(EXTENSION, { nodeEnv: "production" }),
    false
  );
  assert.equal(
    isAllowedOrigin(EXTENSION, {
      nodeEnv: "production",
      extensionOrigin: EXTENSION
    }),
    true
  );
  assert.equal(
    isAllowedOrigin("chrome-extension://other", {
      nodeEnv: "production",
      extensionOrigin: EXTENSION
    }),
    false
  );
  assert.equal(
    isAllowedOrigin("https://terrarium.example", {
      nodeEnv: "production",
      webOrigin: "https://terrarium.example"
    }),
    true
  );
  assert.equal(
    isAllowedOrigin("http://localhost:3000", { nodeEnv: "production" }),
    false
  );
});

test("isAllowedOrigin rejects a missing origin", () => {
  assert.equal(isAllowedOrigin(null, { nodeEnv: "development" }), false);
});

test("corsHeaders reflects the origin and allows request headers", () => {
  const headers = corsHeaders(EXTENSION);

  assert.equal(headers["Access-Control-Allow-Origin"], EXTENSION);
  assert.match(headers["Access-Control-Allow-Headers"], /Authorization/);
  assert.match(headers["Access-Control-Allow-Headers"], /Idempotency-Key/);
  assert.match(headers["Access-Control-Allow-Methods"], /OPTIONS/);
  assert.match(headers["Access-Control-Allow-Methods"], /DELETE/);
  assert.equal(headers.Vary, "Origin");
});
