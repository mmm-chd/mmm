import test from "node:test";
import assert from "node:assert/strict";
import { BIOME_IDS } from "../src/domain/biome/catalog.js";
import {
  MANIFEST_VERSION,
  getManifest
} from "../src/domain/biome/manifest.js";
import {
  ACTIVE_VERSIONS,
  BIOME_VERSION,
  resolveDefinitions
} from "../src/domain/terrarium/registry.js";
import { FORMATION_VERSION } from "../src/domain/terrarium/definitions.js";

test("resolves the active definition set for every biome", () => {
  for (const biomeId of BIOME_IDS) {
    const resolved = resolveDefinitions({ biomeId });

    assert.ok(resolved, `${biomeId} did not resolve`);
    assert.equal(resolved.biome.id, biomeId);
    assert.deepEqual(resolved.versions, { ...ACTIVE_VERSIONS });
    assert.equal(resolved.formation.biomeId, biomeId);
    assert.equal(resolved.manifest.biomeId, biomeId);
  }
});

test("the manifest covers exactly the formation elements", () => {
  for (const biomeId of BIOME_IDS) {
    const { manifest, formation } = resolveDefinitions({ biomeId });
    const elements = formation.elements.map((element) => element.id).sort();

    assert.deepEqual(Object.keys(manifest.assets).sort(), elements);

    for (const [elementId, assetId] of Object.entries(manifest.assets)) {
      assert.equal(typeof assetId, "string");
      assert.ok(assetId.startsWith(`${biomeId}_`), `${elementId} asset id`);
      assert.doesNotMatch(assetId, /[./\\]/, `${assetId} looks like a path`);
    }
  }
});

test("asset ids are unique across biomes", () => {
  const ids = BIOME_IDS.flatMap((biomeId) =>
    Object.values(getManifest(biomeId).assets)
  );

  assert.equal(new Set(ids).size, ids.length);
});

test("an unavailable version fails explicitly", () => {
  assert.equal(
    resolveDefinitions({ biomeId: "forest", versions: { ...ACTIVE_VERSIONS, formation: 99 } }),
    null
  );
  assert.equal(
    resolveDefinitions({ biomeId: "forest", versions: { ...ACTIVE_VERSIONS, manifest: 99 } }),
    null
  );
  assert.equal(
    resolveDefinitions({ biomeId: "forest", versions: { ...ACTIVE_VERSIONS, biome: 99 } }),
    null
  );
  assert.equal(getManifest("forest", 99), null);
});

test("unknown biomes do not resolve", () => {
  assert.equal(resolveDefinitions({ biomeId: "unknown" }), null);
  assert.equal(resolveDefinitions(), null);
  assert.equal(getManifest("unknown"), null);
});

test("versions are exposed for the assigned definition set", () => {
  assert.deepEqual(ACTIVE_VERSIONS, {
    biome: BIOME_VERSION,
    manifest: MANIFEST_VERSION,
    formation: FORMATION_VERSION
  });
  assert.equal(BIOME_VERSION, 1);
  assert.equal(MANIFEST_VERSION, 1);
  assert.equal(FORMATION_VERSION, 1);
});
