"use client";

import { MESSAGE_SOURCE, MESSAGE_TYPE } from "@techcom/shared";
import {
  moveJarToPreviousMonth,
  setPlantPoints,
  shiftCompletionsBack,
} from "@/dev/dev-actions";
import { monthKey } from "@/domain/time";
import { createInitialState } from "@/storage/schema";
import { createLocalStorageAdapter } from "@/storage/storage";

const WORK_OPTIONS = ["idle", "working", "ended"];

/** Load stored state, change it, save it, and reload. Development only. */
async function mutateStored(mutator) {
  const adapter = createLocalStorageAdapter();
  const state = await adapter.load(monthKey(new Date()));
  await adapter.save(mutator(state));
  window.location.reload();
}

function sendWorkState(state) {
  window.postMessage(
    {
      source: MESSAGE_SOURCE,
      type: MESSAGE_TYPE.WORK_STATE,
      state,
      sessionId: "dev-1",
      ...(state === "ended" ? { endedAt: Date.now() } : {}),
    },
    window.location.origin,
  );
}

const BUTTON =
  "border-2 border-[color:var(--color-ink,#2b2d42)] px-2 py-1 disabled:opacity-40";

/**
 * @param {{ isDemo: boolean, workState: string, connected: boolean }} props
 */
export function DevPanel({ isDemo, workState, connected }) {
  if (process.env.NODE_ENV === "production") return null;

  return (
    <details className="border-2 border-dashed border-[color:var(--color-ink,#2b2d42)] p-2 text-xs">
      <summary className="cursor-pointer font-bold">Panel dev (tidak tampil di produksi)</summary>

      <div className="mt-2 space-y-3">
        <p>
          Status kerja: <strong>{workState}</strong>{" "}
          {connected ? "(dari pesan)" : "(belum ada pesan)"}
        </p>

        <div className="flex flex-wrap gap-2">
          {WORK_OPTIONS.map((option) => (
            <button key={option} type="button" className={BUTTON} onClick={() => sendWorkState(option)}>
              Kirim: {option}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={BUTTON}
            disabled={isDemo}
            onClick={() => mutateStored((state) => shiftCompletionsBack(state, 1))}
          >
            Mundur 1 hari
          </button>
          <button
            type="button"
            className={BUTTON}
            disabled={isDemo}
            onClick={() => mutateStored((state) => setPlantPoints(state, 0, 5))}
          >
            Tanaman pertama: 5 poin
          </button>

          <button
            type="button"
            className={BUTTON}
            disabled={isDemo}
            onClick={() => mutateStored((state) => moveJarToPreviousMonth(state))}
          >
            Pindahkan jar ke bulan lalu
          </button>

          <button
            type="button"
            className={BUTTON}
            disabled={isDemo}
            onClick={() => mutateStored(() => createInitialState(monthKey(new Date())))}
          >
            Reset semua data
          </button>
        </div>

        {isDemo && <p>Tombol data nonaktif di mode demo (datanya hanya di memori).</p>}
      </div>
    </details>
  );
}