// Resolves the exact definition set assigned to a Terrarium. A stored version
// that is no longer available must fail explicitly, never fall back silently.

import { getBiome } from "../biome/catalog.js";
import {
  activeVersions,
  getBiomeDefinition
} from "../biome/definitions/index.js";
import { manifestFor } from "../biome/manifest.js";

/**
 * @param {{ biomeId: string, versions?: { biome: number, manifest: number, formation: number } }} input
 */
export function resolveDefinitions({ biomeId, versions } = {}) {
  const biome = getBiome(biomeId);
  const requested = versions ?? activeVersions(biomeId);

  if (!biome || !requested) return null;

  const definition = getBiomeDefinition(biomeId, requested.biome);

  if (!definition) return null;
  if (definition.manifestVersion !== requested.manifest) return null;
  if (definition.formationVersion !== requested.formation) return null;

  return {
    biome,
    definition,
    manifest: manifestFor(definition),
    formation: {
      biomeId,
      version: definition.formationVersion,
      elements: definition.elements,
      events: definition.formation
    },
    versions: { ...requested }
  };
}

export function getFormation(biomeId, versions) {
  const requested = versions ?? activeVersions(biomeId);

  if (!requested) return null;

  return resolveDefinitions({ biomeId, versions: requested })?.formation ?? null;
}
