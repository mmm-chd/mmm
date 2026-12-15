import test from "node:test";
import assert from "node:assert/strict";
import { deprecated, jsonError } from "../src/lib/http.js";

test("deprecated marks the response with its successor", () => {
  const response = deprecated(
    Response.json({ ok: true }),
    "/api/pomodoro/snapshot"
  );

  assert.equal(response.headers.get("Deprecation"), "true");
  assert.equal(
    response.headers.get("Link"),
    '</api/pomodoro/snapshot>; rel="successor-version"'
  );
});

test("jsonError keeps the existing error shape", async () => {
  const response = jsonError("Nope.", 409, { snapshot: { a: 1 } });

  assert.equal(response.status, 409);
  assert.deepEqual(await response.json(), {
    error: "Nope.",
    snapshot: { a: 1 }
  });
});
