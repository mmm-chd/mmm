import test from "node:test";
import assert from "node:assert/strict";
import {
  logicalDate,
  logicalDateKey
} from "../src/domain/time/logical-date.js";

// 2026-12-16 02:00 Asia/Jakarta (UTC+7) = 2026-12-15 19:00 UTC.
const EARLY_JAKARTA = Date.UTC(2026, 11, 15, 19, 0);

test("a time before 04:00 belongs to the previous logical day", () => {
  assert.equal(logicalDateKey(EARLY_JAKARTA), "2026-12-15");
  assert.equal(
    logicalDateKey(Date.UTC(2026, 11, 15, 20, 59) /** 03:59 Jakarta */),
    "2026-12-15"
  );
});

test("04:00 starts the next logical day", () => {
  assert.equal(
    logicalDateKey(Date.UTC(2026, 11, 15, 21, 0) /** 04:00 Jakarta */),
    "2026-12-16"
  );
});

test("the boundary follows the configured timezone", () => {
  const now = Date.UTC(2026, 11, 16, 2, 0);

  assert.equal(logicalDateKey(now, { timeZone: "UTC" }), "2026-12-15");
  assert.equal(logicalDateKey(now, { timeZone: "Asia/Jakarta" }), "2026-12-16");
  assert.equal(logicalDateKey(now, { timeZone: "Asia/Tokyo" }), "2026-12-16");
});

test("a custom reset hour shifts the boundary", () => {
  // 2026-12-16 02:00 Asia/Jakarta.
  const now = Date.UTC(2026, 11, 15, 19, 0);

  assert.equal(logicalDateKey(now, { resetHour: 0 }), "2026-12-16");
  assert.equal(logicalDateKey(now, { resetHour: 4 }), "2026-12-15");
  assert.equal(logicalDateKey(now, { resetHour: 20 }), "2026-12-15");
});

test("logicalDate returns a UTC-midnight Date for a DATE column", () => {
  const date = logicalDate(EARLY_JAKARTA);

  assert.equal(date.toISOString(), "2026-12-15T00:00:00.000Z");
});

test("invalid input is rejected", () => {
  assert.throws(() => logicalDateKey("nope"), /valid timestamp/);
  assert.throws(
    () => logicalDateKey(Date.now(), { timeZone: "Not/AZone" }),
    /Unknown timezone/
  );
  assert.throws(
    () => logicalDateKey(Date.now(), { resetHour: 24 }),
    /resetHour/
  );
});
