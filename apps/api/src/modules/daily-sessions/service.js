import { logicalDate } from "../../domain/time/logical-date.js";
import { createSession, findSession } from "./repository.js";

/**
 * Today's session for the user, created on first use.
 * The unique (userId, date) constraint makes concurrent calls safe.
 */
export async function currentSession(userId, now = Date.now()) {
  const date = logicalDate(now);
  const existing = await findSession(userId, date);

  if (existing) return existing;

  try {
    return await createSession(userId, date);
  } catch (error) {
    if (error?.code === "P2002") return findSession(userId, date);

    throw error;
  }
}
