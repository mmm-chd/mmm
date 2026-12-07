import { useEffect, useRef, useState } from "react";
import {
  extendEndTime,
  localDateKey,
  phaseDurationMs,
  remainingMs
} from "./pomodoro.js";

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

function TodoSlide({ todo, actions }) {
  const doneCount = todo.filter((task) => task.done).length;

  return (
    <div className="h-full overflow-y-auto px-[clamp(16px,1.5vw,24px)] pb-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-sm font-semibold">Today's tasks</h2>
        <span className="text-xs text-[#879080]">
          {doneCount} / {todo.length}
        </span>
      </div>

      {todo.length === 0 ? (
        <p className="mt-10 text-center text-xs text-[#879080]">
          No tasks today
        </p>
      ) : (
        <div className="mt-4 grid gap-3">
          {todo.map((task) => (
            <label key={task.id} className="flex items-center gap-3 text-xs">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => actions.toggleTask(task.id)}
                className="accent-[#6c8964]"
              />
              <span className={task.done ? "text-[#a2a99b] line-through" : ""}>
                {task.title}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

function PomodoroSlide({ state, now, actions }) {
  const { work, pomodoro, config } = state;
  const remaining = pomodoro.phase
    ? remainingMs(pomodoro, now)
    : work.state === "working"
      ? 0
      : phaseDurationMs("work", config);
  const phaseLabel = pomodoro.phase === "break" ? "Break" : "Focus";
  const endTime =
    work.state === "working" || pomodoro.phase
      ? pomodoro.endTime
      : effectiveEndTime(state, now);

  return (
    <div className="flex h-full flex-col items-center justify-center px-[clamp(16px,1.5vw,24px)] pb-4 text-center">
      <p className="text-[10px] font-bold tracking-[1.4px] text-[#899681]">
        {phaseLabel.toUpperCase()}
      </p>
      <p className="mt-1 font-serif text-[clamp(2.5rem,8vw,4rem)] tracking-wider">
        {formatClock(remaining)}
      </p>
      <p className="mt-1 text-xs text-[#879080]">
        Set {pomodoro.setIndex} / {pomodoro.totalSets}
      </p>
      <p className="text-xs text-[#879080]">Ends at {endTime}</p>

      {work.state === "working" ? (
        <button
          onClick={actions.end}
          className="mt-4 w-full max-w-[220px] rounded-xl bg-[#607c5a] py-2.5 text-xs font-semibold text-white"
        >
          End session
        </button>
      ) : (
        <button
          onClick={actions.start}
          className="mt-4 w-full max-w-[220px] rounded-xl bg-[#607c5a] py-2.5 text-xs font-semibold text-white"
        >
          Start
        </button>
      )}
    </div>
  );
}

function CarouselNav({ slide, onChange }) {
  return (
    <nav className="flex shrink-0 items-center justify-center gap-3 border-t border-[#e6e8db] px-4 py-3">
      <button
        type="button"
        onClick={() => onChange(SLIDES.indexOf("todo"))}
        disabled={slide === 0}
        aria-label="Go to To-do"
        className={`flex h-8 w-8 items-center justify-center text-lg text-[#526c50] ${
          slide === 0 ? "invisible" : ""
        }`}
      >
        ‹
      </button>

      {SLIDES.map((name, index) => (
        <button
          key={name}
          type="button"
          onClick={() => onChange(index)}
          aria-label={name === "todo" ? "Go to To-do" : "Go to Pomodoro"}
          aria-current={slide === index ? "true" : undefined}
          className={`h-2 w-2 rounded-full ${
            slide === index ? "bg-[#607c5a]" : "bg-[#c9d1c3]"
          }`}
        />
      ))}

      <button
        type="button"
        onClick={() => onChange(SLIDES.indexOf("pomodoro"))}
        disabled={slide === SLIDES.indexOf("pomodoro")}
        aria-label="Go to Pomodoro"
        className={`flex h-8 w-8 items-center justify-center text-lg text-[#526c50] ${
          slide === SLIDES.indexOf("pomodoro") ? "invisible" : ""
        }`}
      >
        ›
      </button>
    </nav>
  );
}

export default function App({ state, now, actions }) {
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const [slide, setSlide] = useState(1);
  const dragRef = useRef(null);
  const swipeRef = useRef(null);

  const { view } = state;
  const height = preview ?? view.height;

  useEffect(() => {
    if (view.mode === "sheet") setSlide(1);
  }, [view.mode]);

  function handlePointerDown(event) {
    event.currentTarget.setPointerCapture(event.pointerId);

    dragRef.current = {
      startY: event.clientY,
      startHeight: height
    };

    setPreview(height);
    setDragging(true);
  }

  function handlePointerMove(event) {
    if (!dragRef.current) return;

    const delta = dragRef.current.startY - event.clientY;
    const nextHeight =
      dragRef.current.startHeight + (delta / window.innerHeight) * 100;

    setPreview(Math.min(100, Math.max(20, nextHeight)));
  }

  function handlePointerUp() {
    if (!dragRef.current) return;

    if (height <= 20) {
      actions.collapse();
    } else {
      actions.commitHeight(
        snapPoints.reduce((nearest, point) =>
          Math.abs(point - height) < Math.abs(nearest - height)
            ? point
            : nearest
        )
      );
    }

    dragRef.current = null;
    setPreview(null);
    setDragging(false);
  }

  function handleSwipeStart(event) {
    swipeRef.current = {
      x: event.clientX,
      y: event.clientY
    };
  }

  function handleSwipeEnd(event) {
    const start = swipeRef.current;

    swipeRef.current = null;

    if (!start) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;

    setSlide((current) =>
      dx < 0 ? Math.max(0, current - 1) : Math.min(1, current + 1)
    );
  }

  if (view.mode !== "sheet") {
    return (
      <main className="pointer-events-none flex h-dvh w-full items-end justify-end pb-24">
        <button
          type="button"
          onClick={actions.expand}
          aria-label="Open Terrarium"
          className="pointer-events-auto mr-3 flex h-[clamp(44px,3vw,56px)] w-[clamp(44px,3vw,56px)] items-center justify-center rounded-full border border-[#e6e8db] bg-[#f5f5ed] text-lg shadow-xl"
        >
          🌱
        </button>
      </main>
    );
  }

  return (
    <main className="pointer-events-none flex h-dvh w-full flex-col overflow-hidden bg-transparent font-sans text-[#354936]">
      <div className="min-h-0 flex-1" />

      <section
        style={{ height: `${height}%` }}
        className={`pointer-events-auto flex w-full shrink-0 flex-col overflow-hidden rounded-t-2xl border border-b-0 border-[#e6e8db] bg-[#f5f5ed] shadow-2xl ${
          dragging ? "" : "transition-[height] duration-200 ease-out"
        }`}
      >
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="flex shrink-0 cursor-ns-resize touch-none select-none justify-center py-3"
        >
          <div className="h-1 w-10 rounded-full bg-[#b9c4b1]" />
        </div>

        <header className="flex shrink-0 items-center px-[clamp(16px,1.5vw,24px)] pb-3">
          <div className="flex items-center gap-2 text-lg font-bold">
            <span>🌱</span>
            <span>terrarium</span>
          </div>
        </header>

        <div
          onPointerDown={handleSwipeStart}
          onPointerUp={handleSwipeEnd}
          onPointerCancel={() => {
            swipeRef.current = null;
          }}
          className="min-h-0 flex-1 touch-pan-y overflow-hidden"
        >
          <div
            className="flex h-full w-[200%] transition-transform duration-200 ease-out"
            style={{ transform: `translateX(-${slide * 50}%)` }}
          >
            <div className="h-full w-1/2">
              <TodoSlide todo={state.todo} actions={actions} />
            </div>
            <div className="h-full w-1/2">
              <PomodoroSlide state={state} now={now} actions={actions} />
            </div>
          </div>
        </div>

        <CarouselNav slide={slide} onChange={setSlide} />
      </section>
    </main>
  );
}
