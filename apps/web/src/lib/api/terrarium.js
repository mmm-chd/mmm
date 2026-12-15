
import { apiRequest } from "./client.js";

const BASE_PATH = "/api/terrarium";

export function getTerrariumSnapshot(token) {
  return apiRequest(BASE_PATH, { token });
}

export function applyTerrariumCommand(
  { actionId, expectedRevision, type, payload = {} },
  token
) {
  return apiRequest(`${BASE_PATH}/command`, {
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
