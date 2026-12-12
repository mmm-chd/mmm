"use client";

import { useCallback, useContext, useMemo } from "react";
import { TerrariumContext } from "@/store/TerrariumProvider";
import { selectPlantsWithStage, selectToday } from "@/store/selectors";

function useTerrariumContext() {
  const ctx = useContext(TerrariumContext);
  if (!ctx) throw new Error("useTerrarium must be used inside <TerrariumProvider>");
  return ctx;
}

export function useTerrarium() {
  const { state, completeActivity, selectJarShape } = useTerrariumContext();
  const today = useMemo(() => selectToday(state), [state]);
  const plants = useMemo(() => selectPlantsWithStage(state.data.jar), [state.data.jar]);

  const canDo = useCallback(
    (activityId) => !today.capReached && !today.doneIds.includes(activityId),
    [today],
  );

  return {
    hydrated: state.hydrated,
    isDemo: state.isDemo,
    jar: state.data.jar,
    plants,
    archive: state.data.archive,
    today,
    canDo,
    completeActivity,
    selectJarShape,
  };
}