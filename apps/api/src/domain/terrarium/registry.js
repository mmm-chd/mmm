// Resolves the exact definition set assigned to a Terrarium. A stored version
// that is no longer available must fail explicitly, never fall back silently.

import { getBiome } from "../biome/catalog.js";
import { getManifest, MANIFEST_VERSION } from "../biome/manifest.js";
import { getFormation, FORMATION_VERSION } from "./definitions.js";

export const BIOME_VERSION = 1;

export const ACTIVE_VERSIONS = Object.freeze({
  biome: BIOME_VERSION,
  manifest: MANIFEST_VERSION,
  formation: FORMATION_VERSION
});

/**
 * @param {{ biomeId: string, versions?: { biome: number, manifest: number, formation: number } }} input
 * @returns {{ biome: object, manifest: object, formation: object, versions: object } | null}
 */
export function resolveDefinitions({ biomeId, versions = ACTIVE_VERSIONS } = {}) {
  const biome = getBiome(biomeId);
  const requested = versions ?? ACTIVE_VERSIONS;

  if (!biome || requested.biome !== BIOME_VERSION) return null;

  const manifest = getManifest(biomeId, requested.manifest);
  const formation = getFormation(biomeId, requested.formation);

  if (!manifest || !formation) return null;

  return {
    biome,
    manifest,
    formation,
    versions: {
      biome: requested.biome,
      manifest: requested.manifest,
      formation: requested.formation
    }
  };
}
