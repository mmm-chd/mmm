import { deriveRuntime, serverTime } from "@techcom/shared";
import { getPrisma } from "./prisma.js";

const RUNTIME_TIMESTAMPS = [
  "startedAt",
  "phaseStartedAt",
  "phaseEndsAt",
  "workdayEndsAt",
  "cycleCompletedAt",
  "endedAt"
];

function toIso(value) {
  if (value === null || value === undefined) return null;

  const date = value instanceof Date ? value : new Date(value);

  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function toApiRuntime(stored, derived) {
  const runtime = { ...stored, ...derived };

  for (const field of RUNTIME_TIMESTAMPS) {
    runtime[field] = toIso(runtime[field]);
  }

  return runtime;
}

export function createSnapshot({ config, runtime, now = Date.now() }) {
  const derived = deriveRuntime({ config, runtime, now });

  return {
    config,
    runtime: toApiRuntime(runtime, derived),
    serverTime: serverTime(now)
  };
}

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
