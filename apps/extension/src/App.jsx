import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Application, Graphics } from "pixi.js";
import {
  extendEndTime,
  isBeforeWorkday,
  isWorkdayOver,
  localDateKey,
  phaseDurationMs,
  remainingMs,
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
    state.workday.date === localDateKey(now, state.config.timezone)
      ? state.workday.extraMinutes
      : 0;

  return extra > 0
    ? extendEndTime(state.config.endTime, extra)
    : state.config.endTime;
}

const MARGIN = 16; // jarak frame ke tepi, dipakai Pixi dan layout CSS

function drawFrame(frame, w, h) {
  frame.clear();

  // seeded random supaya serat kayu tidak berubah tiap redraw
  let seed = 11;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  // Outline luar + dasar kayu
  frame.rect(0, 0, w, h).fill(0x2b1a12);
  frame.rect(4, 4, w - 8, h - 8).fill(0x8a5330);

  // Papan horizontal
  const plank = 30;
  for (let y = 4; y < h - 4; y += plank) {
    const ph = Math.min(plank, h - 4 - y);
    frame.rect(4, y, w - 8, 3).fill(0xa6683c); // highlight atas
    if (ph > 6) frame.rect(4, y + ph - 4, w - 8, 4).fill(0x6b3d22); // sambungan

    // serat kayu: garis pendek acak
    for (let i = 0; i < Math.floor(w / 28); i += 1) {
      const gx = 8 + rand() * (w - 40);
      const gy = y + 8 + rand() * Math.max(1, ph - 18);
      frame.rect(gx, gy, 10 + rand() * 18, 3).fill(0x74441f);
    }
  }

  // Bevel luar
  frame.rect(4, 4, w - 8, 3).fill(0xc28a50);
  frame.rect(4, 4, 3, h - 8).fill(0xb07842);
  frame.rect(w - 7, 4, 3, h - 8).fill(0x5e3318);
  frame.rect(4, h - 7, w - 8, 3).fill(0x5e3318);

  // Papan nama (header)
  const sx = MARGIN;
  const sw = w - MARGIN * 2;
  frame.rect(sx, 14, sw, 40).fill(0x2b1a12);
  frame.rect(sx + 3, 17, sw - 6, 34).fill(0x7a4627);
  frame.rect(sx + 3, 17, sw - 6, 4).fill(0xa6683c);
  frame.rect(sx + 3, 47, sw - 6, 4).fill(0x5e3318);
  // paku di ujung papan nama
  frame.rect(sx + 8, 30, 4, 4).fill(0xe8c690);
  frame.rect(sx + sw - 12, 30, 4, 4).fill(0xe8c690);

  // Panel gelap (wadah list)
  const py = 64;
  const pw = w - MARGIN * 2;
  const ph = h - py - MARGIN;
  frame.rect(sx, py, pw, ph).fill(0x2b1a12);
  frame.rect(sx + 3, py + 3, pw - 6, ph - 6).fill(0x3d2519);
  frame.rect(sx + 3, py + 3, pw - 6, 3).fill(0x2b1a12); // bayangan dalam atas
  frame.rect(sx + 3, py + ph - 6, pw - 6, 3).fill(0x56341f); // highlight dalam bawah

  // Daun kecil menjuntai di tepi atas
  const leaves = [
    [6, 2],
    [22, 6],
    [w * 0.38, 3],
    [w * 0.62, 5],
    [w - 30, 2],
    [w - 12, 8],
  ];
  for (const [lx, ly] of leaves) {
    frame.rect(lx, ly, 10, 8).fill(0x4f8a3a);
    frame.rect(lx + 2, ly - 2, 6, 3).fill(0x6fb04a);
    frame.rect(lx + 6, ly + 4, 4, 4).fill(0x3b6b2c);
  }
}

function TodoEditor({
  value,
  onChange,
  onSave,
  onCancel,
  placeholder,
  allowEmpty = false,
  saveOnBlur = false,
}) {
  const cancelRef = useRef(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
      onBlur={
        saveOnBlur
          ? (event) => {
              if (cancelRef.current) return;
              if (!event.currentTarget.contains(event.relatedTarget)) onSave();
            }
          : undefined
      }
      className="border-2 border-[#2b1a12] bg-[#e8c690] p-[8px] shadow-[0_3px_0_#2b1a12]"
    >
      <input
        autoFocus
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            cancelRef.current = true;
            onCancel();
          }
        }}
        placeholder={placeholder}
        aria-label={placeholder}
        className="font-pixel w-full border-2 border-[#2b1a12] bg-[#fff3d0] px-[8px] py-[5px] text-[13px] text-[#3d2519] outline-none placeholder:text-[#a58b64] focus:bg-white"
      />
      <div className="mt-[8px] flex justify-end gap-[8px]">
        <button
          type="button"
          onClick={onCancel}
          className="font-pixel border-2 border-[#2b1a12] bg-[#a6683c] px-[10px] py-[3px] text-[11px] font-bold uppercase tracking-wider text-[#fff3d0] shadow-[0_2px_0_#2b1a12] active:translate-y-[2px] active:shadow-none"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!allowEmpty && !value.trim()}
          className="font-pixel border-2 border-[#2b1a12] bg-[#e8a63e] px-[10px] py-[3px] text-[11px] font-bold uppercase tracking-wider text-[#2b1a12] shadow-[0_2px_0_#9a5a22] active:translate-y-[2px] active:shadow-none disabled:opacity-40"
        >
          Save
        </button>
      </div>
    </form>
  );
}

function TodoSlide({ todo, corner, actions }) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState("");

  const frameRef = useRef(null);
  const doneCount = todo.filter((task) => task.done).length;

  // PIXI.JS FRAME: digambar ulang tiap ukuran berubah
  useEffect(() => {
    const host = frameRef.current;
    if (!host) return undefined;

    let app;
    let frame;
    let observer;
    let disposed = false;

    async function initFrame() {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);

      app = new Application();

      await app.init({
        width,
        height,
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

      const canvas = app.canvas;
      canvas.style.position = "absolute";
      canvas.style.inset = "0";
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.imageRendering = "pixelated";
      canvas.style.pointerEvents = "none";
      host.appendChild(canvas);

      frame = new Graphics();
      app.stage.addChild(frame);
      drawFrame(frame, width, height);
      app.renderer.render(app.stage);

      let lastW = width;
      let lastH = height;

      observer = new ResizeObserver(() => {
        if (disposed || !app) return;

        const w = Math.max(1, host.clientWidth);
        const h = Math.max(1, host.clientHeight);

        // Lewati kalau ukuran sebenarnya tidak berubah.
        if (w === lastW && h === lastH) return;
        lastW = w;
        lastH = h;

        app.renderer.resize(w, h);
        drawFrame(frame, w, h);
        // Render langsung supaya tidak ada frame kosong di antara resize dan draw.
        app.renderer.render(app.stage);
      });
      observer.observe(host);
    }

    initFrame();

    return () => {
      disposed = true;
      observer?.disconnect();
      app?.destroy(true);
    };
  }, []);

  function startAdd() {
    setAdding(true);
    setDraft("");
    setEditingId(null);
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
    setAdding(false);
  }

  function saveEdit() {
    if (editingId === null) return;

    const title = editDraft.trim();

    if (title) {
      actions.updateTask(editingId, title);
    } else {
      actions.deleteTask(editingId);
    }

    setEditingId(null);
    setEditDraft("");
  }

  return (
    <div className="pointer-events-auto touch-pan-y relative h-full min-h-0 overflow-hidden">
      {/* PIXI FRAME */}
      <div
        ref={frameRef}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* CONTENT: margin sama dengan MARGIN di drawFrame */}
      <div className="relative z-10 flex h-full min-h-0 flex-col px-[16px] pt-[14px] pb-[16px]">
        <CornerHandle corner={corner} className="left-0 top-0" />

        {/* Papan nama */}
        <div className="flex h-[40px] shrink-0 items-center justify-between px-[14px]">
          <h2 className="font-pixel text-[16px] font-bold uppercase tracking-[0.12em] text-[#f6c667] [text-shadow:2px_2px_0_#2b1a12]">
            Today's tasks
          </h2>

          <span className="font-pixel border-2 border-[#2b1a12] bg-[#e8a63e] px-[6px] py-[1px] text-[12px] font-bold text-[#2b1a12] shadow-[0_2px_0_#9a5a22]">
            {doneCount}/{todo.length}
          </span>
        </div>

        {/* Panel gelap */}
        <div className="mt-[10px] flex min-h-0 flex-1 flex-col px-[10px] pt-[10px] pb-[10px]">
          {adding && (
            <div className="mb-[10px] shrink-0">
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

          <div className="pixel-scroll min-h-0 flex-1 overflow-y-auto pr-[4px]">
            {todo.length === 0 ? (
              !adding && (
                <p className="font-pixel mt-[32px] text-center text-[13px] uppercase tracking-wider text-[#a58b64]">
                  No tasks today
                </p>
              )
            ) : (
              <div className="grid gap-[8px] pb-[3px]">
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
                        allowEmpty
                        saveOnBlur
                      />
                    );
                  }

                  return (
                    <div
                      key={task.id}
                      onClick={() => startEdit(task)}
                      className={`cursor-text border-2 border-[#2b1a12] px-[10px] py-[7px] shadow-[0_3px_0_#2b1a12] transition-transform hover:-translate-y-[1px] ${
                        task.done
                          ? "bg-[#b89a6a]"
                          : "bg-[#e8c690] hover:bg-[#f0d3a0]"
                      }`}
                    >
                      <div className="flex items-center gap-[10px]">
                        <input
                          type="checkbox"
                          checked={task.done}
                          onClick={(event) => event.stopPropagation()}
                          onChange={() => actions.toggleTask(task.id)}
                          aria-label={`Toggle ${task.title}`}
                          className="h-[16px] w-[16px] shrink-0 cursor-pointer appearance-none border-2 border-[#2b1a12] bg-[#fff3d0] checked:bg-[#5f9e43] checked:shadow-[inset_0_0_0_2px_#fff3d0]"
                        />

                        <button
                          type="button"
                          className={`font-pixel min-w-0 flex-1 truncate text-left text-[13px] ${
                            task.done
                              ? "text-[#6b5535] line-through"
                              : "text-[#3d2519]"
                          }`}
                        >
                          {task.title}
                        </button>
                      </div>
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
              className="font-pixel mt-[10px] shrink-0 border-2 border-[#2b1a12] bg-[#e8a63e] px-[12px] py-[8px] text-[13px] font-bold uppercase tracking-[0.14em] text-[#2b1a12] shadow-[0_4px_0_#9a5a22] transition-transform hover:bg-[#f0b24c] active:translate-y-[4px] active:shadow-none"
            >
              + Add task
            </button>
          )}
        </div>
      </div>
    </div>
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
      className={`absolute z-10 h-[32px] w-[32px] cursor-nwse-resize touch-none select-none ${className}`}
    />
  );
}

function PomodoroSlide({
  state,
  now,
  corner,
  actions,
  active,
  circleRef,
  offline,
}) {
  const { work, pomodoro, config } = state;
  const [decorationReady, setDecorationReady] = useState(false);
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
  const workdayOver =
    work.state !== "working" && isWorkdayOver(now, endTime, config.timezone);
  const beforeWorkday =
    work.state !== "working" &&
    isBeforeWorkday(now, config.startTime, config.timezone);
  const startDisabled = workdayOver || beforeWorkday;

  return (
    <div
      className="flex h-full w-full items-center justify-center overflow-visible p-[4px]"
      style={{ containerType: "size" }}
    >
      <div
        ref={circleRef}
        className={`pointer-events-auto touch-pan-y relative isolate flex aspect-square items-center justify-center ${
          decorationReady
            ? ""
            : "rounded-full border border-[var(--color-secondary)] bg-[var(--color-paper)] shadow-sm"
        }`}
        style={{ width: "min(100%, 100cqh)" }}
      >
        <PomodoroDecoration active={active} onReady={setDecorationReady} />
        <div
          className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-full text-center"
          style={{ padding: "7cqmin" }}
        >
          <CornerHandle
            corner={corner}
            className="left-[18%] top-[18%] -translate-x-1/2 -translate-y-1/2"
          />
          <p
            className="font-semibold text-[var(--color-primary)]"
            style={{
              fontSize: "clamp(9px, 3cqmin, 13px)",
              letterSpacing: "0.16em",
            }}
          >
            {phaseLabel}
          </p>
          <p
            className="font-serif tracking-wider"
            style={{
              fontSize: "clamp(30px, 16cqmin, 72px)",
              lineHeight: 1,
            }}
          >
            {formatClock(remaining)}
          </p>
          <p
            className="mt-[4px] text-[var(--color-secondary)]"
            style={{ fontSize: "clamp(10px, 3.4cqmin, 14px)" }}
          >
            Set {pomodoro.setIndex} / {pomodoro.totalSets}
          </p>
          {offline ? (
            <p
              className="mt-[4px] flex items-center gap-[4px] text-[var(--color-danger)]"
              style={{ fontSize: "clamp(9px, 2.8cqmin, 12px)" }}
            >
              <span className="inline-block h-[6px] w-[6px] rounded-full bg-current" />
              Offline mode
            </p>
          ) : null}
          <p
            className="text-[var(--color-secondary)]"
            style={{ fontSize: "clamp(10px, 3.4cqmin, 14px)" }}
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
              className="mt-[8px] rounded-[12px] bg-[var(--color-primary)] font-semibold text-[color:var(--color-paper-raised)] transition-colors duration-[120ms] hover:bg-[var(--color-primary-hover)]"
              style={{
                padding: "2.2cqmin 5cqmin",
                fontSize: "clamp(10px, 3.2cqmin, 13px)",
              }}
            >
              End session
            </button>
          ) : (
            <button
              onClick={actions.start}
              disabled={startDisabled}
              className="mt-[8px] rounded-[12px] bg-[var(--color-primary)] font-semibold text-[color:var(--color-paper-raised)] transition-colors duration-[120ms] hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-40"
              style={{
                padding: "2.2cqmin 5cqmin",
                fontSize: "clamp(10px, 3.2cqmin, 13px)",
              }}
            >
              Start
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function CarouselNav({ slide, onChange }) {
  return (
    <nav
      aria-label="Slides"
      className="flex shrink-0 items-center justify-center gap-[4px] px-[16px] pb-[16px] pt-[8px]"
    >
      {SLIDES.map((name, index) => (
        <button
          key={name}
          type="button"
          onClick={() => onChange(index)}
          aria-label={name === "todo" ? "Go to To-do" : "Go to Pomodoro"}
          aria-current={slide === index ? "true" : undefined}
          className="pointer-events-auto flex h-[32px] w-[32px] items-center justify-center"
        >
          <span
            className={`h-[8px] w-[8px] rounded-full ${
              slide === index
                ? "bg-[var(--color-primary)]"
                : "bg-[var(--color-dim)]"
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
// Matches the surface geometry transition in styles.css.
const MORPH_MS = 280;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(from, to, progress) {
  return from + (to - from) * progress;
}

export default function App({ state, now, offline, actions }) {
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const [cornering, setCornering] = useState(false);
  const [cornerProgress, setCornerProgress] = useState(null);
  // The Pomodoro slide morphs its own circle instead of the rectangular panel.
  const [circleMorph, setCircleMorph] = useState(false);
  const [snap, setSnap] = useState(false);
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));
  // The overlay host is a right-anchored strip, so the widget is positioned
  // inside its own width, not the viewport width.
  const [containerWidth, setContainerWidth] = useState(() => window.innerWidth);
  const rootRef = useRef(null);
  const dragRef = useRef(null);
  const swipeRef = useRef(null);
  const cornerRef = useRef(null);
  const suppressCornerClickRef = useRef(false);
  const morphTimerRef = useRef(null);
  const circleBoxRef = useRef(null);
  const circleRef = useRef(null);

  const { view } = state;
  // The active slide lives in shared state so every tab shows the same slide.
  const slide = view.slide;
  const setSlide = actions.commitSlide;
  const expanded = view.mode === "expanded";
  const height = preview ?? view.height;
  const expandedHeight = Math.min(
    viewport.height,
    Math.max(120, Math.round((viewport.height * height) / 100)),
  );
  const minimizedSize = Math.min(
    56,
    Math.max(44, Math.round(Math.min(viewport.width, viewport.height) * 0.12)),
  );
  const logoUrl = chrome.runtime.getURL("icon-128.png");

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) return undefined;

    setContainerWidth(root.clientWidth);

    const observer = new ResizeObserver(() =>
      setContainerWidth(root.clientWidth),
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

  // The circle layout survives one transition after the finger lifts, then
  // snaps back to the panel box, which is invisible at rest.
  useEffect(() => {
    if (!snap) return undefined;

    const id = setTimeout(() => setSnap(false), 50);

    return () => clearTimeout(id);
  }, [snap]);

  useEffect(() => () => clearTimeout(morphTimerRef.current), []);

  const progress = cornerProgress ?? (expanded ? 0 : 1);
  const base = (circleMorph && circleBoxRef.current) || {
    left: 0,
    bottom: 0,
    width: containerWidth,
    height: expandedHeight,
    radius: 16,
  };
  const geometry = {
    left: lerp(
      base.left,
      containerWidth - minimizedSize - MINIMIZED_MARGIN,
      progress,
    ),
    width: lerp(base.width, minimizedSize, progress),
    height: lerp(base.height, minimizedSize, progress),
    bottom: lerp(base.bottom, MINIMIZED_MARGIN, progress),
    radius: lerp(base.radius, minimizedSize / 2, progress),
  };

  function handleDragDown(event) {
    dragRef.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startHeight: height,
      lastHeight: height,
      active: false,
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
      100,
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
          : nearest,
      );

      actions.commitHeight(target);
    }

    dragRef.current = null;
    setPreview(null);
    setDragging(false);
  }

  function handleCornerDown(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const host = rootRef.current?.getBoundingClientRect();
    const circle =
      host && slide === SLIDES.indexOf("pomodoro")
        ? circleRef.current?.getBoundingClientRect()
        : null;

    // Slide padding is 4px per side, so the surface box is 8px larger than the
    // circle it holds.
    circleBoxRef.current = circle
      ? {
          left: circle.left - host.left - 4,
          bottom: host.bottom - circle.bottom - 4,
          width: circle.width + 8,
          height: circle.width + 8,
          radius: (circle.width + 8) / 2,
        }
      : null;

    cornerRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      progress: 0,
      active: false,
      vectorX: viewport.width - MINIMIZED_MARGIN - rect.left,
      vectorY: viewport.height - MINIMIZED_MARGIN - rect.top,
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

      if (circleBoxRef.current) setCircleMorph(true);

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
            1,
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

      const minimized = commit && corner.progress >= CORNER_THRESHOLD;

      if (minimized) {
        setCornerProgress(1);
        actions.minimize();
      } else {
        setCornerProgress(null);
      }

      if (circleBoxRef.current) {
        clearTimeout(morphTimerRef.current);
        morphTimerRef.current = setTimeout(() => {
          // A canceled morph has to snap back to the panel layout; a committed
          // one already lands on the minimized box.
          if (!minimized) setSnap(true);
          setCircleMorph(false);
        }, MORPH_MS);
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
      active: false,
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

    setSlide(clamp(slide + (dx < 0 ? -1 : 1), 0, SLIDES.length - 1));
  }

  const corner = {
    down: handleCornerDown,
    move: handleCornerMove,
    finish: finishCorner,
    click: handleCornerClick,
  };

  return (
    <main
      ref={rootRef}
      className="pointer-events-none flex h-dvh w-full overflow-hidden bg-transparent font-sans text-[var(--color-ink)]"
    >
      <section
        className={`terrarium-surface absolute overflow-hidden ${
          dragging || cornering || snap ? "" : "terrarium-surface--animated"
        }`}
        style={{
          left: `${geometry.left}px`,
          bottom: `${geometry.bottom}px`,
          width: `${geometry.width}px`,
          height: `${geometry.height}px`,
          borderRadius: `${geometry.radius}px`,
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit] border border-[var(--color-secondary)] bg-[var(--color-paper)] transition-opacity duration-300 ease-out motion-reduce:transition-none"
          style={{ opacity: progress }}
        />

        <div
          className={`absolute inset-0 flex flex-col overflow-hidden rounded-[inherit] ${
            expanded ? "" : "pointer-events-none"
          }`}
        >
          <div
            className={`${
              circleMorph ? "hidden" : "flex"
            } relative shrink-0 items-center justify-center py-[12px] transition-opacity duration-300 ease-out motion-reduce:transition-none`}
            style={{ opacity: 1 - progress }}
          >
            {/* Resize handle — tetap seperti sebelumnya */}
            <div
              onPointerDown={handleDragDown}
              onPointerMove={handleDragMove}
              onPointerUp={(event) => finishDrag(event, true)}
              onPointerCancel={(event) => finishDrag(event, false)}
              className="pointer-events-auto relative h-[4px] w-[40px] cursor-ns-resize touch-none select-none rounded-full bg-[var(--color-secondary)] before:absolute before:-inset-[12px] before:content-['']"
            />

            {/* Minimize button */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                actions.minimize();
              }}
              aria-label="Minimize Terrarium"
              title="Minimize Terrarium"
              className="
    pointer-events-auto absolute right-[16px] top-1/2 z-[9999]
    flex h-[34px] w-[34px] -translate-y-1/2
    items-center justify-center
    rounded-full
    border-[3px] border-[#3b2418]
    bg-[#9b6338]
    text-[#f5d49a]
    shadow-[inset_0_2px_0_#c18a55,inset_0_-3px_0_#704326,0_3px_0_#2b1a12]
    transition-transform
    hover:bg-[#ad7546]
    active:translate-y-[calc(-50%+2px)]
    active:shadow-[inset_0_2px_0_#8b5833,0_1px_0_#2b1a12]
  "
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <path
                  d="M2 5H5V8H7V10H9V8H11V5H14V9H12V11H10V13H6V11H4V9H2V5Z"
                  fill="currentColor"
                />
              </svg>
            </button>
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
                <TodoSlide
                  todo={state.todo}
                  corner={corner}
                  actions={actions}
                />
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
                  circleRef={circleRef}
                  offline={offline}
                  active={expanded && slide === SLIDES.indexOf("pomodoro")}
                />
              </div>
            </div>
          </div>

          <div
            className={`shrink-0 ${circleMorph ? "hidden" : ""} ${
              dragging || cornering
                ? ""
                : "transition-opacity duration-100 ease-out delay-[180ms] motion-reduce:transition-none"
            }`}
            style={{ opacity: cornering ? 0 : 1 - progress }}
          >
            <CarouselNav slide={slide} onChange={setSlide} />
          </div>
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
            src={chrome.runtime.getURL("icon.png")}
            alt="Hesper"
            className="h-3/4 w-3/4 rounded-full"
            style={{ imageRendering: "pixelated" }}
          />
        </button>
      </section>
    </main>
  );
}
