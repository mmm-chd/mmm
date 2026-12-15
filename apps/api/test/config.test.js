import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_CONFIG,
  createDefaultConfig,
  normalizeConfig,
  normalizeExpectedRevision,
  normalizeTimezone,
  parseConfigPayload
} from "../src/domain/pomodoro/config.js";

test("createDefaultConfig returns the documented defaults", () => {
  assert.deepEqual(createDefaultConfig(), DEFAULT_CONFIG);
});

test("normalizeConfig returns a complete config and derives breakSets", () => {
  const config = normalizeConfig({
    workMinutes: 30,
    breakMinutes: 7,
    workSets: 3,
    breakSets: 99,
    startTime: "8:15",
    endTime: "16:45"
  });

  assert.deepEqual(config, {
    workMinutes: 30,
    breakMinutes: 7,
    workSets: 3,
    breakSets: 3,
    startTime: "08:15",
    endTime: "16:45"
  });
});

test("normalizeConfig rejects out-of-range and malformed values", () => {
  assert.equal(
    normalizeConfig({
      ...DEFAULT_CONFIG,
      workMinutes: 0
    }),
    null
  );
  assert.equal(
    normalizeConfig({
      ...DEFAULT_CONFIG,
      breakMinutes: 61
    }),
    null
  );
  assert.equal(
    normalizeConfig({
      ...DEFAULT_CONFIG,
      workSets: 25
    }),
    null
  );
  assert.equal(
    normalizeConfig({
      ...DEFAULT_CONFIG,
      startTime: "25:00"
    }),
    null
  );
  assert.equal(
    normalizeConfig({
      ...DEFAULT_CONFIG,
      startTime: "17:00",
      endTime: "09:00"
    }),
    null
  );
  assert.equal(normalizeConfig(null), null);
});

test("parseConfigPayload separates structural and semantic errors", () => {
  assert.equal(parseConfigPayload(null).error.status, 400);
  assert.equal(parseConfigPayload({}).error.status, 400);
  assert.equal(
    parseConfigPayload({ ...DEFAULT_CONFIG, workMinutes: "25" }).error.status,
    400
  );
  assert.equal(
    parseConfigPayload({ ...DEFAULT_CONFIG, workMinutes: 0 }).error.status,
    422
  );
  assert.equal(
    parseConfigPayload({ ...DEFAULT_CONFIG, startTime: "25:00" }).error.status,
    422
  );
  assert.equal(
    parseConfigPayload({
      ...DEFAULT_CONFIG,
      startTime: "17:00",
      endTime: "09:00"
    }).error.status,
    422
  );

  const ok = parseConfigPayload({ ...DEFAULT_CONFIG });

  assert.equal(ok.error, null);
  assert.equal(ok.config.breakSets, ok.config.workSets);
});

test("normalizeTimezone accepts IANA names and rejects invalid ones", () => {
  assert.equal(normalizeTimezone(undefined, "Asia/Jakarta"), "Asia/Jakarta");
  assert.equal(normalizeTimezone(" UTC "), "UTC");
  assert.equal(normalizeTimezone("Not/AZone"), null);
  assert.equal(normalizeTimezone(""), null);
  assert.equal(normalizeTimezone(null), null);
});

test("normalizeExpectedRevision distinguishes omitted and invalid values", () => {
  assert.equal(normalizeExpectedRevision(undefined), undefined);
  assert.equal(normalizeExpectedRevision(3), 3);
  assert.equal(normalizeExpectedRevision("2"), 2);
  assert.equal(normalizeExpectedRevision(0), null);
  assert.equal(normalizeExpectedRevision(1.5), null);
  assert.equal(normalizeExpectedRevision("nope"), null);
});
