import { WORK_STATE } from "@techcom/shared";
import { extendEndTime, localDateKey, workdayEnd } from "./pomodoro.js";

export function currentEndTime(state, now) {
  const extra =
    state.workday.date === localDateKey(now, state.config.timezone)
      ? state.workday.extraMinutes
      : 0;

  return extra > 0
    ? extendEndTime(state.config.endTime, extra)
    : state.config.endTime;
}

export function workdayEndForState(state, now) {
  return workdayEnd(now, currentEndTime(state, now), state.config.timezone);
}

export function alarmSchedule(state, now) {
  const endAt = workdayEndForState(state, now);
  const warningAt =
    endAt !== null &&
    state.notices.workdayWarningDate !== localDateKey(now, state.config.timezone)
      ? Math.max(now + 1000, endAt - 15 * 60 * 1000)
      : null;
  const phaseAt =
    state.work.state === WORK_STATE.WORKING &&
    state.pomodoro.endsAt !== null &&
    state.pomodoro.endsAt > now
      ? state.pomodoro.endsAt
      : null;

  return { endAt, warningAt, phaseAt };
}
