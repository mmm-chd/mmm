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

export function normalizeConfig(raw) {
  const source = raw && typeof raw === "object" ? raw : {};

  const workMinutes = integer(source.workMinutes, 1, 180);
  const breakMinutes = integer(source.breakMinutes, 1, 60);
  const workSets = integer(source.workSets, 1, 24);
  const startMinutes = parseTime(source.startTime);
  const endMinutes = parseTime(source.endTime);

  if (
    workMinutes === null ||
    breakMinutes === null ||
    workSets === null ||
    startMinutes === null ||
    endMinutes === null ||
    endMinutes <= startMinutes
  ) {
    return null;
  }

  return {
    workMinutes,
    breakMinutes,
    workSets,
    breakSets: workSets,
    startTime: formatTime(startMinutes),
    endTime: formatTime(endMinutes)
  };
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
