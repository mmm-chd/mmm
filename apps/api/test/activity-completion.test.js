import test from "node:test";
import assert from "node:assert/strict";
import { logicalDate } from "../src/domain/time/logical-date.js";
import { getFormation } from "../src/domain/terrarium/registry.js";
import {
  applyFormationEvent,
  normalizeProgress
} from "../src/domain/terrarium/progression.js";
import { completeActivity } from "../src/modules/activities/service.js";

const USER = "user-1";
// 2026-12-16 02:00 Asia/Jakarta -> logical date 2026-12-15.
const EARLY = Date.UTC(2026, 11, 15, 19, 0);
// Example values; product gacha values are configurable.
const GACHA_CONFIG = {
  baseProbability: 0.3,
  softPityStart: 3,
  softPityStep: 0.1,
  hardPity: 8
};

function createFake() {
  const state = {
    terrariums: [],
    completions: [],
    sessions: [],
    assignments: [],
    rolls: [],
    pity: new Map()
  };
  let id = 0;

  return {
    state,
    transaction: (work) => work(undefined),
    findCompletion: async (userId, actionId) =>
      state.completions.find(
        (row) => row.userId === userId && row.actionId === actionId
      ) ?? null,
    createCompletion: async (data) => {
      const row = { id: `completion-${++id}`, completedAt: new Date(), ...data };
      state.completions.push(row);
      return row;
    },
    ensureSession: async (userId, date) => {
      let session = state.sessions.find(
        (row) => row.userId === userId && row.date.getTime() === date.getTime()
      );

      if (!session) {
        session = {
          id: `session-${++id}`,
          userId,
          date,
          assignments: []
        };
        state.sessions.push(session);
      }

      return session;
    },
    findSessionWithAssignments: async (userId, date) => {
      const session = state.sessions.find(
        (row) => row.userId === userId && row.date.getTime() === date.getTime()
      );

      if (!session) return null;

      return {
        ...session,
        assignments: session.assignments.map((assignment) => {
          const completion = state.completions.find(
            (row) =>
              row.dailySessionId === session.id &&
              row.activityId === assignment.activityId
          );

          return { ...assignment, completion: completion ?? null };
        })
      };
    },
    lockSession: async () => {},
    deleteAssignments: async (dailySessionId) => {
      const session = state.sessions.find((row) => row.id === dailySessionId);

      if (session) session.assignments = [];
    },
    createAssignments: async (rows) => {
      const created = rows.map((row) => ({
        id: `assignment-${++id}`,
        ...row
      }));

      for (const row of created) {
        const session = state.sessions.find(
          (item) => item.id === row.dailySessionId
        );

        if (session) session.assignments.push(row);
      }

      return created;
    },
    findPreference: async () => null,
    findActive: async (userId) =>
      state.terrariums.find(
        (row) => row.userId === userId && row.status === "active"
      ) ?? null,
    updateActive: async (terrariumId, userId, data) => {
      const row = state.terrariums.find(
        (item) =>
          item.id === terrariumId &&
          item.userId === userId &&
          item.status === "active"
      );

      if (!row) return { count: 0 };

      Object.assign(row, data);
      return { count: 1 };
    },
    findPity: async (userId) => state.pity.get(userId) ?? null,
    savePity: async (userId, data) => {
      state.pity.set(userId, { ...(state.pity.get(userId) ?? {}), ...data });
    },
    findAssignments: async (userId) =>
      state.assignments.filter((entry) => entry.userId === userId),
    createAssignment: async (data) => {
      state.assignments.push(data);
    },
    createGachaRoll: async (data) => {
      state.rolls.push(data);
    },
    createTerrarium: async (data) => {
      const row = { id: `terrarium-${++id}`, ...data };
      state.terrariums.push(row);
      return row;
    }
  };
}

function seedTerrarium(fake, overrides = {}) {
  const row = {
    id: "seeded-terrarium",
    userId: USER,
    biomeId: "forest",
    biomeVersion: 1,
    manifestVersion: 1,
    formationVersion: 1,
    status: "active",
    formationStep: 0,
    elementState: {},
    ...overrides
  };

  fake.state.terrariums.push(row);
  return row;
}

function seedTerrariumAtStep(fake, steps) {
  const formation = getFormation("forest");
  let progress = normalizeProgress(null, formation);

  for (let index = 0; index < steps; index += 1) {
    progress = applyFormationEvent(progress, formation).progress;
  }

  return seedTerrarium(fake, {
    formationStep: progress.formationStep,
    elementState: progress.elements
  });
}

function seedSession(
  fake,
  activityIds = ["walk", "read", "doodle", "clean-fog"]
) {
  const session = {
    id: "session-1",
    userId: USER,
    date: logicalDate(EARLY),
    assignments: activityIds.map((activityId, position) => ({
      id: `assignment-${position}`,
      dailySessionId: "session-1",
      activityId,
      position
    }))
  };

  fake.state.sessions.push(session);
  return session;
}

function run(fake, input = {}) {
  return completeActivity(
    USER,
    { activityId: "walk", actionId: "action-1", ...input },
    {
      repository: fake,
      sessions: fake,
      preferences: fake,
      terrariums: fake,
      now: () => EARLY,
      gachaConfig: GACHA_CONFIG,
      random: () => 0
    }
  );
}

test("a completion advances the Terrarium by exactly one event", async () => {
  const fake = createFake();

  seedTerrarium(fake);
  seedSession(fake);

  const result = await run(fake);

  assert.equal(result.completion.activityId, "walk");
  assert.equal(result.completion.userId, USER);
  assert.equal(result.terrarium.formationStep, 1);
  assert.equal(fake.state.completions.length, 1);
});

test("the same Idempotency-Key is replayed without a second effect", async () => {
  const fake = createFake();

  seedTerrarium(fake);
  seedSession(fake);

  const first = await run(fake);
  const second = await run(fake);

  assert.equal(second.replayed, true);
  assert.equal(second.completion.id, first.completion.id);
  assert.equal(second.terrarium.formationStep, 1);
  assert.equal(fake.state.completions.length, 1);
});

test("malformed requests and unknown activities are rejected", async () => {
  const fake = createFake();

  seedTerrarium(fake);

  assert.equal((await run(fake, { actionId: " " })).status, 400);
  assert.equal((await run(fake, { activityId: "" })).status, 400);
  assert.equal((await run(fake, { activityId: "nope" })).status, 422);
  assert.equal(fake.state.completions.length, 0);
});

test("the daily cap equals the assignment count", async () => {
  const fake = createFake();

  seedTerrarium(fake);

  const session = seedSession(fake);

  for (const [index, assignment] of session.assignments.entries()) {
    fake.state.completions.push({
      id: `seeded-${index}`,
      userId: USER,
      dailySessionId: session.id,
      activityId: assignment.activityId,
      assignmentId: assignment.id,
      actionId: `seeded-action-${index}`,
      completedAt: new Date()
    });
  }

  const result = await run(fake);

  assert.equal(result.status, 409);
  assert.equal(result.error, "Activity already completed today.");
  assert.equal(fake.state.completions.length, 4);
});

test("a repeated assignment reports already completed before the cap", async () => {
  const fake = createFake();

  seedTerrarium(fake);
  seedSession(fake);

  for (const activityId of ["walk", "read", "doodle", "clean-fog"]) {
    fake.state.completions.push({
      id: `done-${activityId}`,
      userId: USER,
      dailySessionId: "session-1",
      activityId,
      actionId: `done-action-${activityId}`,
      completedAt: new Date()
    });
  }

  const result = await run(fake);

  assert.equal(result.status, 409);
  assert.equal(result.error, "Activity already completed today.");
});

test("the fog activity does not advance the Terrarium", async () => {
  const fake = createFake();

  seedTerrarium(fake);
  seedSession(fake, ["clean-fog", "walk", "read", "doodle"]);

  const result = await run(fake, {
    activityId: "clean-fog",
    actionId: "fog-action-1"
  });

  assert.equal(result.completion.activityId, "clean-fog");
  assert.equal(result.terrarium.formationStep, 0);
  assert.equal(fake.state.completions.length, 1);
});

test("an activity that is not assigned is rejected", async () => {
  const fake = createFake();

  seedTerrarium(fake);
  seedSession(fake, ["read", "doodle", "clean-fog", "music"]);

  const result = await run(fake);

  assert.equal(result.status, 409);
  assert.equal(result.error, "Activity is not assigned to today's session.");
  assert.equal(fake.state.completions.length, 0);
});

test("the same activity cannot be completed twice in a day", async () => {
  const fake = createFake();

  seedTerrarium(fake);
  seedSession(fake);

  await run(fake, { activityId: "walk", actionId: "action-1" });

  const second = await run(fake, { activityId: "walk", actionId: "action-2" });

  assert.equal(second.status, 409);
  assert.equal(second.error, "Activity already completed today.");
  assert.equal(fake.state.completions.length, 1);
});

test("no active Terrarium blocks the completion", async () => {
  const fake = createFake();

  seedSession(fake);

  const result = await run(fake);

  assert.equal(result.status, 404);
  assert.equal(fake.state.completions.length, 0);
});

test("a fully formed Terrarium does not accept more completions", async () => {
  const fake = createFake();

  seedTerrarium(fake, {
    formationStep: 27,
    elementState: {
      foundation_gravel: 1,
      foundation_soil: 1,
      foundation_rich_soil: 1,
      foundation_stones: 1,
      grass: 2,
      tree: 2,
      bamboo: 2,
      flowers: 1,
      lantern: 1,
      log: 1,
      house: 1,
      leaf: 1,
      plant_fern: 3,
      plant_flower: 3,
      plant_moss: 3,
      plant_mushroom: 3
    }
  });
  seedSession(fake);

  const result = await run(fake);

  assert.equal(result.status, 409);
  assert.equal(result.error, "Terrarium is fully formed.");
  assert.equal(fake.state.completions.length, 0);
});

test("the final completion archives the Terrarium and creates the next", async () => {
  const fake = createFake();
  const first = seedTerrariumAtStep(fake, 26);

  seedSession(fake);

  const result = await run(fake);

  assert.equal(result.completed, true);
  assert.equal(result.archivedTerrariumId, first.id);
  assert.equal(result.terrarium.status, "active");
  assert.notEqual(result.terrarium.id, first.id);
  assert.equal(
    fake.state.terrariums.filter((row) => row.status === "active").length,
    1
  );
  assert.equal(
    fake.state.terrariums.filter((row) => row.status === "completed").length,
    1
  );
  assert.equal(fake.state.rolls.length, 1);
  assert.equal(fake.state.completions.length, 1);
});
