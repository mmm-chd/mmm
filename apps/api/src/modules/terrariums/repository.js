import { getPrisma } from "../../lib/prisma.js";

export function transaction(work, options) {
  return getPrisma().$transaction(work, options);
}

export function findActive(userId, tx = getPrisma()) {
  return tx.terrarium.findFirst({
    where: { userId, status: "active" }
  });
}

export function findArchive(
  userId,
  { take = 20, cursorId } = {},
  tx = getPrisma()
) {
  return tx.terrarium.findMany({
    where: { userId, status: "completed" },
    orderBy: [{ completedAt: "desc" }, { id: "desc" }],
    take,
    ...(cursorId ? { cursor: { id: cursorId }, skip: 1 } : {})
  });
}

export function createTerrarium(data, tx = getPrisma()) {
  return tx.terrarium.create({ data });
}

export function updateActive(id, userId, data, tx = getPrisma()) {
  return tx.terrarium.updateMany({
    where: { id, userId, status: "active" },
    data
  });
}

export function countActiveByBiome(biomeId, tx = getPrisma()) {
  return tx.terrarium.count({ where: { biomeId, status: "active" } });
}

export function deleteByBiome(biomeId, tx = getPrisma()) {
  return tx.terrarium.deleteMany({ where: { biomeId } });
}

export function findPity(userId, tx = getPrisma()) {
  return tx.biomePityState.findUnique({ where: { userId } });
}

export function savePity(userId, data, tx = getPrisma()) {
  return tx.biomePityState.upsert({
    where: { userId },
    update: data,
    create: { userId, ...data }
  });
}

export function findAssignments(userId, tx = getPrisma()) {
  return tx.biomeAssignment.findMany({
    where: { userId },
    select: { biomeId: true }
  });
}

export function createAssignment(data, tx = getPrisma()) {
  return tx.biomeAssignment.create({ data });
}

export function createGachaRoll(data, tx = getPrisma()) {
  return tx.gachaRoll.create({ data });
}
