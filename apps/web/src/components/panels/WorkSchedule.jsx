"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/* ---------- Waktu ---------- */

function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function minutesToTime(minutes) {
  const normalized = ((minutes % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const mins = normalized % 60;

  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

/* ---------- Palet & helper pixel ---------- */

const OUTLINE = "var(--color-ink)";
const FONT = "var(--font-pixel, ui-monospace, monospace)";

const outline = (c = OUTLINE, s = 4) =>
  `0 -${s}px 0 0 ${c}, 0 ${s}px 0 0 ${c}, -${s}px 0 0 0 ${c}, ${s}px 0 0 0 ${c}`;

const PLATE = {
  backgroundColor: "var(--color-soil)",
  boxShadow: `${outline()}, inset 4px 4px 0 0 var(--color-ink), inset -4px -4px 0 0 var(--color-wood-dark)`,
};

/* ---------- Gambar jam pixel ---------- */

const GRID = 128;
const C = GRID / 2;

const DIGITS = {
  0: ["111", "101", "101", "101", "111"],
  1: ["010", "110", "010", "010", "111"],
  2: ["111", "001", "111", "100", "111"],
  3: ["111", "001", "111", "001", "111"],
  4: ["101", "101", "111", "001", "001"],
  5: ["111", "100", "111", "001", "111"],
  6: ["111", "100", "111", "101", "111"],
  7: ["111", "001", "001", "010", "010"],
  8: ["111", "101", "111", "101", "111"],
  9: ["111", "101", "111", "001", "111"],
};

function faceColor(x, y) {
  const u = (x + 0.5) / 2;
  const v = (y + 0.5) / 2;
  const d = Math.hypot(u - 32, v - 32);
  const diag = u + v;

  if (d > 32) return null;
  if (d > 31) return "var(--color-ink)";

  if (d > 26) {
    if (d > 27 && d <= 30 && diag < 40) return "#b5562f";
    if (d > 27 && d <= 30 && diag < 52) return "#96482a";
    if (diag > 84) return "#5a3220";
    if ((x + y * 2) % 11 === 0) return "#6a3a22";
    return "#7d4427";
  }

  if (d > 25) return "var(--color-ink)";

  if (d > 22) {
    return diag < 64 ? "#c9a77e" : "#dfc595";
  }

  if (diag > 84 && d > 17) return "#ecd8a9";
  return "#f6e6bf";
}

function stampText(cells, text, cx, cy, color) {
  const w = text.length * 3 + (text.length - 1);
  const ox = Math.round(cx - w / 2);
  const oy = Math.round(cy - 2.5);

  [...text].forEach((ch, i) => {
    DIGITS[ch].forEach((row, ry) => {
      [...row].forEach((bit, rx) => {
        if (bit === "1") {
          cells.set(`${ox + i * 4 + rx},${oy + ry}`, color);
        }
      });
    });
  });
}

const DIAL_RUNS = (() => {
  const cells = new Map();

  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const color = faceColor(x, y);
      if (color) cells.set(`${x},${y}`, color);
    }
  }

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;

    stampText(
      cells,
      String(i === 0 ? 12 : i),
      C + Math.sin(a) * 36,
      C - Math.cos(a) * 36,
      "#6b3a22",
    );
  }

  const runs = [];

  for (let y = 0; y < GRID; y++) {
    let x = 0;

    while (x < GRID) {
      const color = cells.get(`${x},${y}`);

      if (!color) {
        x++;
        continue;
      }

      let end = x + 1;

      while (cells.get(`${end},${y}`) === color) end++;

      runs.push({ x, y, w: end - x, color });
      x = end;
    }
  }

  return runs;
})();

/* ---------- Jarum pixel ---------- */

function buildHand(theta) {
  const dx = Math.sin(theta);
  const dy = -Math.cos(theta);
  const px = -dy;
  const py = dx;

  const LENGTH = 33;
  const hand = [];
  const filled = new Set();

  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const vx = x + 0.5 - C;
      const vy = y + 0.5 - C;

      const along = vx * dx + vy * dy;

      if (along < -9 || along > LENGTH) continue;

      const perp = vx * px + vy * py;
      const half = along >= 0 ? 1.4 + 2.6 * (1 - along / LENGTH) : 2.4;

      if (Math.abs(perp) > half) continue;

      const color =
        along > LENGTH - 7 ? "#4f2a18" : perp < -0.8 ? "#b9784a" : "#7a4325";

      hand.push({ x, y, color });
      filled.add(`${x},${y}`);
    }
  }

  const shadow = hand
    .map(({ x, y }) => ({ x: x + 2, y: y + 2 }))
    .filter(({ x, y }) => !filled.has(`${x},${y}`));

  return { hand, shadow };
}

/* ---------- Komponen Jam ---------- */

function PixelTimeClock({ label, value, onChange }) {
  const clockRef = useRef(null);

  const minutes = timeToMinutes(value);
  const isPM = minutes >= 720;

  const theta = ((minutes % 720) / 720) * Math.PI * 2;

  const { hand, shadow } = useMemo(() => buildHand(theta), [theta]);

  function setTime(nextMinutes) {
    onChange(minutesToTime(nextMinutes));
  }

  function updateFromPointer(event) {
    const rect = clockRef.current.getBoundingClientRect();

    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);

    let degrees = Math.atan2(dy, dx) * (180 / Math.PI) + 90;

    degrees = (degrees + 360) % 360;

    const newMod = (Math.round(((degrees / 360) * 720) / 5) * 5) % 720;

    const prevMod = minutes % 720;

    let pm = isPM;

    if (prevMod > 600 && newMod < 120) pm = !pm;
    if (prevMod < 120 && newMod > 600) pm = !pm;

    setTime(newMod + (pm ? 720 : 0));
  }

  function handleKeyDown(event) {
    const step = event.shiftKey ? 60 : 5;

    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      setTime(minutes + step);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      setTime(minutes - step);
    }
  }

  return (
    <div className="flex min-w-0 flex-col items-center gap-2">
      <p className="text-xs font-bold tracking-widest text-[var(--color-accent-light)]">
        {label}
      </p>

      {/* Jam pixel */}
      <div
        ref={clockRef}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={1439}
        aria-valuenow={minutes}
        aria-valuetext={value}
        onPointerDown={(event) => {
          clockRef.current.setPointerCapture(event.pointerId);
          updateFromPointer(event);
        }}
        onPointerMove={(event) => {
          if (event.buttons === 1) updateFromPointer(event);
        }}
        onKeyDown={handleKeyDown}
        className="pixel-clock relative h-40 w-40 cursor-grab touch-none select-none active:cursor-grabbing"
      >
        <svg
          viewBox={`0 0 ${GRID} ${GRID}`}
          width="100%"
          height="100%"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="pointer-events-none block"
        >
          {DIAL_RUNS.map((r, i) => (
            <rect
              key={i}
              x={r.x}
              y={r.y}
              width={r.w}
              height="1"
              fill={r.color}
            />
          ))}

          {shadow.map((c) => (
            <rect
              key={`s${c.x},${c.y}`}
              x={c.x}
              y={c.y}
              width="1"
              height="1"
              fill="#8a6a45"
              opacity="0.45"
            />
          ))}

          {hand.map((c) => (
            <rect
              key={`h${c.x},${c.y}`}
              x={c.x}
              y={c.y}
              width="1"
              height="1"
              fill={c.color}
            />
          ))}

          {/* Poros */}
          <rect x={C - 4} y={C - 5} width="8" height="10" fill="var(--color-ink)" />
          <rect x={C - 5} y={C - 4} width="10" height="8" fill="var(--color-ink)" />
          <rect x={C - 3} y={C - 3} width="6" height="6" fill="var(--color-accent)" />
        </svg>

        {/* Angka waktu */}
        <div
          className="pointer-events-none absolute bottom-[22%] left-1/2 -translate-x-1/2 px-1 py-0.5 text-[10px] font-bold text-[var(--color-ink)]"
          style={{
            backgroundColor: "#ead9ac",
            boxShadow: outline("#6b3a22", 2),
          }}
        >
          {value}
        </div>
      </div>

      {/* AM / PM */}
      <div className="flex justify-center gap-2">
        {[
          { label: "AM", pm: false },
          { label: "PM", pm: true },
        ].map((option) => {
          const active = isPM === option.pm;

          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={active}
              onClick={() => setTime((minutes % 720) + (option.pm ? 720 : 0))}
              className="w-14 py-1.5 text-xs font-bold tracking-widest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4f56a]"
              style={{
                backgroundColor: active ? "var(--color-accent)" : "#6a3f2a",
                color: active ? "var(--color-ink)" : "#e3c9a0",
                boxShadow: active
                  ? `${outline()}, inset 4px 4px 0 0 var(--color-accent-light), inset -4px -4px 0 0 var(--color-accent)`
                  : `${outline()}, inset 4px 4px 0 0 var(--color-wood), inset -4px -4px 0 0 #4a2c1e`,
              }}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Input angka */}
      <div className="w-full p-2" style={PLATE}>
        <label className="mb-3 block text-center text-xs tracking-widest text-[#e3c9a0]">
          {label}
        </label>

        <input
          type="time"
          value={value}
          onChange={(event) => {
            if (event.target.value) {
              onChange(event.target.value);
            }
          }}
          className="w-full min-w-0 bg-[#e8c58d] px-1 py-2 text-center text-sm font-bold text-[var(--color-ink)] outline-none focus-visible:outline-2 focus-visible:outline-[#d4f56a]"
          style={{
            fontFamily: FONT,
            boxShadow: `${outline()}, inset 4px 4px 0 0 #c9a77e, inset -4px -4px 0 0 #f8e0ae`,
          }}
        />
      </div>
    </div>
  );
}

/* ---------- Work Schedule ---------- */

export function WorkSchedule({ pomodoro }) {
  const { config, loading, saving, error, updateConfig } = pomodoro;

  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!config) return;

    setStartTime(config.startTime);
    setEndTime(config.endTime);
    setSaved(false);
  }, [config?.revision]);

  async function handleSave() {
    if (!config) return;

    try {
      await updateConfig({
        workMinutes: config.workMinutes,
        breakMinutes: config.breakMinutes,
        workSets: config.workSets,
        startTime,
        endTime,
        timezone: config.timezone,
      });

      setSaved(true);
    } catch {
      setSaved(false);
    }
  }

  return (
    <div
      className="flex flex-col gap-6 px-1 py-1 text-[var(--color-paper-raised)]"
      style={{ fontFamily: FONT }}
    >
      {/* Dua jam berdampingan */}
      <div className="grid grid-cols-2 gap-2">
        {/* START */}
        <div className="flex min-w-0 flex-col items-center gap-2">
          <p className="text-[10px] font-bold tracking-widest text-[var(--color-accent-light)]">
            Mulai Kerja
          </p>

          <PixelTimeClock
            value={startTime}
            onChange={(value) => {
              setStartTime(value);
              setSaved(false);
            }}
          />
        </div>

        {/* END */}
        <div className="flex min-w-0 flex-col items-center gap-2">
          <p className="text-[10px] font-bold tracking-widest text-[var(--color-accent-light)]">
            Selesai Kerja
          </p>

          <PixelTimeClock
            value={endTime}
            onChange={(value) => {
              setEndTime(value);
              setSaved(false);
            }}
          />
        </div>
      </div>

      {/* SAVE */}
      <button
        type="button"
        onClick={handleSave}
        disabled={loading || saving || !config}
        className="mx-1 bg-[var(--color-accent)] px-4 py-3 text-lg font-bold uppercase tracking-widest text-[var(--color-ink)] hover:brightness-110 active:translate-y-1 disabled:opacity-50"
        style={{
          boxShadow: `${outline()}, inset 4px 4px 0 0 var(--color-accent-light), inset -4px -4px 0 0 var(--color-accent)`,
        }}
      >
        {loading
          ? "Loading..."
          : saving
            ? "Saving..."
            : saved
              ? "Schedule Saved!"
              : "Save Schedule"}
      </button>

      {error && <p className="text-center text-[9px] text-red-300">{error}</p>}

      {saved && (
        <p className="text-center text-sm text-[#d4f56a]">
          Tersimpan: {startTime} — {endTime}
        </p>
      )}
    </div>
  );
}
