import { ACTIVITY_KIND } from "@/domain/types";

export const KIND_ORDER = Object.freeze([
  ACTIVITY_KIND.BODY,
  ACTIVITY_KIND.SOCIAL,
  ACTIVITY_KIND.CALM,
  ACTIVITY_KIND.CREATIVE,
]);

/**
 * Group activities by kind in a fixed order. Empty groups and unknown kinds are dropped.
 * @template {{ kind: string }} T
 * @param {readonly T[]} activities
 * @param {readonly string[]} [order]
 * @returns {{ kind: string, items: T[] }[]}
 */
export function groupActivitiesByKind(activities, order = KIND_ORDER) {
  return order
    .map((kind) => ({ kind, items: activities.filter((a) => a.kind === kind) }))
    .filter((group) => group.items.length > 0);
}