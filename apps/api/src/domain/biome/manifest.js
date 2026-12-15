// Asset Manifest: biome element -> stable Asset ID. It never stores file paths
// or renderer implementations; the frontend Asset Registry resolves the IDs.

import { BIOME_IDS } from "./catalog.js";
import { getFormation } from "../terrarium/definitions.js";

export const MANIFEST_VERSION = 1;

// Per-element overrides when an element stops using the default ID scheme.
const ASSET_OVERRIDES = Object.freeze({});

function buildManifest(biomeId) {
  const formation = getFormation(biomeId);

  if (!formation) return null;

  const assets = {};

  for (const element of formation.elements) {
    assets[element.id] =
      ASSET_OVERRIDES[element.id] ?? `${biomeId}_${element.id}`;
  }

  return Object.freeze({
    biomeId,
    version: MANIFEST_VERSION,
    assets: Object.freeze(assets)
  });
}

const MANIFESTS = Object.freeze(
  Object.fromEntries(BIOME_IDS.map((id) => [id, buildManifest(id)]))
);

export function getManifest(biomeId, version = MANIFEST_VERSION) {
  const manifest = Object.hasOwn(MANIFESTS, biomeId)
    ? MANIFESTS[biomeId]
    : null;

  return manifest && manifest.version === version ? manifest : null;
}
