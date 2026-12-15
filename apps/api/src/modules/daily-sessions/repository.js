import { getPrisma } from "../../lib/prisma.js";

export function findSessionWithAssignments(userId, date, tx = getPrisma()) {
  return tx.dailySession.findUnique({
    where: { userId_date: { userId, date } },
    include: { assignments: { orderBy: { position: "asc" } } }
  });
}

export function createSession(userId, date, tx = getPrisma()) {
  return tx.dailySession.create({
    data: { userId, date },
    include: { assignments: true }
  });
}

export function ensureSession(userId, date, tx = getPrisma()) {
  return tx.dailySession.upsert({
    where: { userId_date: { userId, date } },
    update: {},
    create: { userId, date },
    include: { assignments: { orderBy: { position: "asc" } } }
  });
}

// Serializes completions of one session so the daily cap cannot be raced.
export function lockSession(dailySessionId, tx = getPrisma()) {
  return tx.$queryRaw`SELECT "id" FROM "DailySession" WHERE "id" = ${dailySessionId} FOR UPDATE`;
}
