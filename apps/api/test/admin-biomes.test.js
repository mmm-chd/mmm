import test from "node:test";
import assert from "node:assert/strict";
import { isAdmin } from "../src/modules/auth/session.js";
import { deleteBiomeData } from "../src/modules/terrariums/service.js";

function createFakeRepository(rows = []) {
  const terrariums = rows.map((row) => ({ ...row }));

  return {
    terrariums,
    transaction: (work) => work(undefined),
    countActiveByBiome: async (biomeId) =>
      terrariums.filter(
        (row) => row.biomeId === biomeId && row.status === "active"
      ).length,
    deleteByBiome: async (biomeId) => {
      const before = terrariums.length;

      for (let index = terrariums.length - 1; index >= 0; index -= 1) {
        if (terrariums[index].biomeId === biomeId) terrariums.splice(index, 1);
      }

      return { count: before - terrariums.length };
    }
  };
}

test("isAdmin only accepts the admin role", () => {
  assert.equal(isAdmin({ user: { role: "admin" } }), true);
  assert.equal(isAdmin({ user: { role: "user" } }), false);
  assert.equal(isAdmin({}), false);
  assert.equal(isAdmin(null), false);
});

test("deleteBiomeData removes every Terrarium of the biome", async () => {
  const repository = createFakeRepository([
    { id: "a", biomeId: "tropical", status: "completed" },
    { id: "b", biomeId: "tropical", status: "completed" },
    { id: "c", biomeId: "forest", status: "active" }
  ]);
  const result = await deleteBiomeData("tropical", { repository });

  assert.deepEqual(result, { deleted: 2, forced: false });
  assert.deepEqual(
    repository.terrariums.map((row) => row.id),
    ["c"]
  );
});

test("deleteBiomeData refuses active Terrariums without force", async () => {
  const repository = createFakeRepository([
    { id: "a", biomeId: "tropical", status: "active" }
  ]);
  const result = await deleteBiomeData("tropical", { repository });

  assert.equal(result.status, 409);
  assert.equal(result.active, 1);
  assert.equal(repository.terrariums.length, 1);
});

test("deleteBiomeData force deletes active Terrariums", async () => {
  const repository = createFakeRepository([
    { id: "a", biomeId: "tropical", status: "active" }
  ]);
  const result = await deleteBiomeData("tropical", {
    force: true,
    repository
  });

  assert.deepEqual(result, { deleted: 1, forced: true });
  assert.equal(repository.terrariums.length, 0);
});

test("deleteBiomeData reports missing data and invalid ids", async () => {
  const repository = createFakeRepository([]);

  assert.equal((await deleteBiomeData("desert", { repository })).status, 404);
  assert.equal((await deleteBiomeData("", { repository })).status, 400);
  assert.equal((await deleteBiomeData(undefined, { repository })).status, 400);
});
