import { getPrisma } from "../../lib/prisma.js";

export function transaction(work) {
  return getPrisma().$transaction(work);
}

export async function ensureTerrarium(userId, tx = getPrisma()) {
  let [config, runtime] = await Promise.all([
    tx.terrariumConfig.findUnique({ where: { userId } }),
    tx.terrariumRuntime.findUnique({ where: { userId } })
  ]);

  if (!config || !runtime) {
    [config, runtime] = await Promise.all([
      config ??
        tx.terrariumConfig.upsert({
          where: { userId },
          update: {},
          create: { userId }
        }),
      runtime ??
        tx.terrariumRuntime.upsert({
          where: { userId },
          update: {},
          create: { userId }
        })
    ]);
  }

  return { config, runtime };
}

export function findConfig(userId, tx = getPrisma()) {
  return tx.terrariumConfig.findUnique({ where: { userId } });
}

export function findRuntime(userId, tx = getPrisma()) {
  return tx.terrariumRuntime.findUnique({ where: { userId } });
}

export function updateConfig(userId, expectedRevision, data, tx = getPrisma()) {
  return tx.terrariumConfig.updateMany({
    where: { userId, revision: expectedRevision },
    data
  });
}

export function findAction(userId, actionId, tx = getPrisma()) {
  return tx.terrariumAction.findUnique({
    where: { userId_actionId: { userId, actionId } }
  });
}

export function createAction(data, tx = getPrisma()) {
  return tx.terrariumAction.create({ data });
}

export function updateRuntime(
  userId,
  expectedRevision,
  data,
  tx = getPrisma()
) {
  return tx.terrariumRuntime.updateMany({
    where: { userId, revision: expectedRevision },
    data
  });
}
