import { describe, expect, it } from "vitest";
import { KIND_ORDER, groupActivitiesByKind } from "@/domain/activity-groups";
import { ACTIVITIES } from "@/config/activities";

describe("groupActivitiesByKind", () => {
  it("groups in the fixed kind order", () => {
    const groups = groupActivitiesByKind(ACTIVITIES);
    expect(groups.map((g) => g.kind)).toEqual([...KIND_ORDER]);
  });

  it("keeps every activity exactly once", () => {
    const total = groupActivitiesByKind(ACTIVITIES).reduce((n, g) => n + g.items.length, 0);
    expect(total).toBe(ACTIVITIES.length);
  });

  it("drops empty groups", () => {
    const groups = groupActivitiesByKind([{ id: "a", label: "A", kind: "calm" }]);
    expect(groups.map((g) => g.kind)).toEqual(["calm"]);
  });

  it("ignores activities with an unknown kind", () => {
    expect(groupActivitiesByKind([{ id: "x", label: "X", kind: "weird" }])).toEqual([]);
  });
});