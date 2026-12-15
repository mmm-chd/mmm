
export const DEFAULT_POMODORO_CONFIG = Object.freeze({
  focusMinutes: 25,
  breakMinutes: 10,
  totalSets: 4,
});

export const POMODORO_LIMITS = Object.freeze({
  minFocusMinutes: 1,
  maxFocusMinutes: 180,
  minBreakMinutes: 1,
  maxBreakMinutes: 60,
  minSets: 1,
  maxSets: 12,
});

export function validatePomodoroConfig(config) {
  const {
    focusMinutes,
    breakMinutes,
    totalSets,
  } = config;

  return (
    Number.isInteger(focusMinutes) &&
    focusMinutes >= POMODORO_LIMITS.minFocusMinutes &&
    focusMinutes <= POMODORO_LIMITS.maxFocusMinutes &&
    Number.isInteger(breakMinutes) &&
    breakMinutes >= POMODORO_LIMITS.minBreakMinutes &&
    breakMinutes <= POMODORO_LIMITS.maxBreakMinutes &&
    Number.isInteger(totalSets) &&
    totalSets >= POMODORO_LIMITS.minSets &&
    totalSets <= POMODORO_LIMITS.maxSets
  );
}
