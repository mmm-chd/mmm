import test from "node:test";
import assert from "node:assert/strict";
import {
  ACTIVITIES,
  ACTIVITY_KINDS,
  activitiesByKind,
  getActivity,
  isActivityKind,
  listActivities
} from "../src/domain/activity/catalog.js";

test("the catalog keeps every activity from the current Website list", () => {
  assert.equal(ACTIVITIES.length, 32);
  assert.equal(new Set(ACTIVITIES.map((activity) => activity.id)).size, 32);

  for (const activity of ACTIVITIES) {
    assert.match(activity.id, /^[a-z]+(-[a-z]+)*$/);
    assert.ok(activity.label.length > 0);
    assert.equal(isActivityKind(activity.kind), true);
  }
});

test("every kind has eight activities", () => {
  for (const kind of ACTIVITY_KINDS) {
    assert.equal(activitiesByKind(kind).length, 8);
  }

  assert.equal(isActivityKind("unknown"), false);
});

test("getActivity resolves known ids only", () => {
  assert.equal(getActivity("walk").kind, "body");
  assert.equal(getActivity("creative-writing").kind, "creative");
  assert.equal(getActivity("unknown"), null);
  assert.equal(getActivity(undefined), null);
});

test("listActivities filters by kind and rejects unknown kinds", () => {
  assert.equal(listActivities().length, 32);
  assert.equal(listActivities("calm").length, 8);
  assert.equal(listActivities("nope"), null);
  assert.equal(listActivities(null).length, 32);
});
