import { describe, it, expect } from "vitest";
import { createLocalStorageAdapter, STORAGE_KEY } from "@/storage/storage";
import { createInitialState } from "@/storage/schema";

const MONTH = "2026-12";

const makeBackend = (initial = {}) => {
  const data = { ...initial };
  return {
    data,
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = value;
    },
  };
};

const sampleState = () => ({
  ...createInitialState(MONTH),
  completions: [
    { id: "c1", date: "2026-12-04", sessionId: "s1", activityId: "walk", kind: "body" },
  ],
});

describe("local storage adapter", () => {
  it("returns a fresh state when nothing is stored", async () => {
    const adapter = createLocalStorageAdapter(makeBackend());
    expect(await adapter.load(MONTH)).toEqual(createInitialState(MONTH));
  });

  it("saves and loads the same state", async () => {
    const backend = makeBackend();
    const adapter = createLocalStorageAdapter(backend);
    const state = sampleState();
    expect(await adapter.save(state)).toBe(true);
    expect(backend.data[STORAGE_KEY]).toBeTypeOf("string");
    expect(await adapter.load(MONTH)).toEqual(state);
  });

  it("falls back to a fresh state when stored data is corrupted", async () => {
    const adapter = createLocalStorageAdapter(makeBackend({ [STORAGE_KEY]: "{broken" }));
    expect(await adapter.load(MONTH)).toEqual(createInitialState(MONTH));
  });

  it("does not throw when reading fails", async () => {
    const backend = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {},
    };
    const adapter = createLocalStorageAdapter(backend);
    expect(await adapter.load(MONTH)).toEqual(createInitialState(MONTH));
  });

  it("returns false instead of throwing when writing fails", async () => {
    const backend = {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota exceeded");
      },
    };
    const adapter = createLocalStorageAdapter(backend);
    expect(await adapter.save(sampleState())).toBe(false);
  });

  it("works without any storage available", async () => {
    const adapter = createLocalStorageAdapter(null);
    expect(await adapter.load(MONTH)).toEqual(createInitialState(MONTH));
    expect(await adapter.save(sampleState())).toBe(false);
  });
});