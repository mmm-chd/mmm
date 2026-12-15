import test from "node:test";
import assert from "node:assert/strict";
import { getPrisma } from "../../src/lib/prisma.js";
import { GACHA_CONFIG } from "../../src/modules/biomes/config.js";
import {
  advance,
  getArchive,
  getCurrent,
  openCurrent
} from "../../src/modules/terrariums/service.js";
import { getCollection } from "../../src/modules/biomes/service.js";
import {
  currentSession,
  currentSessionView
} from "../../src/modules/daily-sessions/service.js";
import { completeActivity } from "../../src/modules/activities/service.js";

// Runs only through `pnpm test:db`, which points DATABASE_URL at a disposable DB.
const skip = !process.env.TEST_DATABASE_URL;

async function withUser(t) {
  const prisma = getPrisma();
  const user = await prisma.user.create({
    data: {
      email: `test-${Date.now()}-${Math.random().toString(36).slice(2)}@example.com`,
      passwordHash: "not-used",
      config: { create: {} },
      runtime: { create: {} }
    }
  });

  t.after(async () => {
    await prisma.user.delete({ where: { id: user.id } }).catch(() => {});
  });

  return user;
}

test("openCurrent creates one active Terrarium per user", { skip }, async (t) => {
  const prisma = getPrisma();
  const user = await withUser(t);
  const first = await openCurrent(user.id, { gachaConfig: GACHA_CONFIG });
  const second = await openCurrent(user.id, { gachaConfig: GACHA_CONFIG });

  assert.equal(second.terrarium.id, first.terrarium.id);
  assert.equal(
    await prisma.terrarium.count({ where: { userId: user.id } }),
    1
  );
  assert.equal(await prisma.gachaRoll.count({ where: { userId: user.id } }), 1);
  assert.equal(
    await prisma.biomeAssignment.count({ where: { userId: user.id } }),
    1
  );

  await assert.rejects(
    prisma.terrarium.create({
      data: {
        userId: user.id,
        biomeId: "forest",
        biomeVersion: 1,
        manifestVersion: 1,
        formationVersion: 1,
        status: "active",
        formationStep: 0,
        elementState: {}
      }
    }),
    (error) =>
      error.code === "P2002" && String(error.meta?.target).includes("userId")
  );
});

test("a daily session is unique per logical date", { skip }, async (t) => {
  const user = await withUser(t);
  const early = Date.UTC(2026, 11, 15, 19, 0); // 2026-12-16 02:00 Jakarta

  const first = await currentSession(user.id, { now: early });
  const same = await currentSession(user.id, { now: early + 60_000 });
  const nextDay = await currentSession(user.id, {
    now: early + 2 * 60 * 60 * 1000
  });

  assert.equal(same.id, first.id);
  assert.notEqual(nextDay.id, first.id);
  assert.equal(first.date.toISOString(), "2026-12-15T00:00:00.000Z");
});

test("completions are capped, deduplicated, and idempotent", { skip }, async (t) => {
  const user = await withUser(t);

  await openCurrent(user.id, { gachaConfig: GACHA_CONFIG });

  const session = await currentSessionView(user.id);
  const [firstActivity, ...others] = session.activities.map(
    (assignment) => assignment.activityId
  );

  const first = await completeActivity(
    user.id,
    { activityId: firstActivity, actionId: "action-1" },
    { gachaConfig: GACHA_CONFIG }
  );

  assert.equal(first.completion.activityId, firstActivity);
  assert.equal(first.terrarium.userId, undefined);

  const replay = await completeActivity(
    user.id,
    { activityId: firstActivity, actionId: "action-1" },
    { gachaConfig: GACHA_CONFIG }
  );

  assert.equal(replay.replayed, true);
  assert.equal(replay.completion.id, first.completion.id);

  const duplicate = await completeActivity(
    user.id,
    { activityId: firstActivity, actionId: "action-2" },
    { gachaConfig: GACHA_CONFIG }
  );

  assert.equal(duplicate.status, 409);
  assert.equal(duplicate.error, "Activity already completed today.");

  for (const [index, activityId] of others.entries()) {
    const result = await completeActivity(
      user.id,
      { activityId, actionId: `action-${index + 3}` },
      { gachaConfig: GACHA_CONFIG }
    );

    assert.ok(result.completion, `completing ${activityId} failed`);
  }

  const capped = await completeActivity(
    user.id,
    { activityId: firstActivity, actionId: "action-cap" },
    { gachaConfig: GACHA_CONFIG }
  );

  assert.equal(capped.status, 409);
  assert.equal(capped.error, "Daily activity limit reached.");
});

test("the final event archives the Terrarium and starts the next", { skip }, async (t) => {
  const prisma = getPrisma();
  const user = await withUser(t);
  const opened = await openCurrent(user.id, { gachaConfig: GACHA_CONFIG });

  for (let index = 0; index < 26; index += 1) {
    const result = await advance(user.id);

    assert.ok(result.changed, `advance ${index} did not change the Terrarium`);
  }

  const session = await currentSessionView(user.id);
  const final = await completeActivity(
    user.id,
    { activityId: session.activities[0].activityId, actionId: "final-action" },
    { gachaConfig: GACHA_CONFIG }
  );

  assert.equal(final.completed, true);
  assert.equal(final.archivedTerrariumId, opened.terrarium.id);

  const active = await prisma.terrarium.findMany({
    where: { userId: user.id, status: "active" }
  });
  const completed = await prisma.terrarium.findMany({
    where: { userId: user.id, status: "completed" }
  });

  assert.equal(active.length, 1);
  assert.equal(completed.length, 1);
  assert.notEqual(active[0].id, opened.terrarium.id);
  assert.equal(completed[0].id, opened.terrarium.id);

  const archive = await getArchive(user.id);

  assert.equal(archive.items.length, 1);
  assert.equal(archive.items[0].id, opened.terrarium.id);
  assert.equal(archive.nextCursor, null);

  const current = await getCurrent(user.id);

  assert.equal(current.terrarium.id, active[0].id);

  const pity = await prisma.biomePityState.findUnique({
    where: { userId: user.id }
  });

  assert.equal(pity.totalPulls, 2);
});

test("the collection reflects assignments and pity", { skip }, async (t) => {
  const user = await withUser(t);

  await openCurrent(user.id, { gachaConfig: GACHA_CONFIG });

  const collection = await getCollection(user.id);

  assert.equal(collection.items.length, 1);
  assert.equal(collection.items[0].obtainedCount, 1);
  assert.equal(collection.pity.totalPulls, 1);
});

test("current is null before the first Terrarium", { skip }, async (t) => {
  const user = await withUser(t);

  assert.equal(await getCurrent(user.id), null);
});

test("concurrent completions of one assignment apply once", { skip }, async (t) => {
  const prisma = getPrisma();
  const user = await withUser(t);

  await openCurrent(user.id, { gachaConfig: GACHA_CONFIG });

  const session = await currentSessionView(user.id);
  const activityId = session.activities[0].activityId;

  const results = await Promise.all([
    completeActivity(
      user.id,
      { activityId, actionId: "parallel-1" },
      { gachaConfig: GACHA_CONFIG }
    ),
    completeActivity(
      user.id,
      { activityId, actionId: "parallel-2" },
      { gachaConfig: GACHA_CONFIG }
    )
  ]);

  assert.equal(results.filter((result) => result.completion).length, 1);
  assert.equal(results.filter((result) => result.status === 409).length, 1);
  assert.equal(
    await prisma.activityCompletion.count({ where: { userId: user.id } }),
    1
  );
});

test("the same Idempotency-Key in parallel is applied once", { skip }, async (t) => {
  const prisma = getPrisma();
  const user = await withUser(t);

  await openCurrent(user.id, { gachaConfig: GACHA_CONFIG });

  const session = await currentSessionView(user.id);
  const activityId = session.activities[0].activityId;
  const results = await Promise.all([
    completeActivity(
      user.id,
      { activityId, actionId: "same-key" },
      { gachaConfig: GACHA_CONFIG }
    ),
    completeActivity(
      user.id,
      { activityId, actionId: "same-key" },
      { gachaConfig: GACHA_CONFIG }
    )
  ]);

  assert.ok(results.every((result) => result.completion?.id));
  assert.equal(
    await prisma.activityCompletion.count({ where: { userId: user.id } }),
    1
  );

  const terrarium = await prisma.terrarium.findFirst({
    where: { userId: user.id, status: "active" }
  });

  assert.equal(terrarium.formationStep, 1);
});

test("two accounts stay isolated", { skip }, async (t) => {
  const prisma = getPrisma();
  const alice = await withUser(t);
  const bob = await withUser(t);

  const aliceTerrarium = await openCurrent(alice.id, {
    gachaConfig: GACHA_CONFIG
  });
  const bobTerrarium = await openCurrent(bob.id, { gachaConfig: GACHA_CONFIG });

  assert.notEqual(aliceTerrarium.terrarium.id, bobTerrarium.terrarium.id);
  assert.equal(
    (await getCurrent(alice.id)).terrarium.id,
    aliceTerrarium.terrarium.id
  );
  assert.equal((await getCurrent(bob.id)).terrarium.id, bobTerrarium.terrarium.id);

  const aliceSession = await currentSessionView(alice.id);
  const completion = await completeActivity(
    alice.id,
    {
      activityId: aliceSession.activities[0].activityId,
      actionId: "alice-1"
    },
    { gachaConfig: GACHA_CONFIG }
  );

  assert.ok(completion.completion);

  // Bob's Terrarium and history must not change because Alice completed one.
  assert.equal((await getCurrent(bob.id)).terrarium.formationStep, 0);
  assert.equal((await getArchive(alice.id)).items.length, 0);
  assert.equal((await getArchive(bob.id)).items.length, 0);
  assert.equal((await getCollection(alice.id)).pity.totalPulls, 1);
  assert.equal((await getCollection(bob.id)).pity.totalPulls, 1);

  const bobSession = await currentSessionView(bob.id);
  const bobCompletion = await completeActivity(
    bob.id,
    {
      activityId: bobSession.activities[0].activityId,
      actionId: "bob-1"
    },
    { gachaConfig: GACHA_CONFIG }
  );

  assert.ok(bobCompletion.completion);
  assert.equal(
    await prisma.activityCompletion.count({ where: { userId: alice.id } }),
    1
  );
  assert.equal(
    await prisma.activityCompletion.count({ where: { userId: bob.id } }),
    1
  );
});
