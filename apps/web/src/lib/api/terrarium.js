
import { apiRequest } from "./client.js";

const BASE_PATH = "/api/pomodoro";

export function getTerrariumSnapshot(token) {
  return apiRequest(`${BASE_PATH}/snapshot`, { token });
}

export function applyTerrariumCommand(
  { actionId, expectedRevision, type, payload = {} },
  token
) {
  return apiRequest(`${BASE_PATH}/commands`, {
    method: "POST",
    token,
    body: {
      actionId,
      expectedRevision,
      type,
      payload,
    },
  });
}

export function updateTerrariumConfig(
  config,
  token
) {
  return apiRequest(`${BASE_PATH}/config`, {
    method: "PUT",
    token,
    body: config,
  });
}
