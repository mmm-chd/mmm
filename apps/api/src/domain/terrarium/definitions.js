// Formation definitions per biome. These reference existing scene elements and
// stages only; they never describe layout, coordinates, or assets.

import { BIOME_IDS, getBiome, plantElementId } from "../biome/catalog.js";

const STRUCTURAL_ELEMENTS = Object.freeze([
  { id: "foundation_gravel", type: "growth", maxStage: 1, required: true },
  { id: "foundation_soil", type: "growth", maxStage: 1, required: true },
  { id: "foundation_rich_soil", type: "growth", maxStage: 1, required: true },
  { id: "foundation_stones", type: "growth", maxStage: 1, required: true },
  { id: "grass", type: "growth", maxStage: 2, required: true },
  { id: "tree", type: "growth", maxStage: 2, required: true },
  { id: "bamboo", type: "growth", maxStage: 2, required: true },
  { id: "flowers", type: "growth", maxStage: 1, required: true },
  { id: "lantern", type: "one-time", maxStage: 1, required: true },
  { id: "log", type: "one-time", maxStage: 1, required: true },
  { id: "house", type: "one-time", maxStage: 1, required: true },
  { id: "leaf", type: "one-time", maxStage: 1, required: true },
  { id: "glass_fog", type: "transient", maxStage: 2, required: false },
  { id: "fireflies", type: "transient", maxStage: 1, required: false },
  { id: "particles", type: "transient", maxStage: 1, required: false }
]);

const STRUCTURAL_EVENTS = Object.freeze([
  { eventId: "foundation_gravel", elementId: "foundation_gravel", action: "grow", stage: 1 },
  { eventId: "foundation_soil", elementId: "foundation_soil", action: "grow", stage: 1 },
  { eventId: "foundation_rich_soil", elementId: "foundation_rich_soil", action: "grow", stage: 1 },
  { eventId: "foundation_stones", elementId: "foundation_stones", action: "grow", stage: 1 },
  { eventId: "grass_1", elementId: "grass", action: "grow", stage: 1 },
  { eventId: "grass_2", elementId: "grass", action: "grow", stage: 2 },
  { eventId: "tree_1", elementId: "tree", action: "grow", stage: 1 },
  { eventId: "tree_2", elementId: "tree", action: "grow", stage: 2 },
  { eventId: "bamboo_1", elementId: "bamboo", action: "grow", stage: 1 },
  { eventId: "bamboo_2", elementId: "bamboo", action: "grow", stage: 2 },
  { eventId: "house", elementId: "house", action: "reveal", stage: 1 },
  { eventId: "lantern", elementId: "lantern", action: "reveal", stage: 1 },
  { eventId: "log", elementId: "log", action: "reveal", stage: 1 },
  { eventId: "flowers", elementId: "flowers", action: "grow", stage: 1 },
  { eventId: "leaf", elementId: "leaf", action: "reveal", stage: 1 }
]);

export const FORMATION_VERSION = 1;

function elementId(element) {
  return element.type === "plant" ? plantElementId(element.id) : element.id;
}

function formationType(element) {
  if (element.type === "plant") return "growth";
  if (element.type === "prop") return "one-time";

  return "transient";
}

function biomeElements(biome) {
  return biome.elements.map((element) => ({
    id: elementId(element),
    type: formationType(element),
    maxStage: element.maxStage,
    required: element.required
  }));
}

// Round-robin by stage across every non-transient biome element, so a plant
// reaches stage 1 before any reaches stage 2. Transient elements get no events.
function biomeEvents(biome) {
  const active = biome.elements.filter(
    (element) => element.type !== "transient"
  );
  const maxStage = Math.max(0, ...active.map((element) => element.maxStage));
  const events = [];

  for (let stage = 1; stage <= maxStage; stage += 1) {
    for (const element of active) {
      if (stage > element.maxStage) continue;

      const id = elementId(element);

      events.push({
        eventId: `${id}_stage_${stage}`,
        elementId: id,
        action: element.type === "plant" ? "grow" : "reveal",
        stage
      });
    }
  }

  return events;
}

function buildFormation(biomeId) {
  const biome = getBiome(biomeId);

  if (!biome) return null;

  return Object.freeze({
    biomeId,
    version: FORMATION_VERSION,
    elements: Object.freeze([
      ...STRUCTURAL_ELEMENTS,
      ...biomeElements(biome)
    ]),
    events: Object.freeze([
      ...STRUCTURAL_EVENTS,
      ...biomeEvents(biome)
    ])
  });
}

export const FORMATIONS = Object.freeze(
  Object.fromEntries(BIOME_IDS.map((id) => [id, buildFormation(id)]))
);

export function getFormation(biomeId, version = FORMATION_VERSION) {
  const formation = Object.hasOwn(FORMATIONS, biomeId)
    ? FORMATIONS[biomeId]
    : null;

  return formation && formation.version === version ? formation : null;
}

export const STRUCTURAL_EVENT_COUNT = STRUCTURAL_EVENTS.length;
