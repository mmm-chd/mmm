const MONTH_NAMES = Object.freeze([
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
]);

/**
 * "2026-12" -> "Desember 2026". Anything unrecognized is returned as-is.
 * @param {string} month
 */
export function formatMonth(month) {
  const match = /^(\d{4})-(\d{2})$/.exec(String(month));
  if (!match) return String(month);
  const name = MONTH_NAMES[Number(match[2]) - 1];
  return name ? `${name} ${match[1]}` : String(month);
}