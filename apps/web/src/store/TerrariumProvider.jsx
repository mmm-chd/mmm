"use client";

import { createContext, useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import { createDemoState, detectDemo } from "@/bridge/demo";
import { monthKey } from "@/domain/time";
import { createLocalStorageAdapter } from "@/storage/storage";
import { makeId } from "@/store/make-id";
import {
  completeActivity,
  createInitialReducerState,
  hydrate,
  selectJarShape,
  syncTime,
  terrariumReducer,
} from "@/store/terrarium-reducer";

export const TerrariumContext = createContext(null);

const SYNC_INTERVAL_MS = 60_000;

/**
 * @param {Object} props
 * @param {import("react").ReactNode} props.children
 * @param {import("@/storage/storage").StorageAdapter} [props.adapter]  defaults to localStorage
 */
export function TerrariumProvider({ children, adapter }) {
  const [state, dispatch] = useReducer(terrariumReducer, undefined, createInitialReducerState);
  const adapterRef = useRef(null);

  // 1) Load data after mount (client only, never during render).
  useEffect(() => {
    let cancelled = false;
    const now = new Date();
    const demo = detectDemo();
    const activeAdapter = adapter ?? createLocalStorageAdapter();
    adapterRef.current = activeAdapter;

    async function load() {
      const data = demo ? createDemoState(now) : await activeAdapter.load(monthKey(now));
      if (!cancelled) dispatch(hydrate({ data, isDemo: demo, now }));
    }
    load();

    return () => {
      cancelled = true;
    };
  }, [adapter]);

  // 2) Save after every change, but only once data has been loaded and never in demo mode.
  useEffect(() => {
    if (!state.hydrated || state.isDemo || !adapterRef.current) return;
    Promise.resolve(adapterRef.current.save(state.data)).catch(() => {});
  }, [state.hydrated, state.isDemo, state.data]);

  // 3) Keep the logical day and month fresh if the tab stays open.
  useEffect(() => {
    if (!state.hydrated) return undefined;

    const sync = () => dispatch(syncTime(new Date()));
    const onVisibility = () => {
      if (document.visibilityState === "visible") sync();
    };

    const timer = setInterval(sync, SYNC_INTERVAL_MS);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [state.hydrated]);

  const complete = useCallback(({ activityId, sessionId, note }) => {
    dispatch(completeActivity({ id: makeId(), activityId, sessionId, note, now: new Date() }));
  }, []);
  const chooseJarShape = useCallback((shapeId) => {
    dispatch(selectJarShape(shapeId));
  }, []);

  const value = useMemo(
    () => ({
      state,
      completeActivity: complete,
      selectJarShape: chooseJarShape,
    }),
    [state, complete, chooseJarShape]
  );

  return <TerrariumContext.Provider value={value}>{children}</TerrariumContext.Provider>;
}