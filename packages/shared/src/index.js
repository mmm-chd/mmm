export * from "./runtime.js";

export const MESSAGE_SOURCE = "terrarium-ext";

export const MESSAGE_TYPE = {
  WORK_STATE: "WORK_STATE"
};

export const WORK_STATE = {
  IDLE: "idle",
  WORKING: "working",
  ENDED: "ended"
};

export function isWorkStateMessage(message) {
  if (!message || typeof message !== "object") {
    return false;
  }

  if (message.source !== MESSAGE_SOURCE) {
    return false;
  }

  if (message.type !== MESSAGE_TYPE.WORK_STATE) {
    return false;
  }

  if (!Object.values(WORK_STATE).includes(message.state)) {
    return false;
  }

  if (typeof message.sessionId !== "string") {
    return false;
  }

  if (
    message.endedAt !== undefined &&
    typeof message.endedAt !== "number"
  ) {
    return false;
  }

  if (
    message.focusSessions !== undefined &&
    typeof message.focusSessions !== "number"
  ) {
    return false;
  }

  return true;
}
