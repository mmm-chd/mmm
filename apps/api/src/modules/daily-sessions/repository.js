import { getPrisma } from "../../lib/prisma.js";

export function findSession(userId, date, tx = getPrisma()) {
  return tx.dailySession.findUnique({
    where: { userId_date: { userId, date } }
  });
}

export function createSession(userId, date, tx = getPrisma()) {
  return tx.dailySession.create({ data: { userId, date } });
}
