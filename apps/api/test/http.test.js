import test from "node:test";
import assert from "node:assert/strict";
import { jsonError } from "../src/lib/http.js";

test("jsonError keeps the existing error shape", async () => {
  const response = jsonError("Nope.", 409, { snapshot: { a: 1 } });

  assert.equal(response.status, 409);
  assert.deepEqual(await response.json(), {
    error: "Nope.",
    snapshot: { a: 1 }
  });
});
