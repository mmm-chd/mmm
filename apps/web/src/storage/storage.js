import { parsePersisted } from "@/storage/schema";

export const STORAGE_KEY = "techcom:v1";

/**
 * Anything that can load and save the app state.
 * Today: localStorage. Later: a client for apps/api with the same two functions.
 * @typedef {Object} StorageAdapter
 * @property {(currentMonth: string, seed?: number) => Promise<import("@/domain/types").PersistedState>} load
 * @property {(state: import("@/domain/types").PersistedState) => Promise<boolean>} save
 */

function getBrowserStorage() {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null; // access can throw (privacy mode, blocked storage)
  }
}

/**
 * @param {{ getItem: Function, setItem: Function } | null} [backend]
 * @returns {StorageAdapter}
 */
export function createLocalStorageAdapter(backend = getBrowserStorage()) {
  return {
    async load(currentMonth, seed = 0) {
      let raw = null;
      try {
        raw = backend ? backend.getItem(STORAGE_KEY) : null;
      } catch {
        raw = null;
      }
      return parsePersisted(raw, currentMonth, seed);
    },

    async save(state) {
      if (!backend) return false;
      try {
        backend.setItem(STORAGE_KEY, JSON.stringify(state));
        return true;
      } catch {
        return false;
      }
    },
  };
}