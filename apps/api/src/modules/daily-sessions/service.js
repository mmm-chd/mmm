import { logicalDate } from "../../domain/time/logical-date.js";
import * as prismaRepository from "./repository.js";

/**
 * Today's session for the user, created on first use.
 * The unique (userId, date) constraint makes concurrent calls safe.
 */
export async function currentSession(
  userId,
  { now = Date.now(), repository = prismaRepository } = {}
) {
  const date = logicalDate(now);
  const existing = await repository.findSessionWithAssignments(userId, date);

  if (existing) return existing;

  try {
    return await repository.createSession(userId, date);
  } catch (error) {
    if (error?.code === "P2002") {
      return repository.findSessionWithAssignments(userId, date);
    }

    throw error;
  }
}

/** Client-facing shape of the current session. */
export async function currentSessionView(userId, options = {}) {
  const session = await currentSession(userId, options);

  return {
    id: session.id,
    date: session.date.toISOString().slice(0, 10),
    activities: (session.assignments ?? []).map((assignment) => ({
      activityId: assignment.activityId,
      position: assignment.position
    }))
  };
}
