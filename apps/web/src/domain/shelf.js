import { isBloomed } from "@/domain/growth";

/**
 * @typedef {Object} ShelfEntry
 * @property {string} month
 * @property {import("@/domain/types").Plant[]} plants
 * @property {number} plantCount
 * @property {number} bloomedCount
 */

/**
 * Archived jars for display: newest month first, with simple counts.
 * @param {import("@/domain/types").Jar[]} archive
 * @returns {ShelfEntry[]}
 */
export function shelfEntries(archive) {
  return [...archive]
    .sort((a, b) => (a.month < b.month ? 1 : a.month > b.month ? -1 : 0))
    .map((jar) => ({
      month: jar.month,
      plants: jar.plants,
      plantCount: jar.plants.length,
      bloomedCount: jar.plants.filter(isBloomed).length,
    }));
}