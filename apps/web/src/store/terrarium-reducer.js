import { getActivity } from "@/config/activities";
import { canComplete } from "@/domain/daily-cap";
import { applyCompletion } from "@/domain/growth";
import { rolloverIfNeeded } from "@/domain/rollover";
import { logicalDay, monthKey } from "@/domain/time";
import { createInitialState } from "@/storage/schema";

export const NOTE_MAX_LENGTH = 140;

/** Placeholder until real data is loaded. Never shown: components wait for `hydrated`. */
export const PLACEHOLDER_MONTH = "0000-00";

export const ACTION = Object.freeze({
  HYDRATE: "HYDRATE",
  COMPLETE_ACTIVITY: "COMPLETE_ACTIVITY",
  SYNC_TIME: "SYNC_TIME",
});

/**
 * @typedef {Object} TerrariumState
 * @property {boolean} hydrated  false until data is loaded on the client
 * @property {boolean} isDemo    demo data is in memory only and never saved
 * @property {string | null} day logical day "YYYY-MM-DD", null before hydration
 * @property {import("@/domain/types").PersistedState} data
 */

/** @returns {TerrariumState} */
export function createInitialReducerState() {
  return {
    hydrated: false,
    isDemo: false,
    day: null,
    data: createInitialState(PLACEHOLDER_MONTH),
  };
}

export const hydrate = ({ data, isDemo, now }) => ({ type: ACTION.HYDRATE, data, isDemo, now });

export const completeActivity = ({ id, activityId, sessionId, note, now }) => ({
  type: ACTION.COMPLETE_ACTIVITY,
  id,
  activityId,
  sessionId,
  note,
  now,
});

export const syncTime = (now) => ({ type: ACTION.SYNC_TIME, now });

const isNonEmptyString = (v) => typeof v === "string" && v.length > 0;

function cleanNote(note) {
  if (typeof note !== "string") return undefined;
  const trimmed = note.trim().slice(0, NOTE_MAX_LENGTH);
  return trimmed.length > 0 ? trimmed : undefined;
}

/**
 * @param {TerrariumState} state
 * @param {{ type: string } & Record<string, any>} action
 * @returns {TerrariumState}
 */
export function terrariumReducer(state, action) {
  switch (action.type) {
    case ACTION.HYDRATE: {
      const data = rolloverIfNeeded(action.data, monthKey(action.now));
      return { hydrated: true, isDemo: action.isDemo, day: logicalDay(action.now), data };
    }

    case ACTION.SYNC_TIME: {
      if (!state.hydrated) return state;
      const day = logicalDay(action.now);
      const data = rolloverIfNeeded(state.data, monthKey(action.now));
      if (day === state.day && data === state.data) return state;
      return { ...state, day, data };
    }

    case ACTION.COMPLETE_ACTIVITY: {
      if (!state.hydrated) return state;
      if (!isNonEmptyString(action.id) || !isNonEmptyString(action.sessionId)) return state;

      const activity = getActivity(action.activityId);
      if (!activity) return state;

      const day = logicalDay(action.now);
      const rolled = rolloverIfNeeded(state.data, monthKey(action.now));
      if (!canComplete(rolled.completions, day, activity.id)) return state;

      const note = cleanNote(action.note);
      const completion = {
        id: action.id,
        date: day,
        sessionId: action.sessionId,
        activityId: activity.id,
        kind: activity.kind,
        ...(note ? { note } : {}),
      };

      return {
        ...state,
        day,
        data: {
          ...rolled,
          completions: [...rolled.completions, completion],
          jar: applyCompletion(rolled.jar, completion),
        },
      };
    }

    default:
      return state;
  }
}