import { describe, it, expect } from "vitest";
import { MESSAGE_SOURCE } from "@techcom/shared";
import { parseWorkStateEvent } from "@/bridge/parse-message";

const win = {};
const origin = "http://localhost:3000";
const context = { windowRef: win, origin };

const validData = () => ({
  source: MESSAGE_SOURCE,
  type: "WORK_STATE",
  state: "ended",
  sessionId: "s1",
  endedAt: 1796310000000,
});

const makeEvent = (overrides = {}) => ({
  source: win,
  origin,
  data: validData(),
  ...overrides,
});

describe("parseWorkStateEvent", () => {
  it("accepts a valid message from this window and origin", () => {
    expect(parseWorkStateEvent(makeEvent(), context)).toEqual(validData());
  });

  it("rejects a message from another window", () => {
    expect(parseWorkStateEvent(makeEvent({ source: {} }), context)).toBeNull();
  });

  it("rejects a message from another origin", () => {
    expect(parseWorkStateEvent(makeEvent({ origin: "https://evil.example" }), context)).toBeNull();
  });

  it("rejects a message with the wrong source field", () => {
    const data = { ...validData(), source: "someone-else" };
    expect(parseWorkStateEvent(makeEvent({ data }), context)).toBeNull();
  });

  it("rejects an unknown state", () => {
    const data = { ...validData(), state: "sleeping" };
    expect(parseWorkStateEvent(makeEvent({ data }), context)).toBeNull();
  });

  it("rejects data that is not an object", () => {
    expect(parseWorkStateEvent(makeEvent({ data: "hello" }), context)).toBeNull();
    expect(parseWorkStateEvent(makeEvent({ data: null }), context)).toBeNull();
  });

  it("rejects a missing event", () => {
    expect(parseWorkStateEvent(null, context)).toBeNull();
  });
});