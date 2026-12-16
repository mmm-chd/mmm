import { randomUUID } from "node:crypto";
import {
  RUNTIME_PHASE,
  RUNTIME_STATE,
  workdayEndAt,
  workdayStartAt
} from "@techcom/shared";

export const COMMAND_TYPES = ["start", "end", "addSets", "extendWorkday"];

const TYPES = new Set(COMMAND_TYPES);
const MINUTE = 60 * 1000;
const MAX_TOTAL_SETS = 24;
const MAX_ACTION_ID_LENGTH = 200;

export function parseCommand(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return invalidCommand(400);
  }

  const actionId = typeof body.actionId === "string" ? body.actionId.trim() : "";
  const expectedRevision = Number(body.expectedRevision);
  const payload = body.payload;

  if (!actionId || actionId.length > MAX_ACTION_ID_LENGTH) {
    return invalidCommand(400);
  }

  if (!Number.isInteger(expectedRevision) || expectedRevision < 1) {
    return invalidCommand(400);
  }

  if (typeof body.type !== "string") return invalidCommand(400);

  if (
    payload !== undefined &&
    payload !== null &&
    (typeof payload !== "object" || Array.isArray(payload))
  ) {
    return invalidCommand(400);
  }

  if (!TYPES.has(body.type)) return invalidCommand(422);

  const values = payload ?? {};

  if (body.type === "addSets") {
    const sets = Number(values.sets);

    if (sets !== 1 && sets !== 3) return invalidCommand(422);

    return {
      command: { actionId, expectedRevision, type: body.type, payload: { sets } },
      error: null
    };
  }

  if (body.type === "extendWorkday") {
    const minutes = Number(values.minutes);

    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 720) {
      return invalidCommand(422);
    }

    return {
      command: {
        actionId,
        expectedRevision,
        type: body.type,
        payload: { minutes }
      },
      error: null
    };
  }

  return {
    command: { actionId, expectedRevision, type: body.type, payload: {} },
    error: null
  };
}

function invalidCommand(status) {
  return { command: null, error: { status, message: "Invalid command." } };
}

function resolveWorkdayEnd(runtime, config, now) {
  if (runtime.workdayEndsAt !== null && runtime.workdayEndsAt > now) {
    return runtime.workdayEndsAt;
  }

  return workdayEndAt(now, config.endTime, config.timezone);
}

function phaseEndAt(now, workdayEndsAt, config) {
  return Math.min(now + config.workMinutes * MINUTE, workdayEndsAt);
}

export function applyCommand({ config, runtime, command, now }) {
  if (command.type === "start") {
    if (runtime.state === RUNTIME_STATE.WORKING) {
      return { conflict: "Session already running." };
    }

    const startAt = workdayStartAt(now, config.startTime, config.timezone);

    if (startAt !== null && now < startAt) {
      return { conflict: "Workday has not started." };
    }

    const workdayEndsAt = resolveWorkdayEnd(runtime, config, now);

    if (workdayEndsAt === null || now >= workdayEndsAt) {
      return { conflict: "Workday has ended." };
    }

    return {
      runtime: {
        ...runtime,
        state: RUNTIME_STATE.WORKING,
        sessionId: randomUUID(),
        phase: RUNTIME_PHASE.FOCUS,
        setIndex: 1,
        totalSets: config.workSets,
        startedAt: now,
        phaseStartedAt: now,
        phaseEndsAt: phaseEndAt(now, workdayEndsAt, config),
        workdayEndsAt,
        cycleCompletedAt: null,
        endedAt: null,
        endedReason: null
      }
    };
  }

  if (command.type === "end") {
    if (runtime.state !== RUNTIME_STATE.WORKING) {
      return { conflict: "No running session." };
    }

    return {
      runtime: {
        ...runtime,
        state: RUNTIME_STATE.ENDED,
        phase: null,
        phaseStartedAt: null,
        phaseEndsAt: null,
        endedAt: now,
        endedReason: "manual"
      }
    };
  }

  if (command.type === "addSets") {
    if (runtime.state !== RUNTIME_STATE.WORKING || runtime.phase !== null) {
      return { conflict: "Add sets is only available after the cycle completes." };
    }

    const workdayEndsAt = resolveWorkdayEnd(runtime, config, now);

    if (workdayEndsAt === null || now >= workdayEndsAt) {
      return { conflict: "Workday has ended." };
    }

    const totalSets = Math.min(
      MAX_TOTAL_SETS,
      runtime.totalSets + command.payload.sets
    );

    if (totalSets === runtime.totalSets) {
      return { conflict: "Set limit reached." };
    }

    return {
      runtime: {
        ...runtime,
        totalSets,
        phase: RUNTIME_PHASE.FOCUS,
        setIndex: runtime.setIndex + 1,
        startedAt: now,
        phaseStartedAt: now,
        phaseEndsAt: phaseEndAt(now, workdayEndsAt, config),
        workdayEndsAt,
        cycleCompletedAt: null
      }
    };
  }

  if (command.type === "extendWorkday") {
    const workdayEndsAt = resolveWorkdayEnd(runtime, config, now);

    if (workdayEndsAt === null || now >= workdayEndsAt) {
      return { conflict: "Workday has ended." };
    }

    const extendedEndsAt = workdayEndsAt + command.payload.minutes * MINUTE;

    return {
      runtime: {
        ...runtime,
        workdayEndsAt: extendedEndsAt,
        phaseEndsAt:
          runtime.phaseEndsAt === workdayEndsAt
            ? extendedEndsAt
            : runtime.phaseEndsAt
      }
    };
  }

  return { conflict: "Unknown command." };
}
