import test from "node:test";
import assert from "node:assert/strict";
import {
  currentSession,
  currentSessionView
} from "../src/modules/daily-sessions/service.js";
import {
  ACTIVITY_KINDS,
  getActivity
} from "../src/domain/activity/catalog.js";

const USER = "user-1";
// 2026-12-16 02:00 Asia/Jakarta -> logical date 2026-12-15.
const EARLY = Date.UTC(2026, 11, 15, 19, 0);

function createFakeRepository() {
  const sessions = [];
  const assignments = [];
  let id = 0;

  return {
    sessions,
    assignments,
    transaction: (work) => work(undefined),
    ensureSession: async (userId, date) => {
      let session = sessions.find(
        (row) => row.userId === userId && row.date.getTime() === date.getTime()
      );

      if (!session) {
        session = { id: `session-${++id}`, userId, date };
        sessions.push(session);
      }

      return session;
    },
    findSessionWithAssignments: async (userId, date) => {
      const session = sessions.find(
        (row) => row.userId === userId && row.date.getTime() === date.getTime()
      );

      if (!session) return null;

      return {
        ...session,
        assignments: assignments
          .filter((row) => row.dailySessionId === session.id)
          .sort((a, b) => a.position - b.position)
      };
    },
    lockSession: async () => {},
    deleteAssignments: async (dailySessionId) => {
      for (let index = assignments.length - 1; index >= 0; index -= 1) {
        if (assignments[index].dailySessionId === dailySessionId) {
          assignments.splice(index, 1);
        }
      }
    },
    createAssignments: async (rows) => {
      const created = rows.map((row) => ({
        id: `assignment-${++id}`,
        ...row
      }));
      assignments.push(...created);
      return created;
    },
    deleteAssignment: async (assignmentId) => {
      const index = assignments.findIndex((row) => row.id === assignmentId);

      if (index >= 0) assignments.splice(index, 1);
    }
  };
}

const preferences = { findPreference: async () => null };

test("currentSession creates once per logical day with four assignments", async () => {
  const repository = createFakeRepository();
  const first = await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });
  const second = await currentSession(USER, {
    now: EARLY + 60_000,
    repository,
    preferences
  });

  assert.equal(first.id, second.id);
  assert.equal(repository.sessions.length, 1);
  assert.equal(second.assignments.length, 4);
  assert.deepEqual(
    second.assignments.map((row) => row.position),
    [0, 1, 2, 3]
  );
});

test("assignments cover one activity per kind and stay stable", async () => {
  const repository = createFakeRepository();
  const first = await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });
  const second = await currentSession(USER, {
    now: EARLY + 5 * 60_000,
    repository,
    preferences
  });
  const kinds = first.assignments
    .map((row) => getActivity(row.activityId).kind)
    .sort();

  assert.deepEqual(kinds, [...ACTIVITY_KINDS].sort());
  assert.deepEqual(
    second.assignments.map((row) => row.activityId),
    first.assignments.map((row) => row.activityId)
  );
});

test("the calm assignment is always the fog activity", async () => {
  const repository = createFakeRepository();
  const session = await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });
  const calm = session.assignments.filter(
    (row) => getActivity(row.activityId).kind === "calm"
  );

  assert.equal(calm.length, 1);
  assert.equal(calm[0].activityId, "clean-fog");
  assert.equal(session.assignments.length, 4);
});

test("a full session without fog is regenerated when it has no completions", async () => {
  const repository = createFakeRepository();

  await currentSession(USER, { now: EARLY, repository, preferences });

  const replacement = ["walk", "read", "doodle", "journal"];

  repository.assignments.forEach((row, index) => {
    row.activityId = replacement[index];
  });

  const session = await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });

  assert.equal(session.assignments.length, 4);
  assert.ok(
    session.assignments.some((row) => row.activityId === "clean-fog")
  );
});

test("a full session is backfilled without deleting completions", async () => {
  const repository = createFakeRepository();

  await currentSession(USER, { now: EARLY, repository, preferences });

  const replacement = ["walk", "read", "doodle", "journal"];

  repository.assignments.forEach((row, index) => {
    row.activityId = replacement[index];
  });
  repository.assignments[0].completion = { id: "completion-1" };

  const completedActivityId = repository.assignments[0].activityId;
  const session = await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });

  assert.ok(
    session.assignments.some((row) => row.activityId === "clean-fog")
  );
  assert.equal(session.assignments.length, 4);
  assert.ok(
    session.assignments.find((row) => row.activityId === completedActivityId)
      ?.completion
  );
});

test("a fully completed session without fog is preserved", async () => {
  const repository = createFakeRepository();

  await currentSession(USER, { now: EARLY, repository, preferences });

  const replacement = ["walk", "read", "doodle", "journal"];

  repository.assignments.forEach((row, index) => {
    row.activityId = replacement[index];
    row.completion = { id: `completion-${index}` };
  });

  const session = await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });

  assert.equal(
    session.assignments.some((row) => row.activityId === "clean-fog"),
    false
  );
});

test("currentSessionView reports completed assignments", async () => {
  const repository = createFakeRepository();

  await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });

  repository.assignments[0].completion = { id: "completion-1" };

  const view = await currentSessionView(USER, {
    now: EARLY,
    repository,
    preferences
  });
  const completed = view.activities.filter((row) => row.completed);

  assert.equal(completed.length, 1);
  assert.equal(completed[0].activityId, repository.assignments[0].activityId);
});

test("currentSession starts a new session after the 04:00 boundary", async () => {
  const repository = createFakeRepository();
  const first = await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });
  const next = await currentSession(USER, {
    now: Date.UTC(2026, 11, 15, 21, 0),
    repository,
    preferences
  });

  assert.notEqual(next.id, first.id);
  assert.equal(repository.sessions.length, 2);
});

test("currentSession serves a complete session without a transaction", async () => {
  const repository = createFakeRepository();
  await currentSession(USER, { now: EARLY, repository, preferences });

  let transactions = 0;
  const transaction = repository.transaction;
  repository.transaction = (work) => {
    transactions += 1;
    return transaction(work);
  };

  const session = await currentSession(USER, {
    now: EARLY + 60_000,
    repository,
    preferences
  });

  assert.equal(transactions, 0);
  assert.equal(session.assignments.length, 4);
});

test("currentSession reuses the created assignments without a final read", async () => {
  const repository = createFakeRepository();
  const findSession = repository.findSessionWithAssignments;
  const ensureSession = repository.ensureSession;
  let finds = 0;
  let ensures = 0;

  repository.findSessionWithAssignments = async (...args) => {
    finds += 1;
    return findSession(...args);
  };
  repository.ensureSession = async (...args) => {
    ensures += 1;
    return ensureSession(...args);
  };

  const session = await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });

  assert.equal(finds, 2);
  assert.equal(ensures, 1);
  assert.equal(session.assignments.length, 4);
  assert.ok(session.assignments.every((assignment) => assignment.id));
});

test("currentSession survives a concurrent create", async () => {
  const repository = createFakeRepository();
  const existing = await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });
  const findSession = repository.findSessionWithAssignments;
  let firstLookup = true;

  repository.findSessionWithAssignments = async (userId, date) => {
    if (firstLookup) {
      firstLookup = false;
      return null;
    }

    return findSession(userId, date);
  };

  repository.ensureSession = async () => {
    const error = new Error("unique");

    error.code = "P2002";
    throw error;
  };

  const session = await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });

  assert.equal(session.id, existing.id);
});

test("currentSession retries one transient transaction failure", async () => {
  const repository = createFakeRepository();
  const transaction = repository.transaction;
  const ensureSession = repository.ensureSession;
  let calls = 0;
  let ensures = 0;

  repository.transaction = (work) => {
    calls += 1;

    if (calls === 1) {
      const error = new Error("write conflict");
      error.code = "P2034";
      throw error;
    }

    return transaction(work);
  };
  repository.ensureSession = async (...args) => {
    ensures += 1;
    return ensureSession(...args);
  };

  const session = await currentSession(USER, {
    now: EARLY,
    repository,
    preferences
  });

  assert.equal(calls, 2);
  assert.equal(ensures, 1);
  assert.equal(session.assignments.length, 4);
});

test("currentSessionView exposes the date and assignments", async () => {
  const repository = createFakeRepository();
  const view = await currentSessionView(USER, {
    now: EARLY,
    repository,
    preferences
  });

  assert.equal(view.date, "2026-12-15");
  assert.equal(view.activities.length, 4);
  assert.deepEqual(
    view.activities.map((row) => row.position),
    [0, 1, 2, 3]
  );
});
