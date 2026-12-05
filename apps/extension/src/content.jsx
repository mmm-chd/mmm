import { createRoot } from "react-dom/client";
import { useEffect, useRef, useState } from "react";
import { WORK_STATE } from "@techcom/shared";
import App from "./App";
import { onWebReady, publishWorkState } from "./bridge";
import {
  completePomodoro,
  dueAt,
  endWorkIfDue,
  loadState,
  onStateChange,
  setView,
  toggleTask,
  transitionWork
} from "./state";
import cssText from "./styles.css?inline";

const HOST_ID = "terrarium-extension-root";

function nextMode(current) {
  if (current === "hidden") return "sheet";
  if (current === "sheet") return "rail";
  return "hidden";
}

function Overlay() {
  const [state, setState] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const handledDue = useRef(null);
  const stateRef = useRef(null);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const running =
    Boolean(state?.pomodoro.startedAt) ||
    state?.work.state === WORK_STATE.WORKING;

  useEffect(() => {
    loadState().then(setState);

    const stop = onStateChange(setState);

    function handleVisible() {
      if (document.visibilityState !== "visible") return;

      setNow(Date.now());
      endWorkIfDue();
    }

    document.addEventListener("visibilitychange", handleVisible);
    endWorkIfDue();

    return () => {
      stop();
      document.removeEventListener("visibilitychange", handleVisible);
    };
  }, []);

  useEffect(() => {
    if (!running) return;

    setNow(Date.now());

    const tick = setInterval(() => setNow(Date.now()), 1000);

    return () => clearInterval(tick);
  }, [running]);

  useEffect(() => {
    function handleMessage(message) {
      if (message.type !== "TOGGLE_TERRARIUM") return;

      loadState().then((current) =>
        setView({ mode: nextMode(current.view.mode) })
      );
    }

    chrome.runtime.onMessage.addListener(handleMessage);

    return () => chrome.runtime.onMessage.removeListener(handleMessage);
  }, []);

  useEffect(() => {
    if (!state || state.work.state !== WORK_STATE.WORKING) return;

    const due = dueAt(state.schedule.endTime, state.work.startedAt);

    if (!due || now < due || handledDue.current === due) return;

    handledDue.current = due;
    endWorkIfDue();
  }, [state, now]);

  useEffect(() => {
    const { startedAt, durationMs } = state?.pomodoro ?? {};

    if (!startedAt || now - startedAt < durationMs) return;

    completePomodoro(startedAt);
  }, [state, now]);

  useEffect(() => {
    if (state) publishWorkState(state.work);
  }, [state?.work.state]);

  useEffect(() => onWebReady(() => stateRef.current?.work), []);

  if (!state) return null;

  return (
    <App
      state={state}
      now={now}
      actions={{
        commitHeight: (height) => setView({ height }),
        expand: () => setView({ mode: "sheet" }),
        collapse: () => setView({ mode: "rail" }),
        start: () => transitionWork(WORK_STATE.WORKING),
        end: () => transitionWork(WORK_STATE.ENDED),
        more: () => transitionWork(WORK_STATE.WORKING),
        toggleTask
      }}
    />
  );
}

function mount() {
  if (!document.documentElement) return null;

  try {
    const existing = document.getElementById(HOST_ID);

    if (existing && existing.shadowRoot?.childElementCount) {
      return existing;
    }

    if (existing) {
      existing.remove();
    }

    const host = document.createElement("div");

    host.id = HOST_ID;

    host.style.cssText = `
      position: fixed;
      right: 0;
      bottom: 0;
      width: min(100vw, clamp(360px, 32vw, 560px));
      height: 100dvh;
      z-index: 2147483647;
      pointer-events: none;
    `;

    const shadow = host.attachShadow({ mode: "open" });

    const style = document.createElement("style");
    style.textContent = cssText;

    const appRoot = document.createElement("div");
    appRoot.style.cssText = "width:100%;height:100%;";

    shadow.append(style, appRoot);
    document.documentElement.appendChild(host);

    createRoot(appRoot).render(<Overlay />);

    return host;
  } catch (error) {
    console.debug("Terrarium: overlay unavailable on this page", error);
    return null;
  }
}

mount();
