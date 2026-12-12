import test from "node:test";
import assert from "node:assert/strict";
import {
  PENDING_RETENTION_MS,
  enqueuePending,
  normalizePending,
  pendingForAccount,
  prunePending,
  removePending
} from "../src/pending-actions.js";

const ENTRY = {
  actionId: "action-1",
  accountId: "account-a",
  type: "start",
  payload: {},
  createdAt: 1,
  expectedRevision: 2
};

test("normalizePending drops malformed entries", () => {
  const queue = normalizePending([
    ENTRY,
    { actionId: "missing-account", type: "start" },
    { actionId: "action-2", accountId: "account-b", type: "end" },
    null
  ]);

  assert.equal(queue.length, 2);
  assert.equal(queue[0].actionId, "action-1");
  assert.equal(queue[1].accountId, "account-b");
  assert.equal(queue[1].expectedRevision, null);
});

test("enqueuePending keeps one entry per actionId", () => {
  const first = enqueuePending([], ENTRY);
  const second = enqueuePending(first, { ...ENTRY, type: "end" });

  assert.equal(second.length, 1);
  assert.equal(second[0].type, "start");
});

test("prunePending drops entries older than the retention window", () => {
  const now = 1000 + PENDING_RETENTION_MS;
  const queue = [
    { ...ENTRY, actionId: "old", createdAt: 1 },
    { ...ENTRY, actionId: "fresh", createdAt: now - 1000 }
  ];

  assert.deepEqual(
    prunePending(queue, now).map((entry) => entry.actionId),
    ["fresh"]
  );
});

test("pendingForAccount and removePending scope the queue", () => {
  const queue = enqueuePending(
    enqueuePending([], ENTRY),
    { ...ENTRY, actionId: "action-2", accountId: "account-b" }
  );

  assert.deepEqual(
    pendingForAccount(queue, "account-a").map((entry) => entry.actionId),
    ["action-1"]
  );
  assert.deepEqual(
    removePending(queue, "action-1").map((entry) => entry.actionId),
    ["action-2"]
  );
});
