import { workdayEndAt, workdayStartAt } from "@techcom/shared";

export const DEFAULT_CONFIG = {
  workMinutes: 25,
  breakMinutes: 5,
  workSets: 4,
  breakSets: 4,
  startTime: "09:00",
  endTime: "17:00",
  timezone: "Asia/Jakarta"
};

const MINUTES = 60 * 1000;
const LAST_MINUTE = 23 * 60 + 59;

function validTimeZone(value) {
  if (typeof value !== "string" || value.trim() === "") return null;

  const timezone = value.trim();

  try {
    new Intl.DateTimeFormat("en-US", { timeZone: timezone }).format();
    return timezone;
  } catch {
    return null;
  }
}

function toInt(value, fallback) {
  const number = Number(value);

  return Number.isFinite(number) ? Math.trunc(number) : fallback;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function parseTime(value) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(String(value ?? "").trim());

  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (hours > 23 || minutes > 59) return null;

  return hours * 60 + minutes;
}

function atMinutes(now, totalMinutes) {
  const date = new Date(now);

  date.setHours(Math.floor(totalMinutes / 60), totalMinutes % 60, 0, 0);

  return date.getTime();
}

export function isValidConfig(raw) {
  if (!raw || typeof raw !== "object") return false;

  const workMinutes = Number(raw.workMinutes);
  const breakMinutes = Number(raw.breakMinutes);
  const workSets = Number(raw.workSets);
  const startMinutes = parseTime(raw.startTime);
  const endMinutes = parseTime(raw.endTime);

  return (
    Number.isInteger(workMinutes) &&
    workMinutes >= 1 &&
    workMinutes <= 180 &&
    Number.isInteger(breakMinutes) &&
    breakMinutes >= 1 &&
    breakMinutes <= 60 &&
    Number.isInteger(workSets) &&
    workSets >= 1 &&
    workSets <= 24 &&
    startMinutes !== null &&
    endMinutes !== null &&
    endMinutes > startMinutes
  );
}

export function sanitizeConfig(raw) {
  const source = raw && typeof raw === "object" ? raw : {};

  const workSets = clamp(toInt(source.workSets, DEFAULT_CONFIG.workSets), 1, 24);

  const startMinutes =
    parseTime(source.startTime) ?? parseTime(DEFAULT_CONFIG.startTime) ?? 0;

  let endMinutes =
    parseTime(source.endTime) ?? parseTime(DEFAULT_CONFIG.endTime) ?? 0;

  if (endMinutes <= startMinutes) {
    const fallbackEnd = parseTime(DEFAULT_CONFIG.endTime) ?? 0;

    endMinutes = fallbackEnd > startMinutes ? fallbackEnd : LAST_MINUTE;
  }

  return {
    workMinutes: clamp(
      toInt(source.workMinutes, DEFAULT_CONFIG.workMinutes),
      1,
      180
    ),
    breakMinutes: clamp(
      toInt(source.breakMinutes, DEFAULT_CONFIG.breakMinutes),
      1,
      60
    ),
    workSets,
    // one set = work + break, so the counts always match
    breakSets: workSets,
    startTime: formatTime(startMinutes),
    endTime: formatTime(endMinutes),
    timezone: validTimeZone(source.timezone) ?? DEFAULT_CONFIG.timezone
  };
}

export function extendEndTime(endTime, minutes = 30) {
  const parsed = parseTime(endTime) ?? parseTime(DEFAULT_CONFIG.endTime) ?? 0;

  return formatTime(clamp(parsed + minutes, 0, LAST_MINUTE));
}

export function phaseDurationMs(phase, session) {
  if (phase === "work") return session.workMinutes * MINUTES;
  if (phase === "break") return session.breakMinutes * MINUTES;

  return 0;
}

export function workdayEnd(now, endTime, timeZone) {
  const endMinutes = parseTime(endTime);

  if (endMinutes === null) return null;

  // The account timezone wins over the browser timezone when both are known.
  if (timeZone) return workdayEndAt(now, endTime, timeZone);

  return atMinutes(now, endMinutes);
}

export function isWorkdayOver(now, endTime, timeZone) {
  const endAt = workdayEnd(now, endTime, timeZone);

  return endAt !== null && now >= endAt;
}

export function isBeforeWorkday(now, startTime, timeZone) {
  const startMinutes = parseTime(startTime);

  if (startMinutes === null) return false;

  if (timeZone) {
    const startAt = workdayStartAt(now, startTime, timeZone);

    return startAt !== null && now < startAt;
  }

  const date = new Date(now);

  return date.getHours() * 60 + date.getMinutes() < startMinutes;
}

export function nextStep(session) {
  const phase = session?.phase;
  const setIndex = session?.setIndex;
  const totalSets = session?.totalSets ?? 0;

  if (phase === "work") {
    return { phase: "break", setIndex };
  }

  if (phase === "break") {
    return setIndex < totalSets
      ? { phase: "work", setIndex: setIndex + 1 }
      : null;
  }

  return null;
}

export function remainingMs(session, now) {
  if (!session?.endsAt) return 0;

  return Math.max(0, session.endsAt - now);
}

export function clampPhaseEnd(startedAt, durationMs, endTime, timeZone) {
  const planned = startedAt + durationMs;

  // shortcut: phases are same-day, so the end time is resolved on the start date
  const end = workdayEnd(startedAt, endTime, timeZone);

  return end === null ? planned : Math.min(planned, end);
}

export function isCycleDone(session) {
  return !session?.phase || nextStep(session) === null;
}

export function localDateKey(now = Date.now(), timeZone = DEFAULT_CONFIG.timezone) {
  const date = new Date(now);
  const zone = validTimeZone(timeZone);

  if (!zone) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
      date.getDate()
    ).padStart(2, "0")}`;
  }

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const values = {};

  for (const part of parts) {
    if (part.type !== "literal") values[part.type] = part.value;
  }

  return `${values.year}-${values.month}-${values.day}`;
}

export function completionKey(sessionId, totalSets) {
  return `${sessionId ?? "none"}:${totalSets}`;
}
