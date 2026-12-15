
"use client";

import { useEffect, useState } from "react";

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 10 * 60;
const TOTAL_SETS = 4;

const OUTLINE = "#2a1a14";
const BARK = "#7a4a2f";
const BARK_LIGHT = "#a86c43";
const BARK_DARK = "#4f2e20";
const SOIL = "#3f291f";
const SOIL_DARK = "#2c1b15";
const SIGN = "#eaa640";
const SIGN_LIGHT = "#f8c765";
const SIGN_DARK = "#c47a2c";

const outline = (color, size = 4) =>
  `0 -${size}px 0 0 ${color},
   0 ${size}px 0 0 ${color},
   -${size}px 0 0 0 ${color},
   ${size}px 0 0 0 ${color}`;

const bevel = (topLeft, bottomRight) =>
  `inset 4px 4px 0 0 ${topLeft},
   inset -4px -4px 0 0 ${bottomRight}`;

const BARK_TEXTURE = {
  backgroundColor: BARK,
  backgroundImage: [
    `repeating-linear-gradient(90deg, transparent 0 52px, ${BARK} 52px 92px, transparent 92px 132px)`,
    `repeating-linear-gradient(180deg, transparent 0 12px, ${BARK_DARK} 12px 16px, transparent 16px 28px, ${BARK_LIGHT} 28px 32px, transparent 32px 44px)`,
  ].join(", "),
};

const STYLES = `
  .hanging-board {
    transform-origin: 50% 0%;
  }

  .hanging-board.swing {
    animation: board-swing 850ms ease-in-out;
  }

  @keyframes board-swing {
    0% { transform: rotate(0deg); }
    15% { transform: rotate(3deg); }
    32% { transform: rotate(-2.5deg); }
    50% { transform: rotate(1.5deg); }
    68% { transform: rotate(-1deg); }
    84% { transform: rotate(.5deg); }
    100% { transform: rotate(0deg); }
  }

  .rope {
    background-color: #9b7047;
    background-image: repeating-linear-gradient(
      180deg, #c69a64 0 3px, #79502f 3px 5px
    );
    box-shadow: 2px 0 0 #4a2c1e;
  }

  .pixel-pomo-button {
    box-shadow: 0 4px 0 #263b24, inset 3px 3px 0 #a1bd7c;
    transition: transform 100ms steps(2, end);
  }

  .pixel-pomo-button:active {
    transform: translateY(3px);
    box-shadow: 0 1px 0 #263b24, inset 3px 3px 0 #a1bd7c;
  }

  .pixel-pomo-button:focus-visible {
    outline: 3px solid #d4f56a;
    outline-offset: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    .hanging-board.swing { animation: none; }
  }
`;

function PixelArrow({ open }) {
  return (
    <svg
      width="16"
      height="12"
      viewBox="0 0 16 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={{ transform: open ? "rotate(180deg)" : undefined }}
    >
      <path d="M1 1h4v4h6V1h4v4h-4v4H5V5H1z" fill="#3a1d12" />
    </svg>
  );
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function formatClock(date) {
  return date.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function PomodoroPanel() {
  const [open, setOpen] = useState(true);
  const [swing, setSwing] = useState(false);

  const [mode, setMode] = useState("focus");
  const [currentSet, setCurrentSet] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [now, setNow] = useState(Date.now());

  // Jam dan countdown.
  useEffect(() => {
    const clock = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSecondsLeft((value) => Math.max(0, value - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  // Perpindahan Focus -> Break -> Focus.
  useEffect(() => {
    if (!running || secondsLeft !== 0) return;

    if (mode === "focus") {
      setMode("break");
      setSecondsLeft(BREAK_SECONDS);
      return;
    }

    if (currentSet < TOTAL_SETS) {
      setCurrentSet((value) => value + 1);
      setMode("focus");
      setSecondsLeft(FOCUS_SECONDS);
      return;
    }

    setRunning(false);
    setFinished(true);
  }, [running, secondsLeft, mode, currentSet]);

  function toggleTimer() {
    if (finished) {
      resetTimer();
      return;
    }

    setRunning((value) => !value);
  }

  function resetTimer() {
    setMode("focus");
    setCurrentSet(1);
    setSecondsLeft(FOCUS_SECONDS);
    setRunning(false);
    setFinished(false);
  }

  function togglePanel() {
    setOpen((value) => !value);
    setSwing(true);
    setTimeout(() => setSwing(false), 900);
  }

  // Menghitung total waktu sampai seluruh sesi selesai.
  const fullSetDuration = FOCUS_SECONDS + BREAK_SECONDS;

  const remainingDuration = finished
    ? 0
    : mode === "focus"
      ? secondsLeft + BREAK_SECONDS +
        (TOTAL_SETS - currentSet) * fullSetDuration
      : secondsLeft +
        (TOTAL_SETS - currentSet) * fullSetDuration;

  const estimatedEnd = new Date(
    now + remainingDuration * 1000
  );

  const modeLabel = finished
    ? "COMPLETED"
    : mode === "focus"
      ? "FOCUS"
      : "BREAK";

  return (
    <>
      <style>{STYLES}</style>

      <div
        className="fixed left-6 top-0 z-40"
        style={{
          transform: open
            ? "translateY(0)"
            : "translateY(calc(-100% + 42px))",
          transition: "transform 450ms cubic-bezier(.2,.8,.3,1)",
        }}
      >
        {/* Tali gantungan */}
        <div className="pointer-events-none absolute -top-1 left-0 right-0 flex justify-around">
          <div className="rope h-8 w-[5px]" />
          <div className="rope h-8 w-[5px]" />
        </div>

        {/* Papan */}
        <div
          className={`hanging-board relative mt-7 flex h-[190px] w-[290px]
            max-w-[calc(100vw-48px)] flex-col p-3
            ${swing ? "swing" : ""}`}
          style={{
            ...BARK_TEXTURE,
            boxShadow: `${outline(OUTLINE)}, ${bevel(BARK_LIGHT, BARK_DARK)}`,
          }}
        >
          {/* Interior papan */}
          <div
            className="flex min-h-0 flex-1 flex-col items-center justify-center gap-1 p-2"
            style={{
              backgroundColor: SOIL,
              boxShadow: `${outline(OUTLINE)}, ${bevel(SOIL_DARK, BARK_LIGHT)}`,
            }}
          >
            {/* Mode */}
            <p
              className="text-[10px] font-bold tracking-[0.25em]"
              style={{
                color: mode === "focus" ? "#d4f56a" : "#a8c9e8",
                fontFamily: "var(--font-pixel, monospace)",
              }}
            >
              {modeLabel}
            </p>

            {/* Countdown */}
            <p
              className="text-4xl font-bold leading-none tracking-wider"
              style={{
                color: "#ffe0a8",
                fontFamily: "var(--font-pixel, monospace)",
                textShadow: "3px 3px 0 #2a1a14",
                fontVariantNumeric: "tabular-nums",
              }}
              aria-live="off"
            >
              {formatTime(secondsLeft)}
            </p>

            {/* Set */}
            <p
              className="text-[10px]"
              style={{ color: "#d8c5a5" }}
            >
              Set {currentSet} / {TOTAL_SETS}
            </p>

            {/* Estimasi selesai */}
            <p
              className="text-[10px]"
              style={{ color: "#bca98b" }}
            >
              {finished
                ? "Session complete!"
                : `Ends at ${formatClock(estimatedEnd)}`}
            </p>

            {/* Start / Pause */}
            <button
              type="button"
              onClick={toggleTimer}
              className="pixel-pomo-button mt-1 border-2 border-[#263b24]
                bg-[#718b52] px-5 py-1.5 text-[10px] font-bold
                tracking-wider text-[#fff4d8]"
              style={{
                fontFamily: "var(--font-pixel, monospace)",
              }}
            >
              {finished
                ? "RESTART"
                : running
                  ? "PAUSE"
                  : secondsLeft === FOCUS_SECONDS && currentSet === 1
                    ? "START"
                    : "RESUME"}
            </button>
          </div>
        </div>

        {/* Pegangan */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={togglePanel}
            aria-label={open ? "Sembunyikan Pomodoro" : "Tampilkan Pomodoro"}
            aria-expanded={open}
            className="relative flex h-[42px] w-16 items-center justify-center"
            style={{
              backgroundColor: SIGN,
              boxShadow: `${outline(OUTLINE)}, ${bevel(SIGN_LIGHT, SIGN_DARK)}`,
            }}
          >
            <PixelArrow open={open} />
          </button>
        </div>
      </div>
    </>
  );
}
