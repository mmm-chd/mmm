import { describe, expect, it } from "vitest";
import { shelfEntries } from "@/domain/shelf";

const plant = (slot, points) => ({ id: `p${slot}`, species: "fern", points, slot });
const jar = (month, plants) => ({ month, plants });

describe("shelfEntries", () => {
  it("returns nothing for an empty archive", () => {
    expect(shelfEntries([])).toEqual([]);
  });

  it("lists the newest month first, whatever the input order", () => {
    const months = shelfEntries([
      jar("2026-10", [plant(0, 0)]),
      jar("2026-12", [plant(0, 0)]),
      jar("2026-11", [plant(0, 0)]),
    ]).map((entry) => entry.month);
    expect(months).toEqual(["2026-12", "2026-11", "2026-10"]);
  });

  it("orders correctly across a year boundary", () => {
    const months = shelfEntries([
      jar("2026-12", [plant(0, 0)]),
      jar("2027-01", [plant(0, 0)]),
      jar("2026-02", [plant(0, 0)]),
    ]).map((entry) => entry.month);
    expect(months).toEqual(["2027-01", "2026-12", "2026-02"]);
  });

  it("counts plants and bloomed plants", () => {
    const [entry] = shelfEntries([jar("2026-11", [plant(0, 6), plant(1, 5), plant(2, 9)])]);
    expect(entry.plantCount).toBe(3);
    expect(entry.bloomedCount).toBe(2);
  });

  it("handles a jar without plants", () => {
    const [entry] = shelfEntries([jar("2026-11", [])]);
    expect(entry.plantCount).toBe(0);
    expect(entry.bloomedCount).toBe(0);
  });

  it("does not mutate the archive", () => {
    const archive = [jar("2026-10", []), jar("2026-12", [])];
    shelfEntries(archive);
    expect(archive.map((j) => j.month)).toEqual(["2026-10", "2026-12"]);
  });
});