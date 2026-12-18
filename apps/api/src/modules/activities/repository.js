import { getPrisma } from "../../lib/prisma.js";

export function transaction(work) {
  return getPrisma().$transaction(work);
}

export function findCompletion(userId, actionId, tx = getPrisma()) {
  return tx.activityCompletion.findUnique({
    where: { userId_actionId: { userId, actionId } }
  });
}

export function createCompletion(data, tx = getPrisma()) {
  return tx.activityCompletion.create({ data });
}
