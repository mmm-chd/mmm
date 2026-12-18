const FOG_ACTIVITY_ID = "clean-fog";

const FOUNDATION_ELEMENT_IDS = [
  "foundation_gravel",
  "foundation_soil",
  "foundation_rich_soil",
  "foundation_stones",
];

function stageMap(elements = []) {
  const map = new Map();

  for (const element of elements) {
    if (!element || typeof element.id !== "string") continue;

    const stage = Number(element.stage);
    map.set(element.id, Number.isFinite(stage) ? Math.max(0, stage) : 0);
  }

  return map;
}

function mapPlants(elements = []) {
  const plants = [];

  for (const element of elements) {
    if (!element || typeof element.id !== "string") continue;
    if (!element.id.startsWith("plant_")) continue;

    const stage = Number(element.stage);
    if (!Number.isFinite(stage) || stage <= 0) continue;

    const species = element.id.slice("plant_".length).replaceAll("_", "-");

    plants.push({
      id: element.id,
      species,
      slot: Math.min(plants.length, 5),
      stage: Math.min(3, Math.max(1, Math.floor(stage))),
    });
  }

  return plants;
}

/** Fog is wipeable while assigned, then fades once the activity is done. */
export function fogStepFor(assignedActivityIds = [], doneIds = []) {
  if (!assignedActivityIds.includes(FOG_ACTIVITY_ID)) return 0;

  return doneIds.includes(FOG_ACTIVITY_ID) ? 2 : 1;
}

/** Keep API failure details for partially loaded collection data. */
export function supportErrorMessage(results = []) {
  const rejected = results.filter((result) => result?.status === "rejected");

  if (rejected.length === 0) return "";

  const messages = [
    ...new Set(
      rejected
        .map((result) => result.reason?.message)
        .filter((message) => typeof message === "string" && message.trim()),
    ),
  ];

  if (messages.length === 0) {
    return "Some collection data could not be loaded.";
  }

  return `Some collection data could not be loaded: ${messages.join("; ")}`;
}

/**
 * Map the API Terrarium payload to the props used by TerrariumScene.
 * Missing elements fall back to stage 0 so old definitions still render.
 */
export function mapTerrariumView(current) {
  const elements = Array.isArray(current?.elements) ? current.elements : [];
  const stages = stageMap(elements);
  const stageOf = (id) => stages.get(id) ?? 0;
  const foundationStep = FOUNDATION_ELEMENT_IDS.reduce(
    (count, id) => count + (stageOf(id) >= 1 ? 1 : 0),
    0,
  );
  const events = current?.formation?.events;

  return {
    biomeId: current?.terrarium?.biomeId ?? null,
    formationStep: current?.terrarium?.formationStep ?? 0,
    formationTotal: Array.isArray(events) ? events.length : 0,
    foundationStep,
    foliageStep: 0,
    grassStep: stageOf("grass"),
    fireflyStep: stageOf("fireflies"),
    treeStep: stageOf("tree"),
    bambooStep: stageOf("bamboo"),
    lanternStep: stageOf("lantern"),
    logStep: stageOf("log"),
    houseStep: stageOf("house"),
    leafStep: stageOf("leaf"),
    flowerStep: stageOf("flowers"),
    glassStep: stageOf("glass_fog"),
    plants: mapPlants(elements),
  };
}
