
import { getActivity } from "@/config/activities";
import { canComplete } from "@/domain/daily-cap";
import { applyCompletion } from "@/domain/growth";
import { rolloverIfNeeded } from "@/domain/rollover";
import { logicalDay, monthKey } from "@/domain/time";
import { createInitialState } from "@/storage/schema";

export const NOTE_MAX_LENGTH = 140;
export const PLACEHOLDER_MONTH = "0000-00";

const JAR_SHAPE_IDS = ["round", "horizontal"];

export const ACTION = Object.freeze({
  HYDRATE: "HYDRATE",
  COMPLETE_ACTIVITY: "COMPLETE_ACTIVITY",
  SYNC_TIME: "SYNC_TIME",
  SELECT_JAR_SHAPE: "SELECT_JAR_SHAPE",
});

export function createInitialReducerState() {
  return {
    hydrated: false,
    isDemo: false,
    day: null,
    data: createInitialState(PLACEHOLDER_MONTH),
  };
}

export const hydrate = ({ data, isDemo, now, seed = 0 }) => ({
  type: ACTION.HYDRATE,
  data,
  isDemo,
  now,
  seed,
});

export const completeActivity = ({
  id,
  activityId,
  sessionId,
  note,
  now,
  seed = 0,
}) => ({
  type: ACTION.COMPLETE_ACTIVITY,
  id,
  activityId,
  sessionId,
  note,
  now,
  seed,
});

export const syncTime = (now, seed = 0) => ({
  type: ACTION.SYNC_TIME,
  now,
  seed,
});

export const selectJarShape = (shapeId) => ({
  type: ACTION.SELECT_JAR_SHAPE,
  shapeId,
});

const isNonEmptyString = (v) => typeof v === "string" && v.length > 0;

function cleanNote(note) {
  if (typeof note !== "string") return undefined;
  const trimmed = note.trim().slice(0, NOTE_MAX_LENGTH);
  return trimmed.length > 0 ? trimmed : undefined;
}

export function terrariumReducer(state, action) {
  switch (action.type) {
    case ACTION.HYDRATE: {
      const data = rolloverIfNeeded(
        action.data,
        monthKey(action.now),
        action.seed
      );

      return {
        hydrated: true,
        isDemo: action.isDemo,
        day: logicalDay(action.now),
        data,
      };
    }

    case ACTION.SYNC_TIME: {
      if (!state.hydrated) return state;

      const day = logicalDay(action.now);
      const data = rolloverIfNeeded(
        state.data,
        monthKey(action.now),
        action.seed
      );

      if (day === state.day && data === state.data) return state;

      return { ...state, day, data };
    }

    case ACTION.SELECT_JAR_SHAPE: {
      if (!state.hydrated) return state;
      if (!JAR_SHAPE_IDS.includes(action.shapeId)) return state;

      const jar = state.data.jar;

      // Shape can only be selected before building starts.
      if ((jar.buildStep ?? 0) > 0 || (jar.plants?.length ?? 0) > 0) {
        return state;
      }

      if (jar.shapeId === action.shapeId) return state;

      return {
        ...state,
        data: {
          ...state.data,
          jar: {
            ...jar,
            shapeId: action.shapeId,
          },
        },
      };
    }

    case ACTION.COMPLETE_ACTIVITY: {
      if (!state.hydrated) return state;
      if (!isNonEmptyString(action.id) || !isNonEmptyString(action.sessionId)) {
        return state;
      }

      const activity = getActivity(action.activityId);
      if (!activity) return state;

      const day = logicalDay(action.now);
      const rolled = rolloverIfNeeded(
        state.data,
        monthKey(action.now),
        action.seed
      );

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
