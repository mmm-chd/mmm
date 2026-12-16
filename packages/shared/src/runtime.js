export const RUNTIME_STATE = {
  IDLE: "idle",
  WORKING: "working",
  ENDED: "ended"
};

export const RUNTIME_PHASE = {
  FOCUS: "focus",
  BREAK: "break"
};

const STATES = new Set(Object.values(RUNTIME_STATE));
const PHASES = new Set(Object.values(RUNTIME_PHASE));
const MAX_PHASE_STEPS = 100;
const MINUTE = 60 * 1000;

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toEpochMs(value) {
  if (value === null || value === undefined || value === "") return null;

  if (value instanceof Date) {
    const time = value.getTime();
    return Number.isFinite(time) ? time : null;
  }

  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "") return null;

    const numeric = Number(trimmed);
    if (Number.isFinite(numeric)) return numeric;

    const parsed = Date.parse(trimmed);
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}

function positiveInteger(value, fallback) {
  const number = Math.trunc(Number(value));
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

function nonNegativeInteger(value, fallback) {
  const number = Math.trunc(Number(value));
  return Number.isFinite(number) && number >= 0 ? number : fallback;
}

function parseTime(value) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(String(value ?? "").trim());
  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (hours > 23 || minutes > 59) return null;

  return { hours, minutes };
}

export function normalizePhase(value) {
  if (value === "work") return RUNTIME_PHASE.FOCUS;
  return PHASES.has(value) ? value : null;
}

function localTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

function datePartsInTimeZone(timestamp, timeZone) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  const parts = {};

  for (const part of formatter.formatToParts(new Date(timestamp))) {
    if (part.type !== "literal") parts[part.type] = Number(part.value);
  }

  return { year: parts.year, month: parts.month, day: parts.day };
}

function timeZoneOffsetMs(timestamp, timeZone) {
  const seconds = Math.floor(timestamp / 1000) * 1000;
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  });
  const parts = {};

  for (const part of formatter.formatToParts(new Date(seconds))) {
    if (part.type !== "literal") parts[part.type] = Number(part.value);
  }

  return (
    Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second
    ) - seconds
  );
}

function zonedTimeToTimestamp({ year, month, day, hours, minutes }, timeZone) {
  const target = Date.UTC(year, month - 1, day, hours, minutes, 0, 0);
  let guess = target;

  // Two passes settle the UTC offset even when the day crosses a DST change.
  for (let step = 0; step < 2; step += 1) {
    guess = target - timeZoneOffsetMs(guess, timeZone);
  }

  return guess;
}

function workdayBoundaryAt(now, clock, timeZone) {
  const nowMs = toEpochMs(now);
  const time = parseTime(clock);

  if (nowMs === null || time === null) return null;

  const zone = timeZone || localTimeZone();

  try {
    return zonedTimeToTimestamp(
      { ...datePartsInTimeZone(nowMs, zone), ...time },
      zone
    );
  } catch {
    return null;
  }
}

export function workdayStartAt(now, startTime, timeZone) {
  return workdayBoundaryAt(now, startTime, timeZone);
}

export function workdayEndAt(now, endTime, timeZone) {
  return workdayBoundaryAt(now, endTime, timeZone);
}

export function nextPhase({ phase, setIndex, totalSets } = {}) {
  const current = normalizePhase(phase);
  const index = Math.max(1, Math.trunc(Number(setIndex) || 1));
  const total = Math.max(1, Math.trunc(Number(totalSets) || 1));

  if (current === RUNTIME_PHASE.FOCUS) {
    return { phase: RUNTIME_PHASE.BREAK, setIndex: index };
  }

  if (current === RUNTIME_PHASE.BREAK && index < total) {
    return { phase: RUNTIME_PHASE.FOCUS, setIndex: index + 1 };
  }

  return null;
}

export function remainingMs(endsAt, now = Date.now()) {
  const end = toEpochMs(endsAt);
  const current = toEpochMs(now);

  if (end === null || current === null) return 0;

  return Math.max(0, end - current);
}

export function serverTime(now = Date.now()) {
  return new Date(toEpochMs(now) ?? Date.now()).toISOString();
}

function normalizeConfig(config) {
  const source = isPlainObject(config) ? config : {};

  return {
    workMinutes: positiveInteger(source.workMinutes, 25),
    breakMinutes: positiveInteger(source.breakMinutes, 5),
    workSets: positiveInteger(source.workSets, 4),
    endTime: typeof source.endTime === "string" ? source.endTime : "17:00",
    timezone:
      typeof source.timezone === "string" && source.timezone.trim() !== ""
        ? source.timezone
        : undefined
  };
}

function normalizeRuntime(runtime, config) {
  const source = isPlainObject(runtime) ? runtime : {};
  const state = STATES.has(source.state) ? source.state : RUNTIME_STATE.IDLE;
  const active = state === RUNTIME_STATE.WORKING;

  return {
    state,
    phase: active ? normalizePhase(source.phase) : null,
    sessionId:
      typeof source.sessionId === "string" && source.sessionId !== ""
        ? source.sessionId
        : null,
    setIndex: positiveInteger(source.setIndex, 1),
    totalSets: positiveInteger(source.totalSets, config.workSets),
    startedAt: toEpochMs(source.startedAt),
    phaseStartedAt: active ? toEpochMs(source.phaseStartedAt) : null,
    phaseEndsAt: active ? toEpochMs(source.phaseEndsAt) : null,
    workdayEndsAt: toEpochMs(source.workdayEndsAt),
    focusSessions: nonNegativeInteger(source.focusSessions, 0),
    cycleCompletedAt: toEpochMs(source.cycleCompletedAt),
    endedAt: toEpochMs(source.endedAt),
    endedReason:
      source.endedReason === "manual" || source.endedReason === "workday"
        ? source.endedReason
        : null,
    revision: nonNegativeInteger(source.revision, 0)
  };
}

function phaseDurationMs(phase, config) {
  if (phase === RUNTIME_PHASE.FOCUS) return config.workMinutes * MINUTE;
  if (phase === RUNTIME_PHASE.BREAK) return config.breakMinutes * MINUTE;
  return 0;
}

function endForWorkday(runtime, workdayEndsAt) {
  return {
    ...runtime,
    state: RUNTIME_STATE.ENDED,
    phase: null,
    phaseStartedAt: null,
    phaseEndsAt: null,
    endedAt: workdayEndsAt,
    endedReason: "workday",
    workdayEndsAt
  };
}

export function deriveRuntime({ config, runtime, now = Date.now() } = {}) {
  const normalizedConfig = normalizeConfig(config);
  const nowMs = toEpochMs(now) ?? Date.now();
  let result = normalizeRuntime(runtime, normalizedConfig);

  if (result.state !== RUNTIME_STATE.WORKING) return result;

  const anchor = result.startedAt ?? result.phaseStartedAt ?? nowMs;
  const workdayEndsAt =
    result.workdayEndsAt ??
    workdayEndAt(anchor, normalizedConfig.endTime, normalizedConfig.timezone);

  result.workdayEndsAt = workdayEndsAt;

  if (workdayEndsAt !== null && nowMs >= workdayEndsAt) {
    return endForWorkday(result, workdayEndsAt);
  }

  if (!result.phase) return result;

  if (result.phaseEndsAt === null && result.phaseStartedAt !== null) {
    result.phaseEndsAt =
      result.phaseStartedAt + phaseDurationMs(result.phase, normalizedConfig);
  }

  if (
    result.phaseEndsAt !== null &&
    workdayEndsAt !== null &&
    result.phaseEndsAt > workdayEndsAt
  ) {
    result.phaseEndsAt = workdayEndsAt;
  }

  for (let step = 0; step < MAX_PHASE_STEPS; step += 1) {
    if (result.phaseEndsAt === null || nowMs < result.phaseEndsAt) break;

    const endedAt = result.phaseEndsAt;
    const next = nextPhase(result);

    if (result.phase === RUNTIME_PHASE.FOCUS) {
      result.focusSessions += 1;
    }

    if (!next) {
      result = {
        ...result,
        phase: null,
        phaseStartedAt: null,
        phaseEndsAt: null,
        cycleCompletedAt: endedAt
      };
      break;
    }

    result = { ...result, ...next, phaseStartedAt: endedAt };
    const planned = endedAt + phaseDurationMs(next.phase, normalizedConfig);
    result.phaseEndsAt =
      workdayEndsAt === null ? planned : Math.min(planned, workdayEndsAt);
  }

  if (workdayEndsAt !== null && nowMs >= workdayEndsAt) {
    return endForWorkday(result, workdayEndsAt);
  }

  return result;
}
