import test from "node:test";
import assert from "node:assert/strict";
import {
  advance,
  complete,
  ensureActive,
  getArchive,
  getCurrent,
  openCurrent
} from "../src/modules/terrariums/service.js";

// Example values only; product gacha values are undecided.
const GACHA_CONFIG = {
  baseProbability: 0.3,
  softPityStart: 3,
  softPityStep: 0.1,
  hardPity: 8
};
const USER = "user-1";

function createFakeRepository() {
  const state = {
    terrariums: [],
    assignments: [],
    rolls: [],
    pity: new Map()
  };
  let id = 0;

  return {
    state,
    transaction: (work) => work(undefined),
    findActive: async (userId) =>
      state.terrariums.find(
        (row) => row.userId === userId && row.status === "active"
      ) ?? null,
    findArchive: async (userId, { take = 20, cursorId } = {}) => {
      const rows = state.terrariums
        .filter((row) => row.userId === userId && row.status === "completed")
        .sort(
          (a, b) =>
            b.completedAt - a.completedAt || (a.id < b.id ? 1 : -1)
        );
      const start = cursorId
        ? rows.findIndex((row) => row.id === cursorId) + 1
        : 0;

      return rows.slice(start, start + take);
    },
    createTerrarium: async (data) => {
      const row = { id: `terrarium-${++id}`, ...data };
      state.terrariums.push(row);
      return row;
    },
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
    findPity: async (userId) => state.pity.get(userId) ?? null,    savePity: async (userId, data) => {
      state.pity.set(userId, { ...(state.pity.get(userId) ?? {}), ...data });
    },
    findAssignments: async (userId) =>
      state.assignments.filter((entry) => entry.userId === userId),
    createAssignment: async (data) => {
      state.assignments.push(data);
    },
    createGachaRoll: async (data) => {
      state.rolls.push(data);
    }
  };
}

async function createActive(repository) {
  return ensureActive(USER, {
    repository,
    gachaConfig: GACHA_CONFIG,
    random: () => 0
  });
}

async function form(repository) {
  for (let index = 0; index < 27; index += 1) {
    await advance(USER, { repository });
  }
}

test("ensureActive creates the first Terrarium through gacha", async () => {
  const repository = createFakeRepository();
  const terrarium = await createActive(repository);

  assert.equal(terrarium.userId, USER);
  assert.ok(terrarium.biomeId);
  assert.equal(terrarium.status, "active");
  assert.equal(terrarium.formationStep, 0);
  assert.ok(
    Object.values(terrarium.elementState).every((stage) => stage === 0)
  );
  assert.equal(repository.state.assignments.length, 1);
  assert.equal(repository.state.rolls.length, 1);
  assert.equal(repository.state.rolls[0].resultBiomeId, terrarium.biomeId);
  assert.equal(repository.state.pity.get(USER).totalPulls, 1);
});

test("ensureActive retries one transient transaction failure", async () => {
  const repository = createFakeRepository();
  const transaction = repository.transaction;
  let calls = 0;

  repository.transaction = (work, options) => {
    calls += 1;

    if (calls === 1) {
      const error = new Error("pool timeout");
      error.code = "P2024";
      throw error;
    }

    return transaction(work, options);
  };

  const terrarium = await createActive(repository);

  assert.equal(calls, 2);
  assert.equal(terrarium.status, "active");
});

test("ensureActive reuses the active Terrarium without another roll", async () => {
  const repository = createFakeRepository();
  const first = await createActive(repository);
  const second = await createActive(repository);

  assert.equal(second.id, first.id);
  assert.equal(repository.state.rolls.length, 1);
  assert.equal(repository.state.assignments.length, 1);
});

test("ensureActive requires a gacha configuration to create", async () => {
  const repository = createFakeRepository();

  await assert.rejects(
    ensureActive(USER, { repository }),
    /gachaConfig is required/
  );
});

test("advance applies exactly one formation event", async () => {
  const repository = createFakeRepository();
  await createActive(repository);

  const result = await advance(USER, { repository });

  assert.equal(result.changed, true);
  assert.equal(result.completed, false);
  assert.equal(result.terrarium.formationStep, 1);
  assert.deepEqual(
    Object.values(result.terrarium.elementState).filter((stage) => stage > 0),
    [1]
  );
});

test("advance reports completion after the last event", async () => {
  const repository = createFakeRepository();
  await createActive(repository);
  await form(repository);

  const last = await advance(USER, { repository });

  assert.equal(last.changed, false);
  assert.equal(last.completed, true);
});

test("complete rejects a Terrarium that is not fully formed", async () => {
  const repository = createFakeRepository();
  await createActive(repository);

  const result = await complete(USER, {
    repository,
    gachaConfig: GACHA_CONFIG,
    random: () => 0
  });

  assert.equal(result.status, 409);
  assert.equal(repository.state.terrariums.length, 1);
});

test("complete archives the formed Terrarium and creates the next", async () => {
  const repository = createFakeRepository();
  const first = await createActive(repository);

  await form(repository);

  const result = await complete(USER, {
    repository,
    gachaConfig: GACHA_CONFIG,
    random: () => 0
  });

  assert.equal(result.archived.id, first.id);
  assert.equal(result.archived.status, "completed");
  assert.equal(result.terrarium.status, "active");
  assert.notEqual(result.terrarium.id, first.id);
  assert.equal(
    repository.state.terrariums.filter((row) => row.status === "active").length,
    1
  );
  assert.equal(
    repository.state.terrariums.filter((row) => row.status === "completed").length,
    1
  );
  assert.equal(repository.state.rolls.length, 2);
});

test("complete cannot archive again after the replacement exists", async () => {
  const repository = createFakeRepository();
  await createActive(repository);
  await form(repository);

  const options = {
    repository,
    gachaConfig: GACHA_CONFIG,
    random: () => 0
  };

  await complete(USER, options);

  const second = await complete(USER, options);

  assert.equal(second.status, 409);
  assert.equal(
    repository.state.terrariums.filter((row) => row.status === "completed").length,
    1
  );
});

test("getCurrent returns the public Terrarium with elements", async () => {
  const repository = createFakeRepository();
  const active = await createActive(repository);
  const current = await getCurrent(USER, { repository });

  assert.equal(current.terrarium.id, active.id);
  assert.equal(current.terrarium.userId, undefined);
  assert.equal(current.terrarium.status, "active");
  assert.equal(current.formation.events.length, 27);
  assert.equal(current.elements.length, 19);
  assert.ok(current.elements.every((element) => element.stage === 0));
  assert.equal(
    current.manifest.assets.tree,
    `${current.terrarium.biomeId}_tree`
  );
});

test("getCurrent is null without an active Terrarium", async () => {
  const repository = createFakeRepository();

  assert.equal(await getCurrent(USER, { repository }), null);
});

test("getArchive paginates completed Terrariums", async () => {
  const repository = createFakeRepository();

  for (let index = 0; index < 3; index += 1) {
    repository.state.terrariums.push({
      id: `old-${index}`,
      userId: USER,
      biomeId: "forest",
      biomeVersion: 1,
      manifestVersion: 1,
      formationVersion: 1,
      status: "completed",
      formationStep: 27,
      elementState: {},
      completedAt: new Date(Date.UTC(2026, 0, index + 1))
    });
  }

  const first = await getArchive(USER, { limit: 2 }, { repository });

  assert.deepEqual(first.items.map((item) => item.id), ["old-2", "old-1"]);
  assert.equal(first.nextCursor, "old-1");
  assert.equal(first.items[0].userId, undefined);

  const second = await getArchive(
    USER,
    { limit: 2, cursor: first.nextCursor },
    { repository }
  );

  assert.deepEqual(second.items.map((item) => item.id), ["old-0"]);
  assert.equal(second.nextCursor, null);
});

test("openCurrent creates the first Terrarium once", async () => {
  const repository = createFakeRepository();
  const options = {
    repository,
    gachaConfig: GACHA_CONFIG,
    random: () => 0
  };
  const first = await openCurrent(USER, options);
  const second = await openCurrent(USER, options);

  assert.equal(second.terrarium.id, first.terrarium.id);
  assert.equal(repository.state.rolls.length, 1);
  assert.equal(repository.state.assignments.length, 1);
  assert.equal(first.formation.events.length, 27);
  assert.equal(first.terrarium.status, "active");
});
