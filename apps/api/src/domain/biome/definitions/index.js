// Versioned biome definitions. Released versions are immutable: add a new
// version instead of editing one that Terrariums may already reference.

import { forestV1 } from "./forest.js";
import { tropicalV1 } from "./tropical.js";

export const BIOME_DEFINITIONS = Object.freeze({
  forest: Object.freeze({ 1: forestV1 }),
  tropical: Object.freeze({ 1: tropicalV1 })
});

export function getBiomeDefinition(biomeId, version) {
  if (!Number.isInteger(version)) return null;

  return BIOME_DEFINITIONS[biomeId]?.[version] ?? null;
}

export function activeBiomeDefinition(biomeId) {
  const versions = BIOME_DEFINITIONS[biomeId];

  if (!versions) return null;

  const latest = Math.max(...Object.keys(versions).map(Number));

  return versions[latest];
}

export function activeVersions(biomeId) {
  const definition = activeBiomeDefinition(biomeId);

  if (!definition) return null;

  return {
    biome: definition.version,
    manifest: definition.manifestVersion,
    formation: definition.formationVersion
  };
}
