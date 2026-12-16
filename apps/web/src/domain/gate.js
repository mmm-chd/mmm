import { WORK_STATE } from "@techcom/shared";
import { GATE } from "@/domain/types";

/**
 * @param {Object} input
 * @param {"idle" | "working" | "ended"} input.workState
 * @param {boolean} input.capReached
 * @param {boolean} input.isDemo
 * @returns {import("@/domain/types").GateState}
 */
export function deriveGate({ workState, capReached, isDemo }) {
  const workEnded = isDemo || workState === WORK_STATE.ENDED;
  if (!workEnded) return GATE.LOCKED;
  return capReached ? GATE.CAPPED : GATE.OPEN;
}