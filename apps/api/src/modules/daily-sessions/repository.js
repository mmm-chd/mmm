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
