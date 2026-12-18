import { WORK_STATE, workdayEndAt } from "@techcom/shared";
import {
  DEFAULT_CONFIG,
  clampPhaseEnd,
  completionKey,
  extendEndTime,
  localDateKey,
  nextStep,
  phaseDurationMs,
  sanitizeConfig,
  workdayEnd
} from "./pomodoro.js";

const KEY = "terrarium";
const VERSION = 3;

const WORK_STATES = new Set(Object.values(WORK_STATE));

const DEFAULT_TASKS = [
  { id: 1, title: "Review project requirements", done: true },
  { id: 2, title: "Work on development", done: false },
  { id: 3, title: "Check today's progress", done: false }
];

function newSessionId() {
  if (typeof crypto?.randomUUID === "function") return crypto.randomUUID();

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function newTaskId() {
  if (typeof crypto?.randomUUID === "function") return crypto.randomUUID();

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function numberOrNull(value) {
  if (value === null || value === undefined || value === "") return null;

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

function timestampOrNull(value) {
  if (value === null || value === undefined || value === "") return null;

  const number = typeof value === "number" ? value : Date.parse(value);

  return Number.isFinite(number) ? number : null;
}

function normalizeView(view) {
  const mode =
    view?.mode === "expanded" || view?.mode === "sheet"
      ? "expanded"
      : "minimized";

  return {
    mode,
    height: [40, 60, 100].includes(view?.height) ? view.height : 40,
    slide: view?.slide === 0 ? 0 : 1
  };
}

function normalizeTodo(todo) {
  if (!Array.isArray(todo)) return DEFAULT_TASKS;

  return todo
    .filter((task) => task && typeof task === "object")
    .map((task) => ({
      id: task.id,
      title: String(task.title ?? "").trim(),
      done: Boolean(task.done)
    }))
    .filter((task) => task.title !== "");
}

function normalizeWork(work) {
  const source = work && typeof work === "object" ? work : {};
  const state = WORK_STATES.has(source.state) ? source.state : WORK_STATE.IDLE;

  return {
    state,
    sessionId: source.sessionId ?? null,
    startedAt: numberOrNull(source.startedAt),
    endedAt: numberOrNull(source.endedAt),
    focusSessions: Math.max(0, Math.trunc(Number(source.focusSessions) || 0))
  };
}

function emptyPomodoro(config = DEFAULT_CONFIG) {
  return {
    phase: null,
    setIndex: 1,
    totalSets: config.workSets,
    workMinutes: config.workMinutes,
    breakMinutes: config.breakMinutes,
    endTime: config.endTime,
    startedAt: null,
    endsAt: null
  };
}

function normalizePomodoro(pomodoro, config) {
  const source = pomodoro && typeof pomodoro === "object" ? pomodoro : {};
  const phase =
    source.phase === "work" || source.phase === "break" ? source.phase : null;
  const startedAt = numberOrNull(source.startedAt);
  const endsAt = numberOrNull(source.endsAt);
  const active = phase !== null && startedAt !== null && endsAt !== null;

  return {
    phase: active ? phase : null,
    setIndex: Math.max(1, Math.trunc(Number(source.setIndex) || 1)),
    totalSets: Math.max(
      1,
      Math.trunc(Number(source.totalSets) || config.workSets)
    ),
    workMinutes: Math.max(
      1,
      Math.trunc(Number(source.workMinutes) || config.workMinutes)
    ),
    breakMinutes: Math.max(
      1,
      Math.trunc(Number(source.breakMinutes) || config.breakMinutes)
    ),
    endTime: String(source.endTime ?? config.endTime),
    startedAt: active ? startedAt : null,
    endsAt: active ? endsAt : null
  };
}

function normalizeWorkday(workday, now, timeZone) {
  const source = workday && typeof workday === "object" ? workday : {};
  const today = localDateKey(now, timeZone);

  if (source.date !== today) return { date: null, extraMinutes: 0 };

  return {
    date: today,
    extraMinutes: Math.min(720, Math.max(0, Math.trunc(Number(source.extraMinutes) || 0)))
  };
}

function normalizeNotices(notices) {
  const source = notices && typeof notices === "object" ? notices : {};

  return {
    workdayWarningDate:
      typeof source.workdayWarningDate === "string"
        ? source.workdayWarningDate
        : null,
    completionKey:
      typeof source.completionKey === "string" ? source.completionKey : null
  };
}

function normalizeVersion3(source, now = Date.now()) {
  const config = sanitizeConfig(source.config ?? source.settings);

  return {
    version: VERSION,
    view: normalizeView(source.view),
    config,
    work: normalizeWork(source.work),
    pomodoro: normalizePomodoro(source.pomodoro, config),
    workday: normalizeWorkday(source.workday, now, config.timezone),
    notices: normalizeNotices(source.notices),
    todo: normalizeTodo(source.todo),
    clockOffsetMs: Number.isFinite(Number(source.clockOffsetMs))
      ? Number(source.clockOffsetMs)
      : 0
  };
}

export function snapshotToState(snapshot, state, now = Date.now()) {
  const runtime = snapshot?.runtime;

  if (!runtime || typeof runtime !== "object") return null;

  const config = sanitizeConfig(snapshot?.config);
  const serverTime = Date.parse(snapshot?.serverTime);
  const clockOffsetMs = Number.isFinite(serverTime)
    ? serverTime - now
    : state.clockOffsetMs ?? 0;
  const adjustedNow = now + clockOffsetMs;
  const workdayEndsAt = timestampOrNull(runtime.workdayEndsAt);
  const endAt = workdayEndAt(adjustedNow, config.endTime, config.timezone);
  const extraMinutes =
    workdayEndsAt !== null && endAt !== null
      ? Math.max(0, Math.min(720, Math.round((workdayEndsAt - endAt) / 60000)))
      : 0;
  const endTime =
    extraMinutes > 0
      ? extendEndTime(config.endTime, extraMinutes)
      : config.endTime;
  const phase =
    runtime.phase === "focus"
      ? "work"
      : runtime.phase === "break"
        ? "break"
        : null;

  return {
    ...state,
    config,
    work: normalizeWork({
      state: runtime.state,
      sessionId: runtime.sessionId,
      startedAt: timestampOrNull(runtime.startedAt),
      endedAt: timestampOrNull(runtime.endedAt),
      focusSessions: runtime.focusSessions
    }),
    pomodoro: normalizePomodoro(
      {
        phase,
        setIndex: runtime.setIndex,
        totalSets: runtime.totalSets,
        workMinutes: config.workMinutes,
        breakMinutes: config.breakMinutes,
        endTime,
        startedAt: timestampOrNull(runtime.phaseStartedAt),
        endsAt: timestampOrNull(runtime.phaseEndsAt)
      },
      config
    ),
    workday: { date: localDateKey(adjustedNow, config.timezone), extraMinutes },
    notices: state.notices,
    clockOffsetMs
  };
}

function clampLegacyMinutes(durationMs) {
  const minutes = Math.round(Number(durationMs) / 60000);

  if (!Number.isFinite(minutes)) return DEFAULT_CONFIG.workMinutes;

  return Math.min(180, Math.max(1, minutes));
}

function migrateLegacy(source, now) {
  const config = sanitizeConfig({
    workMinutes: clampLegacyMinutes(source.pomodoro?.durationMs),
    workSets: 1,
    startTime: DEFAULT_CONFIG.startTime,
    endTime: source.schedule?.endTime ?? DEFAULT_CONFIG.endTime
  });

  const startedAt = numberOrNull(source.pomodoro?.startedAt);

  const pomodoro =
    startedAt === null
      ? emptyPomodoro(config)
      : {
          ...emptyPomodoro(config),
          phase: "work",
          startedAt,
          endsAt: clampPhaseEnd(
            startedAt,
            phaseDurationMs("work", config),
            config.endTime,
            config.timezone
          )
        };

  return {
    version: VERSION,
    view: normalizeView(source.view),
    config,
    work: normalizeWork(source.work),
    pomodoro,
    workday: normalizeWorkday(null, now, config.timezone),
    notices: normalizeNotices(null),
    todo: normalizeTodo(source.todo),
    clockOffsetMs: 0
  };
}

export function migrateState(stored, now = Date.now()) {
  if (!stored || typeof stored !== "object") {
    return normalizeVersion3({}, now);
  }

  if (stored.version >= VERSION || stored.config || stored.settings) {
    return normalizeVersion3(stored, now);
  }

  return migrateLegacy(stored, now);
}

export async function loadState() {
  try {
    const stored = await chrome.storage.local.get(KEY);

    return migrateState(stored[KEY]);
  } catch {
    return migrateState(null);
  }
}

export function onStateChange(callback) {
  function handle(changes, area) {
    if (area !== "local" || !changes[KEY]) return;

    callback(migrateState(changes[KEY].newValue));
  }

  chrome.storage.onChanged.addListener(handle);

  return () => chrome.storage.onChanged.removeListener(handle);
}

async function updateState(mutate, now = Date.now()) {
  try {
    const stored = await chrome.storage.local.get(KEY);
    const next = mutate(migrateState(stored[KEY], now));

    if (next) await chrome.storage.local.set({ [KEY]: next });

    return next;
  } catch {
    return null;
  }
}

export function setView(patch) {
  return updateState((state) => ({
    ...state,
    view: normalizeView({ ...state.view, ...patch })
  }));
}

function todayEndTime(state, now) {
  const extra =
    state.workday.date === localDateKey(now, state.config.timezone)
      ? state.workday.extraMinutes
      : 0;

  return extra > 0 ? extendEndTime(state.config.endTime, extra) : state.config.endTime;
}

export function setConfig(raw, now = Date.now()) {
  return updateState((state) => {
    if (state.work.state === WORK_STATE.WORKING) return null;

    const config = sanitizeConfig(raw);
    const workday = normalizeWorkday(state.workday, now, config.timezone);

    return {
      ...state,
      config,
      workday,
      pomodoro: emptyPomodoro(config)
    };
  }, now);
}

export function applyRemoteSnapshot(snapshot, now = Date.now()) {
  return updateState(
    (state) => snapshotToState(snapshot, state, now),
    now
  );
}

function startCycle(state, now) {
  const endTime = todayEndTime(state, now);
  const session = {
    phase: "work",
    setIndex: 1,
    totalSets: state.config.workSets,
    workMinutes: state.config.workMinutes,
    breakMinutes: state.config.breakMinutes,
    endTime,
    startedAt: now,
    endsAt: clampPhaseEnd(
      now,
      state.config.workMinutes * 60 * 1000,
      endTime,
      state.config.timezone
    )
  };

  return {
    ...state,
    work: {
      ...state.work,
      state: WORK_STATE.WORKING,
      sessionId: newSessionId(),
      startedAt: now,
      endedAt: null
    },
    pomodoro: session
  };
}

export function startSession(now = Date.now()) {
  return updateState(
    (state) =>
      state.work.state === WORK_STATE.WORKING ? null : startCycle(state, now),
    now
  );
}

function endAtWorkday(state, endedAt) {
  return {
    ...state,
    work: { ...state.work, state: WORK_STATE.ENDED, endedAt },
    pomodoro: emptyPomodoro(state.config)
  };
}

export function endSession(now = Date.now()) {
  return updateState((state) => {
    if (state.work.state !== WORK_STATE.WORKING) return null;

    return endAtWorkday(state, now);
  }, now);
}

function advanceOnce(state, now) {
  const pomodoro = state.pomodoro;

  if (!pomodoro.phase || !pomodoro.endsAt || now < pomodoro.endsAt) return null;

  const focusSessions =
    pomodoro.phase === "work"
      ? state.work.focusSessions + 1
      : state.work.focusSessions;

  const work = { ...state.work, focusSessions };
  const next = nextStep(pomodoro);

  if (!next) {
    return {
      ...state,
      work,
      pomodoro: { ...pomodoro, phase: null, startedAt: null, endsAt: null }
    };
  }

  return {
    ...state,
    work,
    pomodoro: {
      ...pomodoro,
      phase: next.phase,
      setIndex: next.setIndex,
      startedAt: pomodoro.endsAt,
      endsAt: clampPhaseEnd(
        pomodoro.endsAt,
        phaseDurationMs(next.phase, pomodoro),
        pomodoro.endTime,
        state.config.timezone
      )
    }
  };
}

export function advancePhase(now = Date.now()) {
  return updateState((state) => advanceOnce(state, now), now);
}

function sameDay(a, b) {
  return new Date(a).toDateString() === new Date(b).toDateString();
}

export function syncPomodoro(now = Date.now()) {
  return updateState((state) => {
    if (state.work.state !== WORK_STATE.WORKING) return null;

    const endAt = workdayEnd(now, state.pomodoro.endTime, state.config.timezone);

    if (endAt !== null && now >= endAt) {
      return endAtWorkday(state, endAt);
    }

    // a session left overnight ends instead of fast-forwarding through sets
    const lastEnd = state.pomodoro.endsAt;

    if (lastEnd !== null && now >= lastEnd && !sameDay(lastEnd, now)) {
      return endAtWorkday(state, lastEnd);
    }

    let next = state;

    for (let guard = 0; guard < 100; guard += 1) {
      const advanced = advanceOnce(next, now);

      if (!advanced) break;

      next = advanced;

      if (!next.pomodoro.phase) break;
    }

    return next === state ? null : next;
  }, now);
}

export function addSets(count, now = Date.now()) {
  const amount = Math.trunc(Number(count));

  if (!Number.isFinite(amount) || amount < 1) return null;

  return updateState((state) => {
    if (state.work.state !== WORK_STATE.WORKING) return null;

    const session = state.pomodoro;
    const endAt = workdayEnd(now, session.endTime, state.config.timezone);

    if (endAt !== null && now >= endAt) return null;

    const totalSets = Math.min(24, session.totalSets + amount);

    if (totalSets === session.totalSets) return null;

    if (session.phase) {
      return { ...state, pomodoro: { ...session, totalSets } };
    }

    const next = {
      ...session,
      totalSets,
      phase: "work",
      setIndex: session.setIndex + 1,
      startedAt: now,
      endsAt: null
    };

    next.endsAt = clampPhaseEnd(
      now,
      phaseDurationMs("work", next),
      next.endTime,
      state.config.timezone
    );

    return { ...state, pomodoro: next };
  }, now);
}

export function extendWorkday(now = Date.now(), minutes = 30) {
  return updateState((state) => {
    const date = localDateKey(now, state.config.timezone);
    const extra =
      state.workday.date === date ? state.workday.extraMinutes : 0;
    const workday = { date, extraMinutes: extra + minutes };

    if (state.work.state !== WORK_STATE.WORKING) {
      return { ...state, workday };
    }

    const session = state.pomodoro;
    const oldEnd = workdayEnd(now, session.endTime, state.config.timezone);
    const endTime = extendEndTime(session.endTime, minutes);
    let endsAt = session.endsAt;

    if (session.phase && endsAt !== null && oldEnd !== null && endsAt === oldEnd) {
      endsAt = workdayEnd(endsAt, endTime, state.config.timezone);
    }

    return {
      ...state,
      workday,
      pomodoro: { ...session, endTime, endsAt }
    };
  }, now);
}

export function markWorkdayWarning(date = localDateKey()) {
  return updateState((state) => ({
    ...state,
    notices: { ...state.notices, workdayWarningDate: date }
  }));
}

export function markCompletion(sessionId, totalSets) {
  return updateState((state) => ({
    ...state,
    notices: {
      ...state.notices,
      completionKey: completionKey(sessionId, totalSets)
    }
  }));
}

export function addTask(title) {
  const text = String(title ?? "").trim();

  if (!text) return null;

  return updateState((state) => ({
    ...state,
    todo: [{ id: newTaskId(), title: text, done: false }, ...state.todo]
  }));
}

export function updateTask(id, title) {
  const text = String(title ?? "").trim();

  if (!text) return null;

  return updateState((state) => {
    if (!state.todo.some((task) => task.id === id)) return null;

    return {
      ...state,
      todo: state.todo.map((task) =>
        task.id === id ? { ...task, title: text } : task
      )
    };
  });
}

export function deleteTask(id) {
  return updateState((state) => {
    const todo = state.todo.filter((task) => task.id !== id);

    return todo.length === state.todo.length ? null : { ...state, todo };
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
