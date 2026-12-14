import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const spec = JSON.parse(
  await readFile(new URL("../src/app/docs/openapi.json", import.meta.url), "utf8")
);

function assertDescribed(schema, path) {
  if (!schema || typeof schema !== "object") return;

  for (const [name, property] of Object.entries(schema.properties ?? {})) {
    assert.ok(
      property.description,
      `${path}.${name} is missing a description`
    );
    assertDescribed(property, `${path}.${name}`);
  }

  if (schema.items) assertDescribed(schema.items, `${path}[]`);
}

function collectRefs(value, refs = []) {
  if (Array.isArray(value)) {
    for (const item of value) collectRefs(item, refs);
    return refs;
  }

  if (value && typeof value === "object") {
    if (typeof value.$ref === "string") refs.push(value.$ref);
    for (const child of Object.values(value)) collectRefs(child, refs);
  }

  return refs;
}

test("every OpenAPI schema property has a description", () => {
  for (const [name, schema] of Object.entries(spec.components.schemas)) {
    assert.ok(schema.description, `${name} is missing a description`);
    assertDescribed(schema, name);
  }
});

test("every OpenAPI reference resolves", () => {
  for (const ref of collectRefs(spec)) {
    if (!ref.startsWith("#/components/schemas/")) continue;

    const name = ref.split("/").pop();

    assert.ok(spec.components.schemas[name], `Unresolved reference: ${ref}`);
  }
});
