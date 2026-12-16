import { WORK_STATE } from "@techcom/shared";
import {
  DEFAULT_CONFIG,
  isValidConfig,
  sanitizeConfig
} from "./pomodoro.js";
import { loadState, setConfig } from "./state.js";
import { fetchRemoteConfig } from "./terrarium-api.js";

const CONFIG_KEYS = [
  "workMinutes",
  "breakMinutes",
  "workSets",
  "breakSets",
  "startTime",
  "endTime"
];

function sameConfig(a, b) {
  return CONFIG_KEYS.every((key) => a?.[key] === b?.[key]);
}

export async function syncConfig(now = Date.now()) {
  const state = await loadState();

  if (state.work.state === WORK_STATE.WORKING) {
    return "locked";
  }

  const { auth, config, error } = await fetchRemoteConfig();

  if (!auth) {
    if (sameConfig(state.config, DEFAULT_CONFIG)) return "default";

    const updated = await setConfig(DEFAULT_CONFIG, now);
    return updated ? "default" : "locked";
  }

  if (error?.retryable) {
    return "unavailable";
  }

  if (!isValidConfig(config)) {
    return "invalid";
  }

  const normalized = sanitizeConfig(config);

  if (sameConfig(state.config, normalized)) return "unchanged";

  const updated = await setConfig(normalized, now);
  return updated ? "updated" : "locked";
}
