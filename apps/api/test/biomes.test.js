import test from "node:test";
import assert from "node:assert/strict";
import { getCollection, listBiomes } from "../src/modules/biomes/service.js";

const USER = "user-1";

test("listBiomes returns the static catalog without user data", () => {
  const items = listBiomes();

  assert.deepEqual(
    items.map((item) => item.id),
    ["forest", "tropical"]
  );
  assert.equal(items[0].elements.length, 19);
  assert.equal(items[0].elements[0].type, "growth");
  assert.equal(items[1].elements.length, 19);
  assert.equal("userId" in items[0], false);
});

test("getCollection summarizes assignments and pity", async () => {
  const repository = {
    groupAssignments: async (userId) => {
      assert.equal(userId, USER);

      return [
        {
          biomeId: "forest",
          _count: { _all: 2 },
          _min: { createdAt: new Date("2026-12-01T00:00:00.000Z") }
        },
        {
          biomeId: "desert",
          _count: { _all: 1 },
          _min: { createdAt: new Date("2026-12-10T00:00:00.000Z") }
        }
      ];
    },
    findPity: async () => ({ pullsSinceNew: 4, totalPulls: 7 })
  };

  const collection = await getCollection(USER, { repository });

  assert.deepEqual(collection.items, [
    {
      biomeId: "forest",
      obtainedCount: 2,
      firstObtainedAt: new Date("2026-12-01T00:00:00.000Z")
    },
    {
      biomeId: "desert",
      obtainedCount: 1,
      firstObtainedAt: new Date("2026-12-10T00:00:00.000Z")
    }
  ]);
  assert.deepEqual(collection.pity, { pullsSinceNew: 4, totalPulls: 7 });
});

test("getCollection works before any gacha", async () => {
  const repository = {
    groupAssignments: async () => [],
    findPity: async () => null
  };
  const collection = await getCollection(USER, { repository });

  assert.deepEqual(collection.items, []);
  assert.deepEqual(collection.pity, { pullsSinceNew: 0, totalPulls: 0 });
});
