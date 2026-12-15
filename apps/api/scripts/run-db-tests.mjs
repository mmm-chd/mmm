// Runs the Prisma migrations against TEST_DATABASE_URL, then the integration
// tests. Never point TEST_DATABASE_URL at a real database: it is migrated.

import { spawnSync } from "node:child_process";

const url = process.env.TEST_DATABASE_URL;

if (!url) {
  console.error(
    "Set TEST_DATABASE_URL to a disposable Postgres database (see docker-compose.test.yml)."
  );
  process.exit(1);
}

const env = { ...process.env, DATABASE_URL: url, DIRECT_URL: url };

function run(command, args) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env,
    shell: process.platform === "win32"
  });

  if (result.status !== 0) process.exit(result.status ?? 1);
}

run("pnpm", ["exec", "prisma", "migrate", "deploy"]);
run("node", ["--test", "test/integration/**/*.test.js"]);
