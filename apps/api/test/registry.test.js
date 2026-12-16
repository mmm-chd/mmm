import test from "node:test";
import assert from "node:assert/strict";
import { BIOME_IDS } from "../src/domain/biome/catalog.js";
import { activeVersions } from "../src/domain/biome/definitions/index.js";
import { getManifest } from "../src/domain/biome/manifest.js";
import {
  getFormation,
  resolveDefinitions
} from "../src/domain/terrarium/registry.js";

test("resolves the active definition set for every biome", () => {
  for (const biomeId of BIOME_IDS) {
    const resolved = resolveDefinitions({ biomeId });

    assert.ok(resolved, `${biomeId} did not resolve`);
    assert.equal(resolved.biome.id, biomeId);
    assert.deepEqual(resolved.versions, activeVersions(biomeId));
    assert.equal(resolved.formation.biomeId, biomeId);
    assert.equal(resolved.manifest.biomeId, biomeId);
  }
});

test("the manifest covers exactly the formation elements", () => {
  const { manifest, formation } = resolveDefinitions({ biomeId: "forest" });
  const elements = formation.elements.map((element) => element.id).sort();

  assert.deepEqual(Object.keys(manifest.assets).sort(), elements);

  for (const [elementId, assetId] of Object.entries(manifest.assets)) {
    assert.equal(typeof assetId, "string");
    assert.ok(assetId.startsWith("forest_"), elementId);
    assert.doesNotMatch(assetId, /[./\\]/, `${assetId} looks like a path`);
  }
});

test("asset ids are stable", () => {
  assert.equal(getManifest("forest").assets.tree, "forest_tree");
  assert.equal(
    getManifest("forest").assets.plant_fern,
    "forest_plant_fern"
  );
});

test("an unavailable version fails explicitly", () => {
  const versions = activeVersions("forest");

  assert.equal(
    resolveDefinitions({
      biomeId: "forest",
      versions: { ...versions, formation: 99 }
    }),
    null
  );
  assert.equal(
    resolveDefinitions({
      biomeId: "forest",
      versions: { ...versions, manifest: 99 }
    }),
    null
  );
  assert.equal(
    resolveDefinitions({
      biomeId: "forest",
      versions: { ...versions, biome: 99 }
    }),
    null
  );
  assert.equal(getFormation("forest", { ...versions, biome: 99 }), null);
  assert.equal(getManifest("forest", 99), null);
});

test("unknown biomes do not resolve", () => {
  assert.equal(resolveDefinitions({ biomeId: "unknown" }), null);
  assert.equal(resolveDefinitions(), null);
  assert.equal(getFormation("unknown"), null);
  assert.equal(getManifest("unknown"), null);
});
