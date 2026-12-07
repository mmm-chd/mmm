"use client";

import { useState } from "react";
import { PixelBox } from "@/components/ui/PixelBox";
import { SPECIES_LABEL } from "@/components/plant/sprite-contract";
import { ACTIVITIES } from "@/config/activities";
import { COPY } from "@/config/copy";
import { SPECIES_BY_KIND } from "@/config/growth";
import { groupActivitiesByKind } from "@/domain/activity-groups";

const GROUPS = groupActivitiesByKind(ACTIVITIES);

function ActivityItem({ activity, done, enabled, onComplete }) {
  const [note, setNote] = useState("");
  const plantName = SPECIES_LABEL[SPECIES_BY_KIND[activity.kind]];
  const noteId = `note-${activity.id}`;

  function handleClick() {
    onComplete(activity.id, note);
    setNote("");
  }

  return (
    <li className="flex flex-col gap-2 border-t-2 border-dashed border-[color:var(--color-ink,#2b2d42)] py-3 first:border-t-0">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm">{activity.label}</p>
          <p className="text-xs opacity-70">{COPY.activity.grows(plantName)}</p>
        </div>
        <button
          type="button"
          disabled={!enabled}
          onClick={handleClick}
          className="shrink-0 border-2 border-[color:var(--color-ink,#2b2d42)] px-3 py-1 text-sm enabled:hover:translate-x-px enabled:hover:translate-y-px disabled:opacity-40"
        >
          {done ? COPY.activity.done : COPY.activity.doIt}
        </button>
      </div>

      {enabled && (
        <>
          <label htmlFor={noteId} className="sr-only">
            {COPY.activity.noteLabel(activity.label)}
          </label>
          <input
            id={noteId}
            type="text"
            value={note}
            maxLength={140}
            onChange={(event) => setNote(event.target.value)}
            placeholder={COPY.activity.notePlaceholder}
            className="w-full border-2 border-dashed border-[color:var(--color-ink,#2b2d42)] bg-transparent px-2 py-1 text-xs"
          />
        </>
      )}
    </li>
  );
}

/**
 * @param {Object} props
 * @param {string[]} props.doneIds
 * @param {(activityId: string) => boolean} props.canDo
 * @param {(activityId: string, note: string) => void} props.onComplete
 * @param {number} props.remaining
 */
export function ActivityList({ doneIds, canDo, onComplete, remaining }) {
  return (
    <PixelBox aria-labelledby="open-title" className="space-y-4">
      <header className="space-y-1">
        <h2 id="open-title" className="font-bold">
          {COPY.open.title}
        </h2>
        <p className="text-sm">{COPY.open.body}</p>
        <p className="text-xs font-bold" aria-live="polite">
          {COPY.open.remaining(remaining)}
        </p>
      </header>

      {GROUPS.map((group) => (
        <section key={group.kind} aria-label={COPY.kind[group.kind]}>
          <h3 className="mb-1 text-xs font-bold uppercase tracking-wide">
            {COPY.kind[group.kind]}
          </h3>
          <ul>
            {group.items.map((activity) => (
              <ActivityItem
                key={activity.id}
                activity={activity}
                done={doneIds.includes(activity.id)}
                enabled={canDo(activity.id)}
                onComplete={onComplete}
              />
            ))}
          </ul>
        </section>
      ))}
    </PixelBox>
  );
}