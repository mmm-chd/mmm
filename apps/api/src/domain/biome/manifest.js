// Asset Manifest: biome element -> stable Asset ID. It never stores file paths
// or renderer implementations; the frontend Asset Registry resolves the IDs.

import {
  activeBiomeDefinition,
  BIOME_DEFINITIONS
} from "./definitions/index.js";

// Per-element overrides when an element stops using the default ID scheme.
const ASSET_OVERRIDES = Object.freeze({});

export function manifestFor(definition) {
  const assets = {};

  for (const element of definition.elements) {
    assets[element.id] =
      ASSET_OVERRIDES[element.id] ?? `${definition.id}_${element.id}`;
  }

  return Object.freeze({
    biomeId: definition.id,
    version: definition.manifestVersion,
    assets: Object.freeze(assets)
  });
}

export function getManifest(
  biomeId,
  version = activeBiomeDefinition(biomeId)?.manifestVersion
) {
  const versions = BIOME_DEFINITIONS[biomeId];

  if (!versions || version === undefined) return null;

  const definition = Object.values(versions).find(
    (item) => item.manifestVersion === version
  );

  return definition ? manifestFor(definition) : null;
}
