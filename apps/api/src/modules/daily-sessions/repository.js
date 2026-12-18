import { getPrisma } from "../../lib/prisma.js";

export function transaction(work) {
  return getPrisma().$transaction(work);
}

export function findSessionWithAssignments(userId, date, tx = getPrisma()) {
  return tx.dailySession.findUnique({
    where: { userId_date: { userId, date } },
    include: {
      assignments: {
        orderBy: { position: "asc" },
        include: { completion: { select: { id: true } } }
      }
    }
  });
}

export async function ensureSession(userId, date, tx = getPrisma()) {
  const existing = await tx.dailySession.findUnique({
    where: { userId_date: { userId, date } },
    include: { assignments: { orderBy: { position: "asc" } } }
  });

  if (existing) return existing;

  return tx.dailySession.upsert({
    where: { userId_date: { userId, date } },
    update: {},
    create: { userId, date },
    include: { assignments: { orderBy: { position: "asc" } } }
  });
}

// Serializes writes of one session so the daily cap cannot be raced.
export function lockSession(dailySessionId, tx = getPrisma()) {
  return tx.$queryRaw`SELECT "id" FROM "DailySession" WHERE "id" = ${dailySessionId} FOR UPDATE`;
}

export function deleteAssignments(dailySessionId, tx = getPrisma()) {
  return tx.activityAssignment.deleteMany({ where: { dailySessionId } });
}

export function deleteAssignment(assignmentId, tx = getPrisma()) {
  return tx.activityAssignment.delete({ where: { id: assignmentId } });
}

export function createAssignments(data, tx = getPrisma()) {
  return tx.activityAssignment.createMany({ data });
}
