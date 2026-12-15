import { getPrisma } from "../../lib/prisma.js";

export function groupAssignments(userId, tx = getPrisma()) {
  return tx.biomeAssignment.groupBy({
    by: ["biomeId"],
    where: { userId },
    _count: { _all: true },
    _min: { createdAt: true }
  });
}

export function findPity(userId, tx = getPrisma()) {
  return tx.biomePityState.findUnique({ where: { userId } });
}
