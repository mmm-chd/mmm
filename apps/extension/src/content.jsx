import { createRoot } from "react-dom/client";
import { useCallback, useEffect, useRef, useState } from "react";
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
  const [offline, setOffline] = useState(() => !navigator.onLine);
  const [notice, setNotice] = useState(null);
  const stateRef = useRef(null);
  const dismissedRef = useRef(new Set());

  // A dismissed notice stays hidden for this page session, even if the same
  // failure repeats.
  const showNotice = useCallback((next) => {
    const key = `${next.title}|${next.detail ?? ""}`;

    if (dismissedRef.current.has(key)) return;

    setNotice({ ...next, key });
  }, []);

  const dismissNotice = useCallback(() => {
    setNotice((current) => {
      if (current?.key) dismissedRef.current.add(current.key);

      return null;
    });
  }, []);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    // Errors wait for an explicit dismiss; transient info clears itself.
    if (!notice || notice.error) return undefined;

    const timer = setTimeout(
      () => setNotice(null),
      notice.persistent ? 60_000 : 4000
    );

    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    function handleConnection() {
      setOffline(!navigator.onLine);
    }

    window.addEventListener("online", handleConnection);
    window.addEventListener("offline", handleConnection);

    return () => {
      window.removeEventListener("online", handleConnection);
      window.removeEventListener("offline", handleConnection);
    };
  }, []);

  const running = state?.work.state === WORK_STATE.WORKING;
  const widgetOpen = state?.view.mode === "expanded";

  function refreshConfig() {
    syncConfig().then((result) => {
      if (result === "invalid") {
        showNotice({
          title: "Sync needs attention",
          detail: "The server sent an invalid configuration.",
          error: true
        });
      } else if (result === "unavailable") {
        showNotice({
          title: "No internet connection",
          detail: "Using the last saved settings.",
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
          setOffline(true);
          showNotice({
            title: "No internet connection",
            persistent: true,
            error: true
          });
        }

        if (message.snapshot) {
          setOffline(false);
          setNotice(null);
          setNow(Date.now());
        }

        return;
      }

      if (message.type === "TERRARIUM_NOTICE") {
        showNotice({
          title: message.title || "Terrarium",
          detail: message.detail,
          error: false
        });
      }
    }

    chrome.runtime.onMessage.addListener(handleMessage);

    return () => chrome.runtime.onMessage.removeListener(handleMessage);
  }, []);

  useEffect(() => {
    if (!state || state.work.state !== WORK_STATE.WORKING) return;

    const endAt = workdayEnd(now, state.pomodoro.endTime, state.config.timezone);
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
      setOffline(true);
      showNotice({
        title: "No internet connection",
        persistent: true
      });
      return local();
    }

    if (result?.queued) {
      setOffline(true);
      showNotice({
        title: "No internet connection",
        detail: "Action queued and sent when you are back online.",
        error: true
      });
      return local();
    }

    if (result?.conflict) {
      showNotice({ title: "Updated from another source" });
      return result;
    }

    if (result?.auth === false) {
      showNotice({
        title: "Session expired",
        detail: "Sign in again from the extension popup.",
        error: true
      });
      return result;
    }

    if (result?.ok === false) {
      showNotice({
        title: "Action failed",
        detail: result.error || "Unable to complete the action.",
        error: true
      });
      return result;
    }

    setNotice(null);
    setOffline(false);
    setNow(Date.now());
    return result;
  }

  if (!state || !auth) return null;

  return (
    <>
      <App
        state={state}
        now={now}
        offline={offline}
        actions={{
          commitHeight: (height) => setView({ height }),
          commitSlide: (slide) => setView({ slide }),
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
      {notice ? <NoticeDialog notice={notice} onDismiss={dismissNotice} /> : null}
    </>
  );
}

function NoticeDialog({ notice, onDismiss }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onDismiss();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onDismiss]);

  return (
    <div
      className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-[16px]"
      onClick={onDismiss}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-label="Terrarium notice"
        onClick={(event) => event.stopPropagation()}
        className={`terrarium-dialog w-[min(420px,100%)] rounded-[16px] border bg-[var(--color-paper-raised)] p-[16px] text-center shadow-2xl ${
          notice.error ? "border-[var(--color-danger)]" : "border-[var(--color-secondary)]"
        }`}
      >
        <p
          className={`text-[13px] font-medium ${
            notice.error ? "text-[var(--color-danger)]" : "text-[var(--color-primary-hover)]"
          }`}
        >
          {notice.title}
        </p>
        {notice.detail ? (
          <p className="mt-[4px] text-[11px] leading-relaxed text-[var(--color-secondary)]">
            {notice.detail}
          </p>
        ) : null}
        <button
          type="button"
          autoFocus
          onClick={onDismiss}
          className="mt-[12px] rounded-[8px] border border-[var(--color-secondary)] bg-[var(--color-paper)] px-[12px] py-[4px] text-[11px] font-medium text-[var(--color-primary-hover)] transition-opacity duration-[120ms] hover:opacity-80"
        >
          Close
        </button>
      </div>
    </div>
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
