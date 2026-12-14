import { createRoot } from "react-dom/client";
import { useEffect, useRef, useState } from "react";
import { WORK_STATE } from "@techcom/shared";
import App from "./App";
import { onWebReady, publishWorkState } from "./bridge";
import { loadAuth, onAuthChange } from "./auth.js";
import { syncConfig } from "./config-sync.js";
import {
  addTask,
  deleteTask,
  endSession,
  loadState,
  onStateChange,
  setView,
  startSession,
  syncPomodoro,
  toggleTask,
  updateTask
} from "./state";
import {
  requestTerrariumSync,
  sendTerrariumCommand
} from "./terrarium-api.js";
import { workdayEnd } from "./pomodoro.js";
import cssText from "./styles.css?inline";

const HOST_ID = "terrarium-extension-root";

function nextMode(current) {
  return current === "expanded" ? "minimized" : "expanded";
}

function Overlay() {
  const [state, setState] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const [auth, setAuth] = useState(undefined);
  const [notice, setNotice] = useState(null);
  const stateRef = useRef(null);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    if (!notice) return;

    const timer = setTimeout(
      () => setNotice(null),
      notice.persistent ? 60_000 : 4000
    );

    return () => clearTimeout(timer);
  }, [notice]);

  const running = state?.work.state === WORK_STATE.WORKING;
  const widgetOpen = state?.view.mode === "expanded";

  function refreshConfig() {
    syncConfig().then((result) => {
      if (result === "invalid") {
        setNotice({
          message: "Invalid configuration from the server.",
          error: true
        });
      } else if (result === "unavailable") {
        setNotice({
          message: "Sync unavailable. Using the last configuration.",
          persistent: true,
          error: true
        });
      }
    });
  }

  useEffect(() => {
    const stopState = onStateChange(setState);
    const stopAuth = onAuthChange((next) => {
      setAuth(next);
      refreshConfig();
    });

    function handleVisible() {
      if (document.visibilityState !== "visible") return;

      setNow(Date.now());
      syncPomodoro();
      // visibility is the fallback when the service worker is asleep
      refreshConfig();
    }

    document.addEventListener("visibilitychange", handleVisible);
    loadAuth().then(setAuth);
    requestTerrariumSync();
    loadState().then((current) => {
      setState((previous) => previous ?? current);
      syncPomodoro();
      refreshConfig();
    });

    return () => {
      stopState();
      stopAuth();
      document.removeEventListener("visibilitychange", handleVisible);
    };
  }, []);

  useEffect(() => {
    if (!auth || (!running && !widgetOpen)) return;

    setNow(Date.now());

    const tick = setInterval(() => setNow(Date.now()), 1000);

    return () => clearInterval(tick);
  }, [auth, running, widgetOpen]);

  useEffect(() => {
    function handleMessage(message) {
      if (message.type === "TOGGLE_TERRARIUM") {
        loadAuth().then((auth) => {
          if (!auth) return;

          loadState().then((current) =>
            setView({ mode: nextMode(current.view.mode) })
          );
        });
        return;
      }

      if (message.type === "OPEN_TERRARIUM") {
        loadAuth().then((auth) => {
          if (auth) setView({ mode: "expanded" });
        });
        return;
      }

      if (message.type === "TERRARIUM_SNAPSHOT") {
        if (message.auth === false) setAuth(null);

        if (message.error?.retryable) {
          setNotice({
            message: "Sync unavailable. Timer continues locally.",
            persistent: true,
            error: true
          });
        }

        if (message.snapshot) {
          setNotice(null);
          setNow(Date.now());
        }
      }
    }

    chrome.runtime.onMessage.addListener(handleMessage);

    return () => chrome.runtime.onMessage.removeListener(handleMessage);
  }, []);

  useEffect(() => {
    if (!state || state.work.state !== WORK_STATE.WORKING) return;

    const endAt = workdayEnd(now, state.pomodoro.endTime);
    const phaseDue = state.pomodoro.endsAt !== null && now >= state.pomodoro.endsAt;
    const dayDue = endAt !== null && now >= endAt;

    if (phaseDue || dayDue) syncPomodoro();
  }, [state, now]);

  useEffect(() => {
    if (state) publishWorkState(state.work);
  }, [state?.work.state]);

  useEffect(() => onWebReady(() => stateRef.current?.work), []);

  async function runCommand(type, local) {
    if (!auth) return local();

    const result = await sendTerrariumCommand(type);

    if (result?.offline) {
      setNotice({
        message: "Offline. Using the local timer.",
        persistent: true
      });
      return local();
    }

    if (result?.queued) {
      setNotice({
        message: "Sync unavailable. Action queued.",
        persistent: true,
        error: true
      });
      return local();
    }

    if (result?.conflict) {
      setNotice({ message: "Updated from another source." });
      return result;
    }

    if (result?.auth === false) {
      setNotice({ message: "Session expired. Sign in again.", error: true });
      return result;
    }

    if (result?.ok === false) {
      setNotice({
        message: result.error || "Unable to apply the action.",
        error: true
      });
      return result;
    }

    setNotice(null);
    setNow(Date.now());
    return result;
  }

  if (!state || !auth) return null;

  return (
    <App
      state={state}
      now={now}
      notice={notice}
      actions={{
        commitHeight: (height) => setView({ height }),
        expand: () => setView({ mode: "expanded" }),
        minimize: () => setView({ mode: "minimized" }),
        start: () => runCommand("start", startSession),
        end: () => runCommand("end", endSession),
        addTask,
        updateTask,
        deleteTask,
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
