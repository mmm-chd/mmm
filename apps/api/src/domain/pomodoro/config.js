export const DEFAULT_CONFIG = {
  workMinutes: 25,
  breakMinutes: 5,
  workSets: 4,
  breakSets: 4,
  startTime: "09:00",
  endTime: "17:00"
};

function parseTime(value) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(String(value ?? "").trim());

  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (hours > 23 || minutes > 59) return null;

  return hours * 60 + minutes;
}

function formatTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function integer(value, min, max) {
  const number = Number(value);

  return Number.isInteger(number) && number >= min && number <= max
    ? number
    : null;
}

export function parseConfigPayload(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return invalidConfig(400, "Invalid configuration payload.");
  }

  for (const field of [
    "workMinutes",
    "breakMinutes",
    "workSets",
    "startTime",
    "endTime"
  ]) {
    if (raw[field] === undefined) {
      return invalidConfig(400, "All Pomodoro settings are required.");
    }
  }

  if (
    typeof raw.workMinutes !== "number" ||
    typeof raw.breakMinutes !== "number" ||
    typeof raw.workSets !== "number" ||
    typeof raw.startTime !== "string" ||
    typeof raw.endTime !== "string"
  ) {
    return invalidConfig(400, "Pomodoro settings have invalid types.");
  }

  const workMinutes = integer(raw.workMinutes, 1, 180);
  const breakMinutes = integer(raw.breakMinutes, 1, 60);
  const workSets = integer(raw.workSets, 1, 24);
  const startMinutes = parseTime(raw.startTime);
  const endMinutes = parseTime(raw.endTime);

  if (workMinutes === null || breakMinutes === null || workSets === null) {
    return invalidConfig(422, "Pomodoro settings are out of range.");
  }

  if (startMinutes === null || endMinutes === null) {
    return invalidConfig(422, "Start and end time must use HH:MM.");
  }

  if (endMinutes <= startMinutes) {
    return invalidConfig(422, "End time must be after start time.");
  }

  return {
    config: {
      workMinutes,
      breakMinutes,
      workSets,
      breakSets: workSets,
      startTime: formatTime(startMinutes),
      endTime: formatTime(endMinutes)
    },
    error: null
  };
}

function invalidConfig(status, message = "Invalid configuration.") {
  return { config: null, error: { status, message } };
}

export function normalizeConfig(raw) {
  const { config, error } = parseConfigPayload(raw);

  return error ? null : config;
}

export function normalizeTimezone(value, fallback = "Asia/Jakarta") {
  if (value === undefined) return fallback;
  if (typeof value !== "string" || value.trim() === "") return null;

  const timezone = value.trim();

  try {
    new Intl.DateTimeFormat("en-US", { timeZone: timezone }).format();
    return timezone;
  } catch {
    return null;
  }
}

export function normalizeExpectedRevision(value) {
  if (value === undefined) return undefined;

  const revision = Number(value);

  return Number.isInteger(revision) && revision >= 1 ? revision : null;
}

export function createDefaultConfig() {
  return { ...DEFAULT_CONFIG };
}
