
"use client";

import { useActivities } from "@/hooks/useActivities";
import { useAuth } from "@/context/AuthContext";

const OUTLINE = "var(--color-ink)";
const GOLD = "var(--color-accent)";
const GOLD_DARK = "var(--color-accent)";
const GOLD_TEXT = "var(--color-accent-light)";

// Bingkai papan: garis tepi gelap bersudut terpotong + dua lapis emas.
const plateShadow = (done) =>
  [
    `0 -4px 0 0 ${OUTLINE}`,
    `0 4px 0 0 ${OUTLINE}`,
    `-4px 0 0 0 ${OUTLINE}`,
    `4px 0 0 0 ${OUTLINE}`,
    `inset 0 0 0 4px ${done ? "var(--color-wood)" : GOLD}`,
    `inset 0 0 0 8px ${done ? "#6d4a2a" : GOLD_DARK}`,
  ].join(", ");

// Ornamen siku di sudut papan.
const CORNER_PIXELS = [
  [0, 0], [1, 0], [2, 0], [3, 0],
  [0, 1], [0, 2], [0, 3],
  [2, 2],
];

function Corner({ right, done }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 4 4"
      shapeRendering="crispEdges"
      className="pointer-events-none absolute top-[4px]"
      style={{
        [right ? "right" : "left"]: 4,
        transform: right ? "scaleX(-1)" : undefined,
      }}
    >
      {CORNER_PIXELS.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="1"
          height="1"
          fill={done ? "var(--color-wood)" : GOLD_TEXT}
        />
      ))}
    </svg>
  );
}

// Checkbox pixel.
function PixelCheck({ id, checked, disabled, onChange }) {
  return (
    <span className="relative shrink-0">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="peer sr-only"
      />

      <span
        aria-hidden="true"
        className="pixel-check flex h-6 w-6 items-center justify-center
          peer-focus-visible:outline peer-focus-visible:outline-4
          peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#d4f56a]"
        style={{
          backgroundColor: checked ? GOLD : "var(--color-ink)",
          boxShadow: `0 -3px 0 0 ${OUTLINE}, 0 3px 0 0 ${OUTLINE}, -3px 0 0 0 ${OUTLINE}, 3px 0 0 0 ${OUTLINE}, inset 3px 3px 0 0 ${
            checked ? "var(--color-accent-light)" : "#1f0f09"
          }, inset -3px -3px 0 0 ${checked ? GOLD_DARK : "#5a2c1b"}`,
        }}
      >
        {checked && (
          <svg
            width="14"
            height="12"
            viewBox="0 0 7 6"
            shapeRendering="crispEdges"
          >
            {[
              [0, 2], [1, 3], [2, 4], [3, 3],
              [4, 2], [5, 1], [6, 0],
            ].map(([x, y]) => (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width="1"
                height="1"
                fill="var(--color-ink)"
              />
            ))}
          </svg>
        )}
      </span>
    </span>
  );
}

function ActivityItem({ activity, done, enabled, onComplete }) {
  function handleChange(event) {
    if (event.target.checked && enabled) {
      onComplete(activity.id, "");
    }
  }

  const locked = !enabled && !done;

  return (
    <li>
      <label
        htmlFor={`activity-${activity.id}`}
        className={`relative flex items-center gap-4 px-6 py-4 ${
          enabled ? "cursor-pointer" : "cursor-default"
        } ${locked ? "opacity-60" : ""}`}
        style={{
          backgroundColor: done ? "var(--color-wood-dark)" : "var(--color-wood)",
          boxShadow: plateShadow(done),
          fontFamily: "var(--font-pixel, ui-monospace, monospace)",
        }}
      >
        <Corner done={done} />
        <Corner right done={done} />

        <PixelCheck
          id={`activity-${activity.id}`}
          checked={done}
          disabled={!enabled}
          onChange={handleChange}
        />

        <span
          className={`text-base font-bold leading-tight ${
            done ? "text-[#b79a6a] line-through" : ""
          }`}
          style={
            done
              ? undefined
              : {
                  color: GOLD_TEXT,
                  textShadow: `2px 2px 0 ${OUTLINE}`,
                }
          }
        >
          {activity.label}
        </span>
      </label>
    </li>
  );
}

// Daftar aktivitas yang datanya diambil dari API.
export function ActivityList({
  activeTab,
  assignedIds = null,
  sessionLoading = false,
  sessionError = "",
  actionError = "",
  doneIds = [],
  canDo,
  onComplete,
}) {
  const { token } = useAuth();

  const {
    activities,
    loading,
    error,
  } = useActivities(token);

  // Filter aktivitas sesuai tab dan assignment sesi hari ini.
  const visibleActivities = activities.filter(
    (activity) =>
      activity.kind === activeTab &&
      activity.active &&
      (!assignedIds || assignedIds.includes(activity.id))
  );

  const busy = sessionLoading || loading;
  const failure = sessionError || error;

  return (
    <div
      id="activity-tab-content"
      role="tabpanel"
      aria-labelledby={`tab-${activeTab}`}
      className="w-full"
    >
      {busy ? (
        <p
          className="py-8 text-center text-sm"
          style={{
            color: GOLD_TEXT,
            fontFamily: "var(--font-pixel, ui-monospace, monospace)",
          }}
        >
          Loading activities...
        </p>
      ) : failure ? (
        <p
          role="alert"
          className="py-8 text-center text-sm"
          style={{
            color: "var(--color-danger)",
            fontFamily: "var(--font-pixel, ui-monospace, monospace)",
          }}
        >
          {sessionError ? "Failed to load today's session." : "Failed to load activities."}
        </p>
      ) : (
        <>
          {actionError && (
            <p
              role="alert"
              className="mb-4 px-2 text-center text-sm"
              style={{
                color: "var(--color-danger)",
                fontFamily: "var(--font-pixel, ui-monospace, monospace)",
              }}
            >
              {actionError}
            </p>
          )}

          {visibleActivities.length === 0 ? (
            <p
              className="py-8 text-center text-sm"
              style={{
                color: GOLD_TEXT,
                fontFamily: "var(--font-pixel, ui-monospace, monospace)",
              }}
            >
              No activities assigned today.
            </p>
          ) : (
            <ul className="flex flex-col gap-5 px-1 py-1">
              {visibleActivities.map((activity) => (
                <ActivityItem
                  key={activity.id}
                  activity={activity}
                  done={doneIds.includes(activity.id)}
                  enabled={canDo(activity.id)}
                  onComplete={onComplete}
                />
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
