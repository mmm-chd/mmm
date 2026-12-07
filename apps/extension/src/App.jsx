import { useRef, useState } from "react";

const snapPoints = [40, 60, 100];

const workLabels = {
  idle: "● Idle",
  working: "● Working",
  ended: "● Ended"
};

function formatClock(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function App({ state, now, actions }) {
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const dragRef = useRef(null);

  const { work, view, pomodoro, todo, schedule } = state;
  const height = preview ?? view.height;
  const remaining = pomodoro.startedAt
    ? pomodoro.durationMs - (now - pomodoro.startedAt)
    : pomodoro.durationMs;
  const doneCount = todo.filter((task) => task.done).length;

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
      dragRef.current.startHeight +
      (delta / window.innerHeight) * 100;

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

  if (view.mode === "hidden") {
    return null;
  }

  if (view.mode === "rail") {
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

        <div className="min-h-0 flex-1 overflow-y-auto px-[clamp(16px,1.5vw,24px)] pb-5">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-lg font-bold">
              <span>🌱</span>
              <span>terrarium</span>
            </div>

            <button aria-label="Settings" className="text-xl text-[#526c50]">
              ⚙
            </button>
          </header>

          <section className="mb-5 mt-7">
            <p className="text-[10px] font-bold tracking-[1.4px] text-[#899681]">
              YOUR LITTLE WORKSPACE
            </p>
            <h1 className="mt-2 font-serif text-2xl">Good morning!</h1>
            <p className="mt-1 text-xs text-[#879080]">
              Let's make today a little more meaningful.
            </p>
          </section>

          <section className="mb-4 rounded-2xl border border-[#e6e8db] bg-[#fffef9] p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Work session</h2>
              <span className="text-[10px] text-[#6e956b]">
                {workLabels[work.state]}
              </span>
            </div>

            <div className="mt-5 text-center">
              <p className="font-serif text-5xl tracking-wider">
                {formatClock(remaining)}
              </p>
              <p className="mt-2 text-xs text-[#879080]">
                Focus on one thing at a time.
              </p>
            </div>

            {work.state === "working" ? (
              <button
                onClick={actions.end}
                className="mt-4 w-full rounded-xl bg-[#607c5a] py-3 text-xs font-semibold text-white"
              >
                End session
              </button>
            ) : work.state === "ended" ? (
              <button
                onClick={actions.more}
                className="mt-4 w-full rounded-xl bg-[#607c5a] py-3 text-xs font-semibold text-white"
              >
                10 minutes more
              </button>
            ) : (
              <button
                onClick={actions.start}
                className="mt-4 w-full rounded-xl bg-[#607c5a] py-3 text-xs font-semibold text-white"
              >
                Start focusing
              </button>
            )}
          </section>

          <section className="mb-4 rounded-2xl border border-[#e6e8db] bg-[#fffef9] p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Today's tasks</h2>
              <span className="text-xs text-[#879080]">
                {doneCount} / {todo.length}
              </span>
            </div>

            <div className="mt-5 grid gap-4">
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
          </section>

          <section className="rounded-2xl border border-[#e6e8db] bg-[#fffef9] p-4">
            <p className="text-[10px] font-bold tracking-wider text-[#899681]">
              YOUR WORKDAY
            </p>
            <h2 className="mt-2 font-serif text-lg">
              When are you calling it a day?
            </h2>
            <p className="mt-2 text-xs text-[#879080]">
              Set a gentle boundary for your work.
            </p>
            <p className="mt-4 font-serif text-3xl">{schedule.endTime}</p>
          </section>

          <footer className="py-5 text-center text-[10px] text-[#99a08e]">
            Made for a gentler workday 🌿
          </footer>
        </div>
      </section>
    </main>
  );
}
