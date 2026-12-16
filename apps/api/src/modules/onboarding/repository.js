import { getPrisma } from "../../lib/prisma.js";

export function findPreference(userId, tx = getPrisma()) {
  return tx.userPreference.findUnique({ where: { userId } });
}

export function savePreference(userId, data, tx = getPrisma()) {
  return tx.userPreference.upsert({
    where: { userId },
    update: data,
    create: { userId, ...data }
  });
}
