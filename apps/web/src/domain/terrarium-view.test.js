import { describe, expect, it } from "vitest";
import {
  fogStepFor,
  mapTerrariumView,
  supportErrorMessage,
} from "@/domain/terrarium-view";

describe("mapTerrariumView", () => {
  it("maps API element stages to scene props and plants", () => {
    const view = mapTerrariumView({
      terrarium: { biomeId: "forest", formationStep: 17 },
      formation: { events: new Array(27).fill(null) },
      elements: [
        { id: "foundation_gravel", stage: 1, maxStage: 1 },
        { id: "foundation_soil", stage: 1, maxStage: 1 },
        { id: "foundation_rich_soil", stage: 0, maxStage: 1 },
        { id: "foundation_stones", stage: 1, maxStage: 1 },
        { id: "grass", stage: 2, maxStage: 2 },
        { id: "tree", stage: 1, maxStage: 2 },
        { id: "bamboo", stage: 2, maxStage: 2 },
        { id: "flowers", stage: 1, maxStage: 1 },
        { id: "lantern", stage: 1, maxStage: 1 },
        { id: "log", stage: 0, maxStage: 1 },
        { id: "house", stage: 1, maxStage: 1 },
        { id: "leaf", stage: 1, maxStage: 1 },
        { id: "glass_fog", stage: 2, maxStage: 2 },
        { id: "fireflies", stage: 1, maxStage: 1 },
        { id: "plant_fern", stage: 3, maxStage: 3 },
        { id: "plant_flower", stage: 1, maxStage: 3 },
        { id: "plant_moss", stage: 0, maxStage: 3 },
      ],
    });

    expect(view).toMatchObject({
      biomeId: "forest",
      formationStep: 17,
      formationTotal: 27,
      foundationStep: 3,
      grassStep: 2,
      fireflyStep: 1,
      treeStep: 1,
      bambooStep: 2,
      lanternStep: 1,
      logStep: 0,
      houseStep: 1,
      leafStep: 1,
      flowerStep: 1,
      glassStep: 2,
    });
    expect(view.plants).toEqual([
      { id: "plant_fern", species: "fern", slot: 0, stage: 3 },
      { id: "plant_flower", species: "flower", slot: 1, stage: 1 },
    ]);
  });

  it("maps the fog activity to wipe and fade phases", () => {
    expect(fogStepFor(["walk"], [])).toBe(0);
    expect(fogStepFor(["clean-fog"], [])).toBe(1);
    expect(fogStepFor(["clean-fog"], ["clean-fog"])).toBe(2);
  });

  it("handles empty or missing data safely", () => {
    const view = mapTerrariumView(null);

    expect(view).toMatchObject({
      biomeId: null,
      formationStep: 0,
      formationTotal: 0,
      foundationStep: 0,
      grassStep: 0,
      plants: [],
    });
  });
});

describe("supportErrorMessage", () => {
  it("keeps API failure details and ignores duplicate messages", () => {
    expect(
      supportErrorMessage([
        { status: "fulfilled", value: {} },
        {
          status: "rejected",
          reason: new Error("Unable to load collection."),
        },
        {
          status: "rejected",
          reason: new Error("Unable to load collection."),
        },
        { status: "rejected", reason: new Error("Request timed out.") },
      ]),
    ).toBe(
      "Some collection data could not be loaded: Unable to load collection.; Request timed out.",
    );
  });

  it("uses the fallback message when no detail is available", () => {
    expect(
      supportErrorMessage([{ status: "rejected", reason: null }]),
    ).toBe("Some collection data could not be loaded.");
    expect(
      supportErrorMessage([{ status: "fulfilled", value: {} }]),
    ).toBe("");
  });
});
