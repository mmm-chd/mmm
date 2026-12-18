import test from "node:test";
import assert from "node:assert/strict";
import {
  ACTIVITIES,
  ACTIVITY_KINDS,
  ACTIVITY_TAGS,
  activitiesByKind,
  getActivity,
  isActivityKind,
  listActivities
} from "../src/domain/activity/catalog.js";

test("the catalog keeps every activity from the current Website list", () => {
  assert.equal(ACTIVITIES.length, 33);
  assert.equal(new Set(ACTIVITIES.map((activity) => activity.id)).size, 33);

  for (const activity of ACTIVITIES) {
    assert.match(activity.id, /^[a-z]+(-[a-z]+)*$/);
    assert.ok(activity.label.length > 0);
    assert.equal(isActivityKind(activity.kind), true);
  }
});

test("every kind has its base activities plus the fog activity", () => {
  for (const kind of ACTIVITY_KINDS) {
    assert.equal(activitiesByKind(kind).length, kind === "calm" ? 9 : 8);
  }

  assert.equal(isActivityKind("unknown"), false);
});

test("getActivity resolves known ids only", () => {
  assert.equal(getActivity("walk").kind, "body");
  assert.equal(getActivity("creative-writing").kind, "creative");
  assert.equal(getActivity("unknown"), null);
  assert.equal(getActivity(undefined), null);
});

test("activity tags come from the shared vocabulary", () => {
  const vocabulary = new Set(ACTIVITY_TAGS);

  for (const activity of ACTIVITIES) {
    for (const tag of activity.tags) {
      assert.ok(vocabulary.has(tag), `${activity.id}: ${tag}`);
    }
  }

  assert.deepEqual(getActivity("help-someone").tags, [
    "kindness",
    "social-connection",
    "community"
  ]);
  assert.equal(getActivity("help-someone").kind, "social");
  assert.equal(ACTIVITY_TAGS.includes("guided"), false);
});

test("listActivities filters by kind and rejects unknown kinds", () => {
  assert.equal(listActivities().length, 33);
  assert.equal(listActivities("calm").length, 9);
  assert.equal(listActivities("nope"), null);
  assert.equal(listActivities(null).length, 33);
});
