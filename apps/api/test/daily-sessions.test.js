import test from "node:test";
import assert from "node:assert/strict";
import {
  currentSession,
  currentSessionView
} from "../src/modules/daily-sessions/service.js";

const USER = "user-1";
// 2026-12-16 02:00 Asia/Jakarta -> logical date 2026-12-15.
const EARLY = Date.UTC(2026, 11, 15, 19, 0);

function createFakeRepository() {
  const sessions = [];
  let id = 0;

  return {
    sessions,
    findSessionWithAssignments: async (userId, date) =>
      sessions.find(
        (session) =>
          session.userId === userId &&
          session.date.getTime() === date.getTime()
      ) ?? null,
    createSession: async (userId, date) => {
      const session = {
        id: `session-${++id}`,
        userId,
        date,
        assignments: []
      };

      sessions.push(session);
      return session;
    }
  };
}

test("currentSession creates once per logical day", async () => {
  const repository = createFakeRepository();
  const first = await currentSession(USER, { now: EARLY, repository });
  const second = await currentSession(USER, { now: EARLY + 60_000, repository });

  assert.equal(first.id, second.id);
  assert.equal(repository.sessions.length, 1);
  assert.equal(first.date.toISOString(), "2026-12-15T00:00:00.000Z");
});

test("currentSession starts a new session after the 04:00 boundary", async () => {
  const repository = createFakeRepository();
  const first = await currentSession(USER, { now: EARLY, repository });
  const next = await currentSession(USER, {
    now: Date.UTC(2026, 11, 15, 21, 0),
    repository
  });

  assert.notEqual(next.id, first.id);
  assert.equal(repository.sessions.length, 2);
});

test("currentSession survives a concurrent create", async () => {
  const repository = createFakeRepository();
  const existing = {
    id: "session-1",
    userId: USER,
    date: new Date(Date.UTC(2026, 11, 15)),
    assignments: []
  };

  repository.sessions.push(existing);
  repository.findSessionWithAssignments = async () => existing;
  repository.createSession = async () => {
    const error = new Error("unique");
    error.code = "P2002";
    throw error;
  };

  const session = await currentSession(USER, { now: EARLY, repository });

  assert.equal(session.id, existing.id);
});

test("currentSessionView exposes the date and assignments", async () => {
  const repository = createFakeRepository();
  const view = await currentSessionView(USER, { now: EARLY, repository });

  assert.equal(view.date, "2026-12-15");
  assert.deepEqual(view.activities, []);

  repository.sessions[0].assignments.push({
    activityId: "walk",
    position: 0
  });

  const withAssignment = await currentSessionView(USER, {
    now: EARLY,
    repository
  });

  assert.deepEqual(withAssignment.activities, [
    { activityId: "walk", position: 0 }
  ]);
});
