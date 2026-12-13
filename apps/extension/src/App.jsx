import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  extendEndTime,
  isBeforeWorkday,
  isWorkdayOver,
  localDateKey,
  phaseDurationMs,
  remainingMs
} from "./pomodoro.js";
import PomodoroDecoration from "./PomodoroDecoration.jsx";

const snapPoints = [40, 60, 100];

const SLIDES = ["todo", "pomodoro"];

function formatClock(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function effectiveEndTime(state, now) {
  const extra =
    state.workday.date === localDateKey(now) ? state.workday.extraMinutes : 0;

  return extra > 0
    ? extendEndTime(state.config.endTime, extra)
    : state.config.endTime;
}

function TodoEditor({ value, onChange, onSave, onCancel, placeholder }) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
      className="rounded-xl border border-[#e6e8db] bg-[#fffef9] p-2"
    >
      <input
        autoFocus
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-lg border border-[#e6e8db] bg-[#fffef9] px-2 py-1.5 text-xs outline-none focus:border-[#607c5a]"
      />
      <div className="mt-2 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg px-2 py-1 text-[10px] text-[#879080]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!value.trim()}
          className="rounded-lg bg-[#607c5a] px-2.5 py-1 text-[10px] font-semibold text-white transition-colors duration-[120ms] hover:bg-[#526c50] disabled:opacity-40"
        >
          Save
        </button>
      </div>
    </form>
  );
}

function CornerHandle({ corner, className = "" }) {
  return (
    <button
      type="button"
      aria-label="Minimize Terrarium"
      onPointerDown={(event) => {
        // Keep the corner gesture out of the carousel swipe.
        event.stopPropagation();
        corner.down(event);
      }}
      onPointerMove={corner.move}
      onPointerUp={(event) => corner.finish(event, true)}
      onPointerCancel={(event) => corner.finish(event, false)}
      onClick={corner.click}
      className={`absolute z-10 h-8 w-8 cursor-nwse-resize touch-none select-none ${className}`}
    />
  );
}

function TodoSlide({ todo, corner, actions }) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState("");
  const [confirmId, setConfirmId] = useState(null);
  const doneCount = todo.filter((task) => task.done).length;

  function startAdd() {
    setAdding(true);
    setDraft("");
    setEditingId(null);
    setConfirmId(null);
  }

  function saveAdd() {
    const title = draft.trim();

    if (!title) return;

    actions.addTask(title);
    setAdding(false);
    setDraft("");
  }

  function startEdit(task) {
    setEditingId(task.id);
    setEditDraft(task.title);
    setConfirmId(null);
    setAdding(false);
  }

  function saveEdit() {
    const title = editDraft.trim();

    if (!title) return;

    actions.updateTask(editingId, title);
    setEditingId(null);
    setEditDraft("");
  }

  function askDelete(id) {
    setConfirmId(id);
    setEditingId(null);
  }

  function removeTask(id) {
    actions.deleteTask(id);
    setConfirmId(null);
  }

  return (
    <div className="pointer-events-auto touch-pan-y relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[#e6e8db] bg-[#fffef9] px-[clamp(16px,1.5vw,24px)] py-4">
      <CornerHandle corner={corner} className="left-0 top-0" />
      <div className="flex shrink-0 items-baseline justify-between">
        <h2 className="text-sm font-semibold">Today's tasks</h2>
        <span className="text-xs text-[#879080]">
          {doneCount} / {todo.length}
        </span>
      </div>

      {adding && (
        <div className="mt-3 shrink-0">
          <TodoEditor
            value={draft}
            onChange={setDraft}
            onSave={saveAdd}
            onCancel={() => {
              setAdding(false);
              setDraft("");
            }}
            placeholder="New task title"
          />
        </div>
      )}

      <div className="mt-3 min-h-0 flex-1 overflow-y-auto">
        {todo.length === 0 ? (
          !adding && (
            <p className="mt-10 text-center text-xs text-[#879080]">
              No tasks today
            </p>
          )
        ) : (
          <div className="grid gap-2">
            {todo.map((task) => {
              if (editingId === task.id) {
                return (
                  <TodoEditor
                    key={task.id}
                    value={editDraft}
                    onChange={setEditDraft}
                    onSave={saveEdit}
                    onCancel={() => {
                      setEditingId(null);
                      setEditDraft("");
                    }}
                    placeholder="Task title"
                  />
                );
              }

              const confirming = confirmId === task.id;

              return (
                <div
                  key={task.id}
                  className="rounded-xl border border-[#e6e8db] bg-[#fffef9] px-3 py-2"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => actions.toggleTask(task.id)}
                      aria-label={`Toggle ${task.title}`}
                      className="accent-[#6c8964]"
                    />
                    <button
                      type="button"
                      onClick={() => startEdit(task)}
                      className={`min-w-0 flex-1 truncate text-left text-xs ${
                        task.done ? "text-[#a2a99b] line-through" : ""
                      }`}
                    >
                      {task.title}
                    </button>
                    {!confirming && (
                      <div className="flex shrink-0 gap-2 text-[10px] text-[#879080]">
                        <button type="button" onClick={() => startEdit(task)}>
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => askDelete(task.id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>

                  {confirming && (
                    <div className="mt-2 flex items-center justify-end gap-2 text-[10px]">
                      <span className="text-[#879080]">
                        Delete this task?
                      </span>
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => removeTask(task.id)}
                        className="font-semibold text-[#b4675e]"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {!adding && (
        <button
          type="button"
          onClick={startAdd}
          className="mt-3 shrink-0 rounded-xl border border-[#d8dfd2] px-3 py-2 text-xs font-semibold text-[#526c50]"
        >
          + Add task
        </button>
      )}
    </div>
  );
}

function PomodoroSlide({ state, now, corner, actions, active }) {
  const { work, pomodoro, config } = state;
  const remaining = pomodoro.phase
    ? remainingMs(pomodoro, now)
    : work.state === "working"
      ? 0
      : phaseDurationMs("work", config);
  const phaseLabel =
    pomodoro.phase === "break" ||
    (work.state === "working" && !pomodoro.phase)
      ? "Break"
      : "Focus";
  const endTime =
    work.state === "working" || pomodoro.phase
      ? pomodoro.endTime
      : effectiveEndTime(state, now);
  const workdayOver =
    work.state !== "working" && isWorkdayOver(now, endTime);
  const beforeWorkday =
    work.state !== "working" && isBeforeWorkday(now, config.startTime);
  const startDisabled = workdayOver || beforeWorkday;

  return (
    <div
      className="flex h-full w-full items-center justify-center overflow-hidden p-1"
      style={{ containerType: "size" }}
    >
      <div
        className="pointer-events-auto touch-pan-y relative isolate flex aspect-square flex-col items-center justify-center overflow-hidden rounded-full border border-[#e6e8db] bg-[#f5f5ed] text-center shadow-sm"
        style={{ width: "min(100%, 100cqh)", padding: "7cqmin" }}
      >
        <PomodoroDecoration active={active} />
        <CornerHandle
          corner={corner}
          className="left-[18%] top-[18%] -translate-x-1/2 -translate-y-1/2"
        />
        <p
          className="font-semibold text-[#607c5a]"
          style={{
            fontSize: "clamp(0.55rem, 3cqmin, 0.8rem)",
            letterSpacing: "0.16em"
          }}
        >
          {phaseLabel}
        </p>
        <p
          className="font-serif tracking-wider"
          style={{
            fontSize: "clamp(1.9rem, 16cqmin, 4.5rem)",
            lineHeight: 1
          }}
        >
          {formatClock(remaining)}
        </p>
        <p
          className="mt-1 text-[#879080]"
          style={{ fontSize: "clamp(0.6rem, 3.4cqmin, 0.85rem)" }}
        >
          Set {pomodoro.setIndex} / {pomodoro.totalSets}
        </p>
        <p
          className="text-[#879080]"
          style={{ fontSize: "clamp(0.6rem, 3.4cqmin, 0.85rem)" }}
        >
          {workdayOver
            ? "Workday has ended"
            : beforeWorkday
              ? `Workday starts at ${config.startTime}`
              : `Ends at ${endTime}`}
        </p>

        {work.state === "working" ? (
          <button
            onClick={actions.end}
            className="mt-2 rounded-xl bg-[#607c5a] font-semibold text-white transition-colors duration-[120ms] hover:bg-[#526c50]"
            style={{
              padding: "2.2cqmin 5cqmin",
              fontSize: "clamp(0.6rem, 3.2cqmin, 0.8rem)"
            }}
          >
            End session
          </button>
        ) : (
          <button
            onClick={actions.start}
            disabled={startDisabled}
            className="mt-2 rounded-xl bg-[#607c5a] font-semibold text-white transition-colors duration-[120ms] hover:bg-[#526c50] disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              padding: "2.2cqmin 5cqmin",
              fontSize: "clamp(0.6rem, 3.2cqmin, 0.8rem)"
            }}
          >
            Start
          </button>
        )}
      </div>
    </div>
  );
}

function CarouselNav({ slide, onChange }) {
  return (
    <nav
      aria-label="Slides"
      className="flex shrink-0 items-center justify-center gap-1 px-4 pb-4 pt-2"
    >
      {SLIDES.map((name, index) => (
        <button
          key={name}
          type="button"
          onClick={() => onChange(index)}
          aria-label={name === "todo" ? "Go to To-do" : "Go to Pomodoro"}
          aria-current={slide === index ? "true" : undefined}
          className="pointer-events-auto flex h-8 w-8 items-center justify-center"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              slide === index ? "bg-[#607c5a]" : "bg-[#c9d1c3]"
            }`}
          />
        </button>
      ))}
    </nav>
  );
}

const MINIMIZED_MARGIN = 16;
// TBD: provisional until the corner threshold is approved.
const CORNER_THRESHOLD = 0.6;
const MIN_EXPANDED_HEIGHT = 30;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(from, to, progress) {
  return from + (to - from) * progress;
}

export default function App({ state, now, notice, actions }) {
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const [cornering, setCornering] = useState(false);
  const [cornerProgress, setCornerProgress] = useState(null);
  const [slide, setSlide] = useState(1);
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight
  }));
  // The overlay host is a right-anchored strip, so the widget is positioned
  // inside its own width, not the viewport width.
  const [containerWidth, setContainerWidth] = useState(
    () => window.innerWidth
  );
  const rootRef = useRef(null);
  const dragRef = useRef(null);
  const swipeRef = useRef(null);
  const cornerRef = useRef(null);
  const suppressCornerClickRef = useRef(false);

  const { view } = state;
  const expanded = view.mode === "expanded";
  const height = preview ?? view.height;
  const expandedHeight = Math.min(
    viewport.height,
    Math.max(120, Math.round((viewport.height * height) / 100))
  );
  const minimizedSize = Math.min(
    56,
    Math.max(44, Math.round(Math.min(viewport.width, viewport.height) * 0.12))
  );
  const logoUrl = chrome.runtime.getURL("icon-128.png");

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) return undefined;

    setContainerWidth(root.clientWidth);

    const observer = new ResizeObserver(() =>
      setContainerWidth(root.clientWidth)
    );

    observer.observe(root);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleResize() {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    }

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!expanded) setCornerProgress(null);
  }, [expanded]);

  const progress = cornerProgress ?? (expanded ? 0 : 1);
  const geometry = {
    left: lerp(0, containerWidth - minimizedSize - MINIMIZED_MARGIN, progress),
    width: lerp(containerWidth, minimizedSize, progress),
    height: lerp(expandedHeight, minimizedSize, progress),
    bottom: lerp(0, MINIMIZED_MARGIN, progress),
    radius: lerp(16, minimizedSize / 2, progress)
  };

  function handleDragDown(event) {
    dragRef.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startHeight: height,
      lastHeight: height,
      active: false
    };
  }

  function handleDragMove(event) {
    const drag = dragRef.current;

    if (!drag) return;

    const delta = drag.startY - event.clientY;

    if (!drag.active) {
      if (Math.abs(delta) < 6) return;

      drag.active = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    const nextHeight = clamp(
      drag.startHeight + (delta / viewport.height) * 100,
      MIN_EXPANDED_HEIGHT,
      100
    );

    drag.lastHeight = nextHeight;
    setPreview(nextHeight);
  }

  function finishDrag(event, commit) {
    const drag = dragRef.current;

    if (!drag) return;

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (drag.active && commit) {
      const finalHeight = drag.lastHeight ?? drag.startHeight;
      const target = snapPoints.reduce((nearest, point) =>
        Math.abs(point - finalHeight) < Math.abs(nearest - finalHeight)
          ? point
          : nearest
      );

      actions.commitHeight(target);
    }

    dragRef.current = null;
    setPreview(null);
    setDragging(false);
  }

  function handleCornerDown(event) {
    const rect = event.currentTarget.getBoundingClientRect();

    cornerRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      progress: 0,
      active: false,
      vectorX: viewport.width - MINIMIZED_MARGIN - rect.left,
      vectorY: viewport.height - MINIMIZED_MARGIN - rect.top
    };
  }

  function handleCornerMove(event) {
    const corner = cornerRef.current;

    if (!corner) return;

    const dx = event.clientX - corner.startX;
    const dy = event.clientY - corner.startY;

    if (!corner.active) {
      if (Math.hypot(dx, dy) < 6) return;

      corner.active = true;
      setCornering(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    const lengthSquared =
      corner.vectorX * corner.vectorX + corner.vectorY * corner.vectorY;
    const nextProgress =
      lengthSquared === 0
        ? 1
        : clamp(
            (dx * corner.vectorX + dy * corner.vectorY) / lengthSquared,
            0,
            1
          );

    corner.progress = nextProgress;
    setCornerProgress(nextProgress);
  }

  function finishCorner(event, commit) {
    const corner = cornerRef.current;

    if (!corner) return;

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (corner.active) {
      suppressCornerClickRef.current = true;

      if (commit && corner.progress >= CORNER_THRESHOLD) {
        setCornerProgress(1);
        actions.minimize();
      } else {
        setCornerProgress(null);
      }
    }

    cornerRef.current = null;
    setCornering(false);
  }

  function handleCornerClick() {
    if (suppressCornerClickRef.current) {
      suppressCornerClickRef.current = false;
      return;
    }

    actions.minimize();
  }

  function handleSwipeStart(event) {
    if (event.pointerType === "mouse") return;

    swipeRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      axis: null,
      active: false
    };
  }

  function handleSwipeMove(event) {
    const swipe = swipeRef.current;

    if (!swipe) return;

    const dx = event.clientX - swipe.startX;
    const dy = event.clientY - swipe.startY;

    if (!swipe.axis) {
      if (Math.hypot(dx, dy) < 8) return;

      swipe.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";

      if (swipe.axis === "x") {
        swipe.active = true;
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }
  }

  function handleSwipeEnd(event) {
    const swipe = swipeRef.current;

    swipeRef.current = null;

    if (!swipe) return;

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (!swipe.active) return;

    const dx = event.clientX - swipe.startX;

    if (Math.abs(dx) < 40) return;

    setSlide((current) =>
      dx < 0 ? Math.max(0, current - 1) : Math.min(1, current + 1)
    );
  }

  const corner = {
    down: handleCornerDown,
    move: handleCornerMove,
    finish: finishCorner,
    click: handleCornerClick
  };

  return (
    <main
      ref={rootRef}
      className="pointer-events-none flex h-dvh w-full overflow-hidden bg-transparent font-sans text-[#354936]"
    >
      <section
        className={`terrarium-surface absolute overflow-hidden ${
          dragging || cornering ? "" : "terrarium-surface--animated"
        }`}
        style={{
          left: `${geometry.left}px`,
          bottom: `${geometry.bottom}px`,
          width: `${geometry.width}px`,
          height: `${geometry.height}px`,
          borderRadius: `${geometry.radius}px`
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit] border border-[#e6e8db] bg-[#f5f5ed] transition-opacity duration-300 ease-out motion-reduce:transition-none"
          style={{ opacity: progress }}
        />

        <div
          className={`absolute inset-0 flex flex-col overflow-hidden rounded-[inherit] ${
            expanded ? "" : "pointer-events-none"
          }`}
        >
          <div
            className="flex shrink-0 justify-center py-3 transition-opacity duration-300 ease-out motion-reduce:transition-none"
            style={{ opacity: 1 - progress }}
          >
            <div
              onPointerDown={handleDragDown}
              onPointerMove={handleDragMove}
              onPointerUp={(event) => finishDrag(event, true)}
              onPointerCancel={(event) => finishDrag(event, false)}
              className="pointer-events-auto relative h-1 w-10 cursor-ns-resize touch-none select-none rounded-full bg-[#b9c4b1] before:absolute before:-inset-3 before:content-['']"
            />
          </div>

          <div
            onPointerDown={handleSwipeStart}
            onPointerMove={handleSwipeMove}
            onPointerUp={handleSwipeEnd}
            onPointerCancel={(event) => {
              if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
                event.currentTarget.releasePointerCapture(event.pointerId);
              }

              swipeRef.current = null;
            }}
            className="min-h-0 pointer-events-none flex-1 overflow-hidden transition-opacity duration-300 ease-out motion-reduce:transition-none"
            style={{ opacity: 1 - progress }}
          >
            <div
              className="flex h-full w-[200%] transition-transform duration-200 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${slide * 50}%)` }}
            >
              <div
                className={`terrarium-slide h-full w-1/2 ${
                  slide === 0 ? "terrarium-slide--active" : ""
                }`}
              >
                <TodoSlide todo={state.todo} corner={corner} actions={actions} />
              </div>
              <div
                className={`terrarium-slide h-full w-1/2 ${
                  slide === 1 ? "terrarium-slide--active" : ""
                }`}
              >
                <PomodoroSlide
                  state={state}
                  now={now}
                  corner={corner}
                  actions={actions}
                  active={expanded && slide === SLIDES.indexOf("pomodoro")}
                />
              </div>
            </div>
          </div>

          <div
            className={`shrink-0 ${
              dragging || cornering
                ? ""
                : "transition-opacity duration-100 ease-out delay-[180ms] motion-reduce:transition-none"
            }`}
            style={{ opacity: cornering ? 0 : 1 - progress }}
          >
            <CarouselNav slide={slide} onChange={setSlide} />
          </div>

          {notice ? (
            <p
              role="status"
              aria-live="polite"
              className={`shrink-0 px-4 pb-3 text-center text-[10px] transition-opacity duration-300 ease-out motion-reduce:transition-none ${
                notice.error ? "text-[#b4675e]" : "text-[#879080]"
              }`}
              style={{ opacity: 1 - progress }}
            >
              {notice.message}
            </p>
          ) : null}
        </div>

        <button
          type="button"
          onClick={actions.expand}
          aria-label="Open Terrarium"
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ease-out motion-reduce:transition-none ${
            expanded ? "pointer-events-none" : "pointer-events-auto"
          }`}
          style={{ opacity: progress }}
        >
          <img
            src={logoUrl}
            alt=""
            className="h-3/4 w-3/4 rounded-full"
            style={{ imageRendering: "pixelated" }}
          />
        </button>
      </section>
    </main>
  );
}
