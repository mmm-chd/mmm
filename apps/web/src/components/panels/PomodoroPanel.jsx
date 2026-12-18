"use client";

import { useEffect, useState } from "react";

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 10 * 60;
const TOTAL_SETS = 4;

const OUTLINE = "var(--color-ink)";
const BARK = "var(--color-wood)";
const BARK_LIGHT = "var(--color-wood-light)";
const BARK_DARK = "var(--color-wood-dark)";
const SOIL = "var(--color-soil)";
const SOIL_DARK = "var(--color-soil)";
const SIGN = "var(--color-accent)";
const SIGN_LIGHT = "var(--color-accent-light)";
const SIGN_DARK = "var(--color-accent)";

// Tinggi pegangan. Hourglass 22 baris x scale 2 = 44px, jadi pegangan dibuat 52px.
const HANDLE_HEIGHT = 52;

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
    box-shadow: 0 4px 0 var(--color-primary-hover), inset 3px 3px 0 var(--color-primary-on-dark);
    transition: transform 100ms steps(2, end);
  }

  .pixel-pomo-button:active {
    transform: translateY(3px);
    box-shadow: 0 1px 0 var(--color-primary-hover), inset 3px 3px 0 var(--color-primary-on-dark);
  }

  .pixel-pomo-button:focus-visible {
    outline: 3px solid #d4f56a;
    outline-offset: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    .hanging-board.swing { animation: none; }
  }
`;

// ---------------------------------------------------------------------------
// Pixel icon (palet coklat tua saja)
// o = outline, s = shadow, b = body, h = highlight, g = highlight terang
// ---------------------------------------------------------------------------

const PIXEL_BROWN = {
  o: "#2b140b",
  s: "#4a2616",
  b: "#6e3d24",
  h: "#9a6238",
  g: "#c28a55",
};

function PixelArt({ rows, scale = 2 }) {
  const h = rows.length;
  const w = rows[0].length;
  const rects = [];

  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      if (c === ".") {
        x++;
        continue;
      }
      let n = 1;
      while (row[x + n] === c) n++;
      rects.push(
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={n}
          height={1}
          fill={PIXEL_BROWN[c]}
        />
      );
      x += n;
    }
  });

  return (
    <svg
      width={w * scale}
      height={h * scale}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rects}
    </svg>
  );
}

const HOURGLASS_ROWS = [
  ".oooooooooooooo.",
  ".ogggggghhhhbbo.",
  ".obbbbbbbbbbbbo.",
  ".oooooooooooooo.",
  "..oho......obo..",
  "..oho......obo..",
  "..ohoggggggobo..",
  "..oh.oggggo.bo..",
  "..oh.ohggho.bo..",
  "..oh..oggo..bo..",
  "..oh..oggo..bo..",
  "..oh..og.o..bo..",
  "..oh..og.o..bo..",
  "..oh.o....o.bo..",
  "..oh.o.gg.o.bo..",
  "..oho.gggg.obo..",
  "..ohogghhggobo..",
  "..ohoggggggobo..",
  ".oooooooooooooo.",
  ".ogggggghhhhbbo.",
  ".osssssssssssso.",
  ".oooooooooooooo.",
];

function PixelHourglass() {
  return <PixelArt rows={HOURGLASS_ROWS} scale={2} />;
}

// ---------------------------------------------------------------------------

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

export function PomodoroPanel({ pomodoro }) {
  const [open, setOpen] = useState(true);
  const [swing, setSwing] = useState(false);
  const [now, setNow] = useState(Date.now());

  const {
    config,
    runtime,
    loading,
    saving,
    error,
    remainingSeconds,
    sendCommand,
  } = pomodoro;

  // Sinkronisasi jam.
  useEffect(() => {
    const clock = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(clock);
  }, []);

  const running = runtime?.state === "working";
  const mode = runtime?.phase === "break" ? "break" : "focus";

  const currentSet = runtime?.setIndex ?? 1;
  const totalSets = runtime?.totalSets ?? config?.workSets ?? 1;

  const finished = Boolean(
    runtime?.endedAt || runtime?.cycleCompletedAt
  );

  const secondsLeft = running
    ? remainingSeconds
    : finished
      ? 0
      : (config?.workMinutes ?? 25) * 60;

  const fullSetDuration =
    ((config?.workMinutes ?? 25) +
      (config?.breakMinutes ?? 5)) *
    60;

  const remainingDuration = running
    ? remainingSeconds +
      (mode === "focus"
        ? (config?.breakMinutes ?? 5) * 60
        : 0) +
      Math.max(0, totalSets - currentSet) * fullSetDuration
    : finished
      ? 0
      : totalSets * fullSetDuration -
        (config?.breakMinutes ?? 5) * 60;

  const estimatedEnd = new Date(
    now + remainingDuration * 1000
  );

  const modeLabel = finished
    ? "COMPLETED"
    : mode === "focus"
      ? "FOCUS"
      : "BREAK";

  async function handleTimerAction() {
    if (!config || !runtime || saving) return;

    try {
      if (running) {
        await sendCommand("end", {
          sets: config.workSets,
          minutes: config.workMinutes,
        });
      } else {
        await sendCommand("start", {
          sets: config.workSets,
          minutes: config.workMinutes,
        });
      }
    } catch (err) {
      if (err.status !== 409) {
        console.error("Pomodoro command failed:", err);
      }
    }
  }

  function togglePanel() {
    setOpen((value) => !value);
    setSwing(true);
    setTimeout(() => setSwing(false), 900);
  }

  if (loading || !config || !runtime) {
    return null;
  }

  return (
    <>
      <style>{STYLES}</style>

      <div
        className="fixed left-6 top-0 z-40"
        style={{
          transform: open
            ? "translateY(0)"
            : `translateY(calc(-100% + ${HANDLE_HEIGHT}px))`,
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
                color: "var(--color-accent-light)",
                fontFamily: "var(--font-pixel, monospace)",
                textShadow: "3px 3px 0 var(--color-ink)",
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
              Set {currentSet} / {totalSets}
            </p>

            {/* Estimasi selesai */}
            <p
              className="text-[10px]"
              style={{ color: "#bca98b" }}
            >
              {finished
                ? "Session complete!"
                : running
                  ? `Ends at ${formatClock(estimatedEnd)}`
                  : `Starts at ${config.startTime}`}
            </p>

            {/* Start / End */}
            <button
              type="button"
              onClick={handleTimerAction}
              disabled={saving}
              className="pixel-pomo-button mt-1 border-2 border-[var(--color-primary-hover)]
                bg-[#718b52] px-5 py-1.5 text-[10px] font-bold
                tracking-wider text-[#fff4d8] disabled:cursor-not-allowed
                disabled:opacity-50"
              style={{
                fontFamily: "var(--font-pixel, monospace)",
              }}
            >
              {saving
                ? "PLEASE WAIT..."
                : running
                  ? "END SESSION"
                  : finished
                    ? "START AGAIN"
                    : "START"}
            </button>

            {error && (
              <p className="text-[8px] text-red-300">
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Pegangan */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={togglePanel}
            aria-label={open ? "Sembunyikan Pomodoro" : "Tampilkan Pomodoro"}
            aria-expanded={open}
            className="relative flex w-16 items-center justify-center"
            style={{
              height: HANDLE_HEIGHT,
              backgroundColor: SIGN,
              boxShadow: `${outline(OUTLINE)}, ${bevel(SIGN_LIGHT, SIGN_DARK)}`,
            }}
          >
            <PixelHourglass />
          </button>
        </div>
      </div>
    </>
  );
}