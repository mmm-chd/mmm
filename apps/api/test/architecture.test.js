import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SRC = fileURLToPath(new URL("../src/", import.meta.url));

async function jsFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await jsFiles(full)));
    } else if (/\.(js|jsx)$/.test(entry.name)) {
      files.push(full);
    }
  }

  return files;
}

test("route handlers keep data access inside modules", async () => {
  const routes = await jsFiles(path.join(SRC, "app", "api"));

  for (const file of routes) {
    const text = await readFile(file, "utf8");

    assert.doesNotMatch(
      text,
      /lib\/prisma|modules\/[a-z-]+\/repository/,
      `${path.relative(SRC, file)} accesses data directly`
    );
  }
});

test("domain logic stays free of Prisma and HTTP", async () => {
  const files = await jsFiles(path.join(SRC, "domain"));

  for (const file of files) {
    const text = await readFile(file, "utf8");

    assert.doesNotMatch(
      text,
      /lib\/prisma|lib\/http|modules\//,
      `${path.relative(SRC, file)} depends on infrastructure`
    );
  }
});
