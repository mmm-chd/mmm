import { getPrisma } from "./prisma.js";

export async function ensureTerrarium(userId) {
  const prisma = getPrisma();
  const [config, runtime] = await Promise.all([
    prisma.terrariumConfig.upsert({
      where: { userId },
      update: {},
      create: { userId }
    }),
    prisma.terrariumRuntime.upsert({
      where: { userId },
      update: {},
      create: { userId }
    })
  ]);

  return { config, runtime };
}
