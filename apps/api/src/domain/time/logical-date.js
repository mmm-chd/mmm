// Logical workday date shared by the API. The Extension and Website no longer
// decide it themselves once they consume the API.

export const DEFAULT_TIME_ZONE = "Asia/Jakarta";
export const LOGICAL_DAY_RESET_HOUR = 4;

function toTimestamp(now) {
  const value = now instanceof Date ? now.getTime() : Number(now);

  if (!Number.isFinite(value)) {
    throw new TypeError("now must be a valid timestamp.");
  }

  return value;
}

function assertResetHour(resetHour) {
  if (
    !Number.isInteger(resetHour) ||
    resetHour < 0 ||
    resetHour > 23
  ) {
    throw new TypeError("resetHour must be an integer between 0 and 23.");
  }

  return resetHour;
}

function assertTimeZone(timeZone) {
  if (typeof timeZone !== "string" || timeZone.trim() === "") {
    throw new TypeError("timeZone must be an IANA timezone.");
  }

  try {
    new Intl.DateTimeFormat("en-US", { timeZone }).format();
  } catch {
    throw new TypeError(`Unknown timezone: ${timeZone}.`);
  }

  return timeZone;
}

/**
 * Calendar date of the logical day, "YYYY-MM-DD".
 * A timestamp before `resetHour` belongs to the previous day.
 */
export function logicalDateKey(
  now = Date.now(),
  {
    timeZone = DEFAULT_TIME_ZONE,
    resetHour = LOGICAL_DAY_RESET_HOUR
  } = {}
) {
  const zone = assertTimeZone(timeZone);
  const hour = assertResetHour(resetHour);
  const shifted = new Date(toTimestamp(now) - hour * 60 * 60 * 1000);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(shifted);
  const values = {};

  for (const part of parts) {
    if (part.type !== "literal") values[part.type] = part.value;
  }

  return `${values.year}-${values.month}-${values.day}`;
}

/**
 * The same logical day as a Date at UTC midnight, ready for a `DATE` column.
 */
export function logicalDate(now = Date.now(), options) {
  const [year, month, day] = logicalDateKey(now, options)
    .split("-")
    .map(Number);

  return new Date(Date.UTC(year, month - 1, day));
}
