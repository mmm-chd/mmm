import { DAILY_CAP } from "@/config/growth";

/** @param {import("@/domain/types").Completion[]} completions @param {string} day */
export function completionsForDay(completions, day) {
  return completions.filter((c) => c.date === day);
}

export function isCapReached(completions, day, cap = DAILY_CAP) {
  return completionsForDay(completions, day).length >= cap;
}

export function remainingForDay(completions, day, cap = DAILY_CAP) {
  return Math.max(0, cap - completionsForDay(completions, day).length);
}

export function isActivityDone(completions, day, activityId) {
  return completionsForDay(completions, day).some((c) => c.activityId === activityId);
}

export function canComplete(completions, day, activityId, cap = DAILY_CAP) {
  return !isCapReached(completions, day, cap) && !isActivityDone(completions, day, activityId);
}