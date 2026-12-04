import { describe, it, expect } from "vitest";
import { applyCompletion, stageForPoints } from "@/domain/growth";
import { JAR_SLOTS } from "@/config/growth";
import { ACTIVITY_KIND, GROWTH_STAGE, SPECIES } from "@/domain/types";

const emptyJar = () => ({ month: "2026-12", plants: [] });

const completion = (kind) => ({
  id: "c1",
  date: "2026-12-04",
  sessionId: "s1",
  activityId: "walk",
  kind,
});

const applyMany = (jar, kind, times) => {
  let result = jar;
  for (let i = 0; i < times; i += 1) result = applyCompletion(result, completion(kind));
  return result;
};

describe("stageForPoints", () => {
  it("maps points to stages", () => {
    expect(stageForPoints(0)).toBe(GROWTH_STAGE.SEED);
    expect(stageForPoints(1)).toBe(GROWTH_STAGE.SPROUT);
    expect(stageForPoints(2)).toBe(GROWTH_STAGE.SPROUT);
    expect(stageForPoints(3)).toBe(GROWTH_STAGE.LEAF);
    expect(stageForPoints(6)).toBe(GROWTH_STAGE.BLOOM);
    expect(stageForPoints(99)).toBe(GROWTH_STAGE.BLOOM);
  });
});

describe("applyCompletion", () => {
  it("plants a seed on the first completion of a kind", () => {
    const jar = applyCompletion(emptyJar(), completion(ACTIVITY_KIND.BODY));
    expect(jar.plants).toHaveLength(1);
    expect(jar.plants[0]).toMatchObject({ species: SPECIES.FERN, points: 0, slot: 0 });
  });

  it("adds a point to the growing plant on later completions", () => {
    const jar = applyMany(emptyJar(), ACTIVITY_KIND.BODY, 2);
    expect(jar.plants).toHaveLength(1);
    expect(jar.plants[0].points).toBe(1);
  });

  it("plants a different species for a different kind", () => {
    let jar = applyCompletion(emptyJar(), completion(ACTIVITY_KIND.BODY));
    jar = applyCompletion(jar, completion(ACTIVITY_KIND.CALM));
    expect(jar.plants.map((p) => p.species)).toEqual([SPECIES.FERN, SPECIES.MOSS]);
  });

  it("starts a new plant once the previous one has bloomed", () => {
    const jar = applyMany(emptyJar(), ACTIVITY_KIND.BODY, 8);
    expect(jar.plants).toHaveLength(2);
    expect(jar.plants[0].points).toBe(6);
    expect(jar.plants[1]).toMatchObject({ species: SPECIES.FERN, points: 0, slot: 1 });
  });

  it("leaves a full jar unchanged", () => {
    const plants = Array.from({ length: JAR_SLOTS }, (_, slot) => ({
      id: `2026-12-${slot}`,
      species: SPECIES.FERN,
      points: 6,
      slot,
    }));
    const full = { month: "2026-12", plants };
    expect(applyCompletion(full, completion(ACTIVITY_KIND.BODY))).toEqual(full);
  });

  it("does not mutate the input jar", () => {
    const jar = emptyJar();
    applyCompletion(jar, completion(ACTIVITY_KIND.BODY));
    expect(jar.plants).toHaveLength(0);
  });
});