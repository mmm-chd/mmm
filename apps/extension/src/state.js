import { WORK_STATE } from "@techcom/shared";

const KEY = "terrarium";
const VERSION = 1;

const TRANSITIONS = {
  [WORK_STATE.IDLE]: [WORK_STATE.WORKING],
  [WORK_STATE.WORKING]: [WORK_STATE.ENDED],
  [WORK_STATE.ENDED]: [WORK_STATE.WORKING]
};

const DEFAULT_TASKS = [
  { id: 1, title: "Review project requirements", done: true },
  { id: 2, title: "Work on development", done: false },
  { id: 3, title: "Check today's progress", done: false }
];

const DEFAULT_STATE = {
  version: VERSION,
  view: { mode: "hidden", height: 40 },
  work: {
    state: WORK_STATE.IDLE,
    sessionId: null,
    startedAt: null,
    endedAt: null,
    focusSessions: 0
  },
  todo: DEFAULT_TASKS,
  pomodoro: { startedAt: null, durationMs: 25 * 60 * 1000 },
  schedule: { endTime: "17:00" }
};

function newSessionId() {
  if (typeof crypto?.randomUUID === "function") return crypto.randomUUID();

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function normalize(stored) {
  const state = stored && typeof stored === "object" ? stored : {};

  const work = { ...DEFAULT_STATE.work, ...(state.work ?? {}) };

  if (!TRANSITIONS[work.state]) work.state = WORK_STATE.IDLE;

  return {
    version: VERSION,
    view: { ...DEFAULT_STATE.view, ...(state.view ?? {}) },
    work,
    todo: Array.isArray(state.todo) ? state.todo : DEFAULT_STATE.todo,
    pomodoro: { ...DEFAULT_STATE.pomodoro, ...(state.pomodoro ?? {}) },
    schedule: { ...DEFAULT_STATE.schedule, ...(state.schedule ?? {}) }
  };
}

export function dueAt(endTime, startedAt) {
  if (!startedAt) return null;

  const [hours, minutes] = String(endTime).split(":").map(Number);

  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;

  const end = new Date();
  end.setHours(hours, minutes, 0, 0);

  // a session started after today's end time should not end immediately
  if (startedAt >= end.getTime()) return null;

  return end.getTime();
}

export async function loadState() {
  try {
    const stored = await chrome.storage.local.get(KEY);
    return normalize(stored[KEY]);
  } catch {
    return normalize(null);
  }
}

export function onStateChange(callback) {
  function handle(changes, area) {
    if (area !== "local" || !changes[KEY]) return;

    callback(normalize(changes[KEY].newValue));
  }

  chrome.storage.onChanged.addListener(handle);

  return () => chrome.storage.onChanged.removeListener(handle);
}

async function updateState(mutate) {
  try {
    const stored = await chrome.storage.local.get(KEY);
    const next = mutate(normalize(stored[KEY]));

    if (next) await chrome.storage.local.set({ [KEY]: next });

    return next;
  } catch {
    return null;
  }
}

export function setView(patch) {
  return updateState((state) => ({ ...state, view: { ...state.view, ...patch } }));
}

export function transitionWork(target) {
  return updateState((state) => {
    if (!TRANSITIONS[state.work.state]?.includes(target)) return null;

    const now = Date.now();

    if (target === WORK_STATE.WORKING) {
      return {
        ...state,
        work: {
          ...state.work,
          state: target,
          sessionId: newSessionId(),
          startedAt: now,
          endedAt: null
        },
        pomodoro: { ...state.pomodoro, startedAt: now }
      };
    }

    return {
      ...state,
      work: { ...state.work, state: target, endedAt: now },
      pomodoro: { ...state.pomodoro, startedAt: null }
    };
  });
}

export function endWorkIfDue(now = Date.now()) {
  return updateState((state) => {
    if (state.work.state !== WORK_STATE.WORKING) return null;

    const due = dueAt(state.schedule.endTime, state.work.startedAt);

    if (!due || now < due) return null;

    return {
      ...state,
      work: { ...state.work, state: WORK_STATE.ENDED, endedAt: due },
      pomodoro: { ...state.pomodoro, startedAt: null }
    };
  });
}

export function toggleTask(id) {
  return updateState((state) => ({
    ...state,
    todo: state.todo.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    )
  }));
}

export function startPomodoro() {
  return updateState((state) =>
    state.pomodoro.startedAt
      ? null
      : { ...state, pomodoro: { ...state.pomodoro, startedAt: Date.now() } }
  );
}

export function completePomodoro(startedAt) {
  return updateState((state) => {
    if (state.pomodoro.startedAt !== startedAt) return null;

    return {
      ...state,
      pomodoro: { ...state.pomodoro, startedAt: null },
      work: {
        ...state.work,
        focusSessions: state.work.focusSessions + 1
      }
    };
  });
}
