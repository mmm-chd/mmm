import { afterEach, describe, expect, it, vi } from "vitest";
import { makeId } from "@/store/make-id";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("makeId", () => {
  it("returns a non-empty string", () => {
    const id = makeId();
    expect(typeof id).toBe("string");
    expect(id.length).toBeGreaterThan(0);
  });

  it("returns a different id each time", () => {
    expect(makeId()).not.toBe(makeId());
  });

  it("still works when crypto is unavailable", () => {
    vi.stubGlobal("crypto", undefined);
    const id = makeId();
    expect(typeof id).toBe("string");
    expect(id.length).toBeGreaterThan(0);
    expect(makeId()).not.toBe(id);
  });
});