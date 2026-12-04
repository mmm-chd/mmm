const STATES = Object.values(WORK_STATE);

const isPlainObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
const isOptionalNumber = (v) => v === undefined || (typeof v === "number" && Number.isFinite(v));

/** @param {unknown} data */
export function isWorkStateMessage(data) {
  return (
    isPlainObject(data) &&
    data.source === MESSAGE_SOURCE &&
    data.type === MESSAGE_TYPE.WORK_STATE &&
    STATES.includes(data.state) &&
    typeof data.sessionId === "string" &&
    data.sessionId.length > 0 &&
    isOptionalNumber(data.endedAt) &&
    isOptionalNumber(data.focusSessions)
  );
}