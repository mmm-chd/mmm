import { PrismaClient } from "@prisma/client";

let client;

export function getPrisma() {
  if (!client) {
    client = globalThis.__techcomPrisma ?? new PrismaClient();
  }

  if (process.env.NODE_ENV !== "production") {
    globalThis.__techcomPrisma = client;
  }

  return client;
}
