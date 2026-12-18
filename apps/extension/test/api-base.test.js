import test from "node:test";
import assert from "node:assert/strict";
import { fetchWithTimeout } from "../src/api-base.js";

test("fetchWithTimeout aborts a hanging request", async () => {
  let aborted = false;

  globalThis.fetch = (_url, { signal }) =>
    new Promise((_resolve, reject) => {
      signal.addEventListener(
        "abort",
        () => {
          aborted = true;
          reject(new Error("aborted"));
        },
        { once: true }
      );
    });

  await assert.rejects(fetchWithTimeout("https://example.test", {}, 5));
  assert.equal(aborted, true);
});
