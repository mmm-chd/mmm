"use client";

import { ActivityList } from "@/components/activities/ActivityList";
import { CapNotice } from "@/components/CapNotice";
import { DevPanel } from "@/components/dev/DevPanel";
import { EmptyState } from "@/components/EmptyState";
import { Jar } from "@/components/jar/Jar";
import { AppShell } from "@/components/layout/AppShell";
import { useWorkState } from "@/bridge/useWorkState";
import { ACTIVITIES, getActivity } from "@/config/activities";
import { COPY } from "@/config/copy";
import { deriveGate } from "@/domain/gate";
import { resolveSessionId } from "@/domain/session";
import { GATE } from "@/domain/types";
import { useTerrarium } from "@/store/useTerrarium";

export function TerrariumApp() {
  const terrarium = useTerrarium();
  const work = useWorkState();

  const gate = deriveGate({
    workState: work.state,
    capReached: terrarium.today.capReached,
    isDemo: terrarium.isDemo,
  });

  if (!terrarium.hydrated) {
    return (
      <AppShell>
        <p role="status" className="text-center text-sm">
          {COPY.loading}
        </p>
      </AppShell>
    );
  }

  const sessionId = resolveSessionId(work.sessionId, terrarium.today.day);

  function handleComplete(activityId, note) {
    if (gate !== GATE.OPEN) return;
    terrarium.completeActivity({ activityId, sessionId, note });
  }

  const doneLabels = terrarium.today.completions
    .map((completion) => getActivity(completion.activityId)?.label)
    .filter(Boolean);

  return (
    <AppShell isDemo={terrarium.isDemo}>
      <Jar month={terrarium.jar.month} plants={terrarium.plants} />

      {gate === GATE.LOCKED && <EmptyState connected={work.connected} />}

      {gate === GATE.OPEN && (
        <ActivityList
          doneIds={terrarium.today.doneIds}
          canDo={terrarium.canDo}
          onComplete={handleComplete}
          remaining={terrarium.today.remaining}
        />
      )}

      {gate === GATE.CAPPED && <CapNotice doneLabels={doneLabels} />}

      <DevPanel
        isDemo={terrarium.isDemo}
        workState={work.state}
        connected={work.connected}
      />
    </AppShell>
  );
}