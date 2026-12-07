import { DAILY_CAP } from "@/config/growth";
import { completionsForDay, isCapReached, remainingForDay } from "@/domain/daily-cap";
import { stageForPoints } from "@/domain/growth";

/**
 * Summary of today's activity.
 * @param {import("@/store/terrarium-reducer").TerrariumState} state
 */
export function selectToday(state) {
  if (!state.hydrated || !state.day) {
    return { day: null, completions: [], doneIds: [], capReached: false, remaining: DAILY_CAP };
  }

  const completions = completionsForDay(state.data.completions, state.day);
  return {
    day: state.day,
    completions,
    doneIds: completions.map((c) => c.activityId),
    capReached: isCapReached(state.data.completions, state.day),
    remaining: remainingForDay(state.data.completions, state.day),
  };
}

/**
 * Plants with their derived growth stage. Does not mutate the jar.
 * @param {import("@/domain/types").Jar} jar
 */
export function selectPlantsWithStage(jar) {
  return jar.plants.map((plant) => ({ ...plant, stage: stageForPoints(plant.points) }));
}