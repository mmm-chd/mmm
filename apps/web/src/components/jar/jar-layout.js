import { JAR_SLOTS } from "@/config/growth";

/** The jar grid has this many columns (JAR_SLOTS / JAR_COLUMNS rows). */
export const JAR_COLUMNS = 4;

/**
 * Place plants into fixed slots. Empty slots are null; bad or duplicate slots are ignored.
 * @template {{ slot: number }} T
 * @param {T[]} plants
 * @param {number} [total]
 * @returns {(T | null)[]}
 */
export function buildSlots(plants, total = JAR_SLOTS) {
  const slots = Array.from({ length: total }, () => null);
  for (const plant of plants) {
    const index = plant.slot;
    if (Number.isInteger(index) && index >= 0 && index < total && slots[index] === null) {
      slots[index] = plant;
    }
  }
  return slots;
}

/** Deterministic idle-animation offset in seconds for a slot (no randomness). */
export function idleDelay(slot, period = 2.4) {
  return Number(((slot * 0.45) % period).toFixed(2));
}