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
  updateTask,
} from "./state";
import { Application, Container, Graphics } from "pixi.js";
import {
  requestTerrariumRefresh,
  requestTerrariumSync,
  sendTerrariumCommand,
} from "./terrarium-api.js";
import { workdayEnd } from "./pomodoro.js";
import cssText from "./styles.css?inline";

const HOST_ID = "terrarium-extension-root";
const HESPER_URL = "https://hesper-space.vercel.app/";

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
    // Workday ended dialog stays visible until explicitly dismissed.
    if (!notice || notice.error || notice.workdayEnded) {
      return undefined;
    }

    const timer = setTimeout(
      () => setNotice(null),
      notice.persistent ? 60_000 : 4000,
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
  const clockNow = now + (state?.clockOffsetMs ?? 0);

  function refreshConfig() {
    syncConfig().then((result) => {
      if (result === "invalid") {
        showNotice({
          title: "Sync needs attention",
          detail: "The server sent an invalid configuration.",
          error: true,
        });
      } else if (result === "unavailable") {
        showNotice({
          title: "No internet connection",
          detail: "Using the last saved settings.",
          error: true,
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
      syncPomodoro(Date.now() + (stateRef.current?.clockOffsetMs ?? 0));
      // visibility/online is the fallback when the service worker is asleep
      requestTerrariumRefresh();
    }

    function handleOnline() {
      requestTerrariumRefresh();
    }

    document.addEventListener("visibilitychange", handleVisible);
    window.addEventListener("online", handleOnline);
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
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  useEffect(() => {
    if (!auth || (!running && !widgetOpen)) return;

    setNow(Date.now());

    const tick = setInterval(() => setNow(Date.now()), 1000);
    const refresh = setInterval(() => {
      if (document.visibilityState === "visible") requestTerrariumRefresh();
    }, 12_000);

    return () => {
      clearInterval(tick);
      clearInterval(refresh);
    };
  }, [auth, running, widgetOpen]);

  useEffect(() => {
    function handleMessage(message) {
      if (message.type === "TOGGLE_TERRARIUM") {
        loadAuth().then((auth) => {
          if (!auth) return;

          loadState().then((current) =>
            setView({ mode: nextMode(current.view.mode) }),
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
            error: true,
          });
        }

        if (message.snapshot) {
          setOffline(false);

          setNotice((current) => (current?.workdayEnded ? current : null));

          setNow(Date.now());
        }

        if (message.type === "TERRARIUM_WORKDAY_ENDED") {
          setNotice({
            title: "WORKDAY COMPLETE!",
            detail:
              "Your workday has ended. Time to enjoy your own little world.",
            error: false,
            persistent: true,
            workdayEnded: true,
          });

          return;
        }

        return;
      }

      if (message.type === "TERRARIUM_NOTICE") {
        showNotice({
          title: message.title || "Terrarium",
          detail: message.detail,
          error: false,
        });
      }
    }

    chrome.runtime.onMessage.addListener(handleMessage);

    return () => chrome.runtime.onMessage.removeListener(handleMessage);
  }, []);

  useEffect(() => {
    if (!state || state.work.state !== WORK_STATE.WORKING) return;

    const endAt = workdayEnd(
      clockNow,
      state.pomodoro.endTime,
      state.config.timezone,
    );
    const phaseDue =
      state.pomodoro.endsAt !== null && clockNow >= state.pomodoro.endsAt;
    const dayDue = endAt !== null && clockNow >= endAt;

    if (phaseDue || dayDue) {
      syncPomodoro(clockNow);
      requestTerrariumRefresh();
    }
  }, [state, clockNow]);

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
        persistent: true,
      });
      return local();
    }

    if (result?.queued) {
      setOffline(true);
      showNotice({
        title: "No internet connection",
        detail: "Action queued and sent when you are back online.",
        error: true,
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
        error: true,
      });
      return result;
    }

    if (result?.ok === false) {
      showNotice({
        title: "Action failed",
        detail: result.error || "Unable to complete the action.",
        error: true,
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
        now={clockNow}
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
          toggleTask,
        }}
      />
      {notice ? (
        <NoticeDialog notice={notice} onDismiss={dismissNotice} />
      ) : null}
    </>
  );
}

function NoticeDialog({ notice, onDismiss }) {
  const canvasHostRef = useRef(null);

  useEffect(() => {
    let app;
    let observer;
    let disposed = false;

    async function initialize() {
      const host = canvasHostRef.current;
      if (!host) return;

      app = new Application();

      await app.init({
        width: host.clientWidth,
        height: host.clientHeight,
        backgroundAlpha: 0,
        antialias: false,
        resolution: 1,
        autoDensity: false,
        roundPixels: true,
        preference: "webgl",
      });

      if (disposed) {
        app.destroy(true);
        return;
      }

      app.canvas.style.width = "100%";
      app.canvas.style.height = "100%";
      app.canvas.style.position = "absolute";
      app.canvas.style.inset = "0";
      app.canvas.style.imageRendering = "pixelated";
      app.canvas.style.pointerEvents = "none";

      host.appendChild(app.canvas);

      const graphics = new Graphics();
      app.stage.addChild(graphics);

      const rect = (x, y, w, h, color) => {
        graphics
          .rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
          .fill(color);
      };

      function draw() {
        const w = Math.floor(host.clientWidth);
        const h = Math.floor(host.clientHeight);

        if (!w || !h) return;

        app.renderer.resize(w, h);
        graphics.clear();

        // Drop shadow
        rect(8, 8, w - 8, h - 8, 0x251810);

        // Outer frame
        rect(0, 0, w - 8, h - 8, 0x302016);

        // Wooden frame
        rect(5, 5, w - 18, h - 18, 0x704027);
        rect(9, 9, w - 26, h - 26, 0x9b5b32);
        rect(13, 13, w - 34, h - 34, 0x58321f);

        // Main orange panel
        rect(19, 19, w - 46, h - 46, 0xed922d);

        // Header
        rect(19, 19, w - 46, 45, 0x713e20);
        rect(19, 60, w - 46, 4, 0x452719);

        // Header highlight
        rect(24, 23, w - 56, 3, 0xb66a36);

        // Pixel corners
        rect(0, 0, 17, 5, 0x302016);
        rect(0, 0, 5, 17, 0x302016);
        rect(w - 25, 0, 17, 5, 0x302016);
        rect(w - 13, 0, 5, 17, 0x302016);

        rect(0, h - 25, 5, 17, 0x302016);
        rect(0, h - 13, 17, 5, 0x302016);
        rect(w - 25, h - 13, 17, 5, 0x302016);
        rect(w - 13, h - 25, 5, 17, 0x302016);

        // Wooden highlight
        rect(9, 9, w - 27, 3, 0xc47b45);
        rect(9, 9, 3, h - 27, 0xc47b45);

        // Decorative pixel blocks
        const decoration = [
          [w - 77, 82, 8, 8, 0x704020],
          [w - 61, 82, 8, 8, 0x704020],
          [w - 45, 82, 8, 8, 0x704020],
          [w - 61, 98, 8, 8, 0x704020],
          [w - 77, 114, 8, 8, 0x704020],
          [w - 45, 114, 8, 8, 0x704020],
          [w - 69, 137, 12, 12, 0xf2c34d],
          [w - 45, 137, 12, 12, 0xf2c34d],
        ];

        for (const [x, y, rw, rh, color] of decoration) {
          rect(x, y, rw, rh, color);
        }

        // Small gold corner ornaments
        rect(25, 25, 5, 5, 0xf0c16b);
        rect(w - 42, 25, 5, 5, 0xf0c16b);
        rect(25, h - 42, 5, 5, 0xf0c16b);
        rect(w - 42, h - 42, 5, 5, 0xf0c16b);
      }

      observer = new ResizeObserver(draw);
      observer.observe(host);

      draw();
    }

    initialize();

    return () => {
      disposed = true;
      observer?.disconnect();
      app?.destroy(true);
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onDismiss();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onDismiss]);

  return (
    <div
      className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-[#151b1b]/65 p-5"
      onClick={onDismiss}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-label="Terrarium notice"
        onClick={(event) => event.stopPropagation()}
        className="relative w-[min(430px,100%)]"
      >
        {/* PixiJS background */}
        <div
          ref={canvasHostRef}
          className="absolute inset-0"
          aria-hidden="true"
        />

        {/* HTML content */}
        <div className="relative z-10 px-[30px] pb-[25px] pt-[25px]">
          {/* Header */}
          <div className="mb-[30px] flex min-h-[24px] items-center gap-3 pl-[3px]">
            <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center border-[2px] border-[#f4c875] bg-[#e69a3d] text-[14px] font-bold text-[#633719]">
              {notice.error ? "!" : "✓"}
            </span>

            <h2 className="text-[10px] leading-[1.8] text-[#fff0c6] [font-family:'Press_Start_2P',monospace]">
              {notice.title}
            </h2>
          </div>

          {/* Message */}
          <div className="min-h-[65px] max-w-[75%]">
            <p className="break-words text-[9px] leading-[2.2] text-[#60391f] [font-family:'Press_Start_2P',monospace]">
              {notice.detail || "Something happened in your terrarium."}
            </p>
          </div>

          {/* Footer */}
          <div className="mt-[22px] flex items-center justify-between gap-3">
            <span className="text-[7px] text-[#80502a] [font-family:'Press_Start_2P',monospace]">
              HESPER SYSTEM
            </span>

            {notice.workdayEnded ? (
              <div className="flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={onDismiss}
                  className="cursor-pointer border-[3px] border-[#63391f] bg-[#e8c690] px-3 py-3 text-[8px] text-[#58371e] shadow-[3px_3px_0_#63391f] [font-family:'Press_Start_2P',monospace] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#63391f]"
                >
                  CLOSE
                </button>

                <button
                  type="button"
                  autoFocus
                  onClick={() => {
                    window.open(HESPER_URL, "_blank", "noopener,noreferrer");
                    onDismiss();
                  }}
                  className="cursor-pointer border-[3px] border-[#63391f] bg-[#f3c65c] px-3 py-3 text-[8px] text-[#58371e] shadow-[3px_3px_0_#63391f] [font-family:'Press_Start_2P',monospace] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#63391f]"
                >
                  OPEN HESPER
                </button>
              </div>
            ) : (
              <button
                type="button"
                autoFocus
                onClick={onDismiss}
                className="cursor-pointer border-[3px] border-[#63391f] bg-[#f3c65c] px-4 py-3 text-[8px] text-[#58371e] shadow-[3px_3px_0_#63391f] [font-family:'Press_Start_2P',monospace] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#63391f]"
              >
                CLOSE
              </button>
            )}
          </div>
        </div>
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
