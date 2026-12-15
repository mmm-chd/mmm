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

// Public snapshot fields only; database ids and bookkeeping stay internal.
const CONFIG_FIELDS = [
  "workMinutes",
  "breakMinutes",
  "workSets",
  "breakSets",
  "startTime",
  "endTime",
  "timezone",
  "revision"
];

const RUNTIME_FIELDS = [
  "state",
  "phase",
  "sessionId",
  "setIndex",
  "totalSets",
  "startedAt",
  "phaseStartedAt",
  "phaseEndsAt",
  "workdayEndsAt",
  "focusSessions",
  "cycleCompletedAt",
  "endedAt",
  "endedReason",
  "revision"
];

function publicFields(source, fields) {
  const result = {};

  for (const field of fields) result[field] = source?.[field] ?? null;

  return result;
}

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

function toDate(value) {
  if (value === null || value === undefined) return null;

  const date = value instanceof Date ? value : new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

export function toStoredRuntime(runtime) {
  const data = { ...runtime };

  for (const field of RUNTIME_TIMESTAMPS) {
    data[field] = toDate(data[field]);
  }

  return data;
}

export function deriveTerrarium({ config, runtime, now = Date.now() }) {
  const derived = deriveRuntime({ config, runtime, now });

  return {
    derived,
    snapshot: {
      config: publicFields(config, CONFIG_FIELDS),
      runtime: publicFields(toApiRuntime(runtime, derived), RUNTIME_FIELDS),
      serverTime: serverTime(now)
    }
  };
}

export function createSnapshot({ config, runtime, now = Date.now() }) {
  return deriveTerrarium({ config, runtime, now }).snapshot;
}

export async function ensureTerrarium(userId, prisma = getPrisma()) {
  const config = await prisma.terrariumConfig.upsert({
    where: { userId },
    update: {},
    create: { userId }
  });
  const runtime = await prisma.terrariumRuntime.upsert({
    where: { userId },
    update: {},
    create: { userId }
  });

  return { config, runtime };
}

export async function loadSnapshot(userId, now = Date.now()) {
  const prisma = getPrisma();
  const [config, runtime] = await Promise.all([
    prisma.terrariumConfig.findUnique({ where: { userId } }),
    prisma.terrariumRuntime.findUnique({ where: { userId } })
  ]);

  return createSnapshot({ config, runtime, now });
}
