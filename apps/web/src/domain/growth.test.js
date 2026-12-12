import { describe, expect, it } from "vitest";
import { applyCompletion, isBloomed, stageForPoints } from "@/domain/growth";
import { BUILD_SEQUENCE, PLANT_SLOTS } from "@/config/build";
import { ACTIVITY_KIND, GROWTH_STAGE } from "@/domain/types";

const LEN = BUILD_SEQUENCE.length;

const makeJar = ({ biome = "forest", buildStep = LEN, plants = [] } = {}) => ({
  month: "2026-12",
  biome: { id: biome, seed: 1 },
  buildStep,
  plants,
});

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

  it("knows which plants have bloomed", () => {
    expect(isBloomed({ points: 5 })).toBe(false);
    expect(isBloomed({ points: 6 })).toBe(true);
  });
});

describe("build phase", () => {
  it("advances one build step and plants nothing", () => {
    const jar = applyCompletion(makeJar({ buildStep: 0 }), completion(ACTIVITY_KIND.BODY));
    expect(jar.buildStep).toBe(1);
    expect(jar.plants).toEqual([]);
  });

  it("ignores the activity kind while building", () => {
    for (const kind of Object.values(ACTIVITY_KIND)) {
      expect(applyCompletion(makeJar({ buildStep: 2 }), completion(kind)).buildStep).toBe(3);
    }
  });

  it("finishes the build after exactly one completion per step", () => {
    const jar = applyMany(makeJar({ buildStep: 0 }), ACTIVITY_KIND.BODY, LEN);
    expect(jar.buildStep).toBe(LEN);
    expect(jar.plants).toEqual([]);
  });

  it("plants only on the completion after the build is finished", () => {
    const built = applyMany(makeJar({ buildStep: 0 }), ACTIVITY_KIND.BODY, LEN);
    const next = applyCompletion(built, completion(ACTIVITY_KIND.BODY));
    expect(next.plants).toHaveLength(1);
  });

  it("treats a jar without a build step as not started", () => {
    const legacy = { month: "2026-12", biome: { id: "forest", seed: 1 }, plants: [] };
    expect(applyCompletion(legacy, completion(ACTIVITY_KIND.BODY)).buildStep).toBe(1);
  });

  it("does not mutate the input jar", () => {
    const jar = makeJar({ buildStep: 0 });
    applyCompletion(jar, completion(ACTIVITY_KIND.BODY));
    expect(jar.buildStep).toBe(0);
  });
});

describe("growth phase", () => {
  it("plants a seed on the first completion of a kind", () => {
    const jar = applyCompletion(makeJar(), completion(ACTIVITY_KIND.BODY));
    expect(jar.plants).toHaveLength(1);
    expect(jar.plants[0]).toMatchObject({ species: "fern", points: 0, slot: 0 });
  });

  it("adds a point to the growing plant on later completions", () => {
    const jar = applyMany(makeJar(), ACTIVITY_KIND.BODY, 2);
    expect(jar.plants).toHaveLength(1);
    expect(jar.plants[0].points).toBe(1);
  });

  it("plants a different species for a different kind", () => {
    let jar = applyCompletion(makeJar(), completion(ACTIVITY_KIND.BODY));
    jar = applyCompletion(jar, completion(ACTIVITY_KIND.CALM));
    expect(jar.plants.map((p) => p.species)).toEqual(["fern", "moss"]);
  });

  it("starts a new plant once the previous one has bloomed", () => {
    const jar = applyMany(makeJar(), ACTIVITY_KIND.BODY, 8);
    expect(jar.plants).toHaveLength(2);
    expect(jar.plants[0].points).toBe(6);
    expect(jar.plants[1]).toMatchObject({ species: "fern", points: 0, slot: 1 });
  });

  it("uses the species of the jar's biome", () => {
    expect(applyCompletion(makeJar({ biome: "desert" }), completion(ACTIVITY_KIND.BODY)).plants[0].species).toBe("cactus");
    expect(applyCompletion(makeJar({ biome: "tropical" }), completion(ACTIVITY_KIND.SOCIAL)).plants[0].species).toBe("hibiscus");
  });

  it("leaves a full jar unchanged", () => {
    const plants = Array.from({ length: PLANT_SLOTS }, (_, slot) => ({
      id: `2026-12-${slot}`,
      species: "fern",
      points: 6,
      slot,
    }));
    const full = makeJar({ plants });
    expect(applyCompletion(full, completion(ACTIVITY_KIND.BODY))).toEqual(full);
  });

  it("ignores an unknown kind", () => {
    const jar = makeJar();
    expect(applyCompletion(jar, completion("nope"))).toBe(jar);
  });

  it("does not mutate the input jar", () => {
    const jar = makeJar();
    applyCompletion(jar, completion(ACTIVITY_KIND.BODY));
    expect(jar.plants).toHaveLength(0);
  });
});