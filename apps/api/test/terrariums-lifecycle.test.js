import test from "node:test";
import assert from "node:assert/strict";
import {
  advance,
  complete,
  ensureActive
} from "../src/modules/terrariums/service.js";

// Example values only; product gacha values are undecided.
const GACHA_CONFIG = {
  baseWeight: 1,
  softPityStart: 5,
  softPityStep: 0.5,
  hardPity: 15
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
