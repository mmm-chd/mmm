"use client";

import { useEffect, useState } from "react";

const FONT = "var(--font-pixel, ui-monospace, monospace)";
const OUTLINE = "#2a1a14";

const pixelShadow = (color = OUTLINE) =>
  `0 -3px 0 ${color}, 0 3px 0 ${color}, -3px 0 0 ${color}, 3px 0 0 ${color}`;

function PixelButton({ children, onClick, disabled = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex h-9 w-9 items-center justify-center text-lg font-bold disabled:opacity-40"
      style={{
        backgroundColor: "#8a5234",
        color: "#f6ead0",
        boxShadow: `${pixelShadow()}, inset 3px 3px 0 #aa7048, inset -3px -3px 0 #59321f`,
        fontFamily: FONT,
      }}
    >
      {children}
    </button>
  );
}

function PixelSetting({
  title,
  subtitle,
  value,
  unit,
  onDecrease,
  onIncrease,
  color = "#eaa640",
}) {
  return (
    <div
      className="flex flex-col gap-3 p-3"
      style={{
        backgroundColor: "#3b261c",
        boxShadow: `${pixelShadow()}, inset 3px 3px 0 #543625`,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-wider" style={{ color }}>
            {title}
          </p>
          <p className="mt-1 text-[8px] leading-relaxed text-[#b99a78]">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <PixelButton onClick={onDecrease}>−</PixelButton>

          <div className="min-w-[66px] text-center">
            <p
              className="text-xl font-bold tabular-nums"
              style={{ color, fontFamily: FONT }}
            >
              {value}
            </p>
            <p className="text-[8px] text-[#d9b991]">{unit}</p>
          </div>

          <PixelButton onClick={onIncrease}>+</PixelButton>
        </div>
      </div>
    </div>
  );
}

export function PomodoroSettings({ pomodoro }) {
  const { config, loading, saving, error, updateConfig } = pomodoro;

  const [workDuration, setWorkDuration] = useState(25);
  const [restDuration, setRestDuration] = useState(5);
  const [totalSets, setTotalSets] = useState(4);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!config) return;

    setWorkDuration(config.workMinutes);
    setRestDuration(config.breakMinutes);
    setTotalSets(config.workSets);
    setSaved(false);
  }, [config?.revision]);

  const totalMinutes =
    workDuration * totalSets + restDuration * (totalSets - 1);

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  function update(setter, value, min, max) {
    setter(Math.min(max, Math.max(min, value)));
    setSaved(false);
  }

  async function handleSave() {
    if (!config) return;

    try {
      await updateConfig({
        workMinutes: workDuration,
        breakMinutes: restDuration,
        workSets: totalSets,
        startTime: config.startTime,
        endTime: config.endTime,
        timezone: config.timezone,
      });

      setSaved(true);
    } catch {
      setSaved(false);
    }
  }

  function update(setter, value, min, max) {
    setter(Math.min(max, Math.max(min, value)));
    setSaved(false);
  }

  return (
    <div
      className="flex flex-col gap-4 px-1 py-2 text-[#f6ead0]"
      style={{ fontFamily: FONT }}
    >
      {/* Work */}
      <PixelSetting
        title="01 / FOCUS TIME"
        subtitle="Duration for each work session"
        value={workDuration}
        unit="MINUTES"
        color="#f8c765"
        onDecrease={() => update(setWorkDuration, workDuration - 5, 15, 90)}
        onIncrease={() => update(setWorkDuration, workDuration + 5, 15, 90)}
      />

      {/* Rest */}
      <PixelSetting
        title="02 / REST TIME"
        subtitle="Take a break between sessions"
        value={restDuration}
        unit="MINUTES"
        color="#a9d879"
        onDecrease={() => update(setRestDuration, restDuration - 5, 5, 30)}
        onIncrease={() => update(setRestDuration, restDuration + 5, 5, 30)}
      />

      {/* Sets */}
      <div
        className="flex flex-col gap-3 p-3"
        style={{
          backgroundColor: "#3b261c",
          boxShadow: `${pixelShadow()}, inset 3px 3px 0 #543625`,
        }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-wider text-[#e6a9d0]">
              03 / TOTAL SETS
            </p>
            <p className="mt-1 text-[8px] text-[#b99a78]">
              Number of focus sessions
            </p>
          </div>

          <div className="flex items-center gap-2">
            <PixelButton
              onClick={() => update(setTotalSets, totalSets - 1, 1, 8)}
            >
              −
            </PixelButton>
            <span className="min-w-6 text-center text-xl font-bold text-[#e6a9d0]">
              {totalSets}
            </span>
            <PixelButton
              onClick={() => update(setTotalSets, totalSets + 1, 1, 8)}
            >
              +
            </PixelButton>
          </div>
        </div>

        {/* Set indicators */}
        <div className="flex justify-center gap-2">
          {Array.from({ length: 8 }, (_, index) => (
            <div
              key={index}
              className="h-3 flex-1"
              style={{
                backgroundColor: index < totalSets ? "#e6a9d0" : "#604332",
                boxShadow:
                  index < totalSets
                    ? "inset 2px 2px 0 #f4c9e7, inset -2px -2px 0 #a96f98"
                    : "inset 2px 2px 0 #493024",
              }}
            />
          ))}
        </div>
      </div>

      {/* Estimated time */}
      <div
        className="flex flex-col items-center gap-2 p-4 text-center"
        style={{
          backgroundColor: "#241710",
          boxShadow: `${pixelShadow()}, inset 3px 3px 0 #392419`,
        }}
      >
        <p className="text-[9px] tracking-widest text-[#b99a78]">
          ESTIMATED TOTAL TIME
        </p>

        <p className="text-2xl font-bold text-[#f8c765] tabular-nums">
          {hours > 0 ? `${hours}H ` : ""}
          {minutes}M
        </p>

        <p className="text-[8px] text-[#b99a78]">
          {totalSets} FOCUS SESSIONS · {totalSets - 1} BREAKS
        </p>
      </div>

      {/* Save */}
      <button
        type="button"
        onClick={handleSave}
        disabled={loading || saving || !config}
        className="w-full py-3 text-xs font-bold tracking-widest text-[#3a1d12] active:translate-y-1 disabled:opacity-50"
        style={{
          backgroundColor: "#eaa640",
          boxShadow:
            "0 -3px 0 #2a1a14, 0 3px 0 #2a1a14, -3px 0 0 #2a1a14, 3px 0 0 #2a1a14, inset 3px 3px 0 #f8c765, inset -3px -3px 0 #c47a2c",
        }}
      >
        {loading
          ? "LOADING..."
          : saving
            ? "SAVING..."
            : saved
              ? "SETTINGS SAVED!"
              : "SAVE SETTINGS"}
      </button>

      {error && <p className="text-center text-[9px] text-red-300">{error}</p>}
    </div>
  );
}
