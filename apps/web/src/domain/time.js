import { DAY_RESET_HOUR } from "@/config/growth";

const pad = (n) => String(n).padStart(2, "0");

/**
 * Logical day as "YYYY-MM-DD" in local time.
 * Times before `resetHour` count as the previous day.
 * @param {Date} date
 * @param {number} [resetHour]
 */
export function logicalDay(date, resetHour = DAY_RESET_HOUR) {
  const shifted = new Date(date.getTime() - resetHour * 60 * 60 * 1000);
  return `${shifted.getFullYear()}-${pad(shifted.getMonth() + 1)}-${pad(shifted.getDate())}`;
}

/**
 * Month key as "YYYY-MM", based on the logical day.
 * @param {Date} date
 * @param {number} [resetHour]
 */
export function monthKey(date, resetHour = DAY_RESET_HOUR) {
  return logicalDay(date, resetHour).slice(0, 7);
}