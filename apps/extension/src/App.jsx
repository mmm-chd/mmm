import { useEffect, useRef, useState } from "react";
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

function TodoSlide({ todo, actions }) {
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
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[#e6e8db] bg-[#fffef9] px-[clamp(16px,1.5vw,24px)] py-4">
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

function PomodoroSlide({ state, now, actions, active }) {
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
        className="relative isolate flex aspect-square flex-col items-center justify-center overflow-hidden rounded-full border border-[#e6e8db] bg-[#f5f5ed] text-center shadow-sm"
        style={{ width: "min(100%, 100cqh)", padding: "7cqmin" }}
      >
        <PomodoroDecoration active={active} />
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
    <nav className="flex shrink-0 items-center justify-center gap-3 px-4 pb-4 pt-2">
      <button
        type="button"
        onClick={() => onChange(SLIDES.indexOf("todo"))}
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
    if (view.mode !== "sheet") setSlide(1);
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
      <main className="pointer-events-none flex h-dvh w-full items-center justify-end">
        <button
          type="button"
          onClick={actions.expand}
          aria-label="Open Terrarium"
          className="pointer-events-auto flex h-[88px] w-11 items-center justify-center rounded-l-xl border border-r-0 border-[#e6e8db] bg-[#f5f5ed] text-2xl text-[#607c5a] shadow-md"
        >
          ‹
        </button>
      </main>
    );
  }

  return (
    <main className="pointer-events-none flex h-dvh w-full flex-col overflow-hidden bg-transparent font-sans text-[#354936]">
      <div className="min-h-0 flex-1" />

      <section
        style={{ height: `${height}%` }}
        className={`pointer-events-auto flex w-full shrink-0 flex-col overflow-hidden ${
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
              <PomodoroSlide
                state={state}
                now={now}
                actions={actions}
                active={slide === SLIDES.indexOf("pomodoro")}
              />
            </div>
          </div>
        </div>

        <CarouselNav slide={slide} onChange={setSlide} />
      </section>
    </main>
  );
}
