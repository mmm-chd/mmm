import {
  MESSAGE_SOURCE,
  MESSAGE_TYPE,
  isWorkStateMessage
} from "@techcom/shared";

// shortcut: only the local web app is bridged; add the production origin before release
const WEB_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000"];

const WEB_SOURCE = "terrarium-web";
const READY_TYPE = "TERRARIUM_READY";

let lastSent = "";

function isWebTerrarium() {
  return WEB_ORIGINS.includes(window.location.origin);
}

export function publishWorkState(work) {
  if (!work || !isWebTerrarium()) return;

  const payload = {
    source: MESSAGE_SOURCE,
    type: MESSAGE_TYPE.WORK_STATE,
    state: work.state,
    sessionId: work.sessionId ?? "",
    endedAt: work.endedAt ?? undefined,
    focusSessions: work.focusSessions
  };

  if (!isWorkStateMessage(payload)) return;

  const serialized = JSON.stringify(payload);

  if (serialized === lastSent) return;

  lastSent = serialized;
  window.postMessage(payload, window.location.origin);
}

export function onWebReady(getWork) {
  function handle(event) {
    if (event.source !== window) return;
    if (event.origin !== window.location.origin) return;
    if (!isWebTerrarium()) return;
    if (event.data?.source !== WEB_SOURCE) return;
    if (event.data?.type !== READY_TYPE) return;

    lastSent = "";
    publishWorkState(getWork());
  }

  window.addEventListener("message", handle);

  return () => window.removeEventListener("message", handle);
}
