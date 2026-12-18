import { logicalDate } from "../../domain/time/logical-date.js";
import {
  ACTIVITY_KINDS,
  FOG_ACTIVITY_ID,
  activeActivitiesByKind,
  getActivity
} from "../../domain/activity/catalog.js";
import {
  preferenceTagsFromAnswers,
  selectActivity
} from "../../domain/assignment/select.js";
import {
  isRetryableTransactionError,
  waitBeforeTransactionRetry
} from "../../lib/retry.js";
import * as prismaRepository from "./repository.js";
import * as prismaPreferences from "../onboarding/repository.js";

const ASSIGNMENTS_PER_DAY = ACTIVITY_KINDS.length;

function dateKey(date) {
  return date.toISOString().slice(0, 10);
}

function sortAssignments(assignments) {
  return [...assignments].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
}

async function ensureSessionRow(userId, date, repository) {
  try {
    return await repository.ensureSession(userId, date);
  } catch (error) {
    if (error?.code === "P2002") {
      return repository.findSessionWithAssignments(userId, date);
    }

    throw error;
  }
}

/**
 * Make sure the session has exactly one assignment per kind.
 * Caller must already hold a transaction; this locks the session row.
 */
export async function ensureAssignmentsInTransaction(
  userId,
  date,
  { tx, repository = prismaRepository, preferences = prismaPreferences } = {}
) {
  const session = await repository.findSessionWithAssignments(userId, date, tx);

  if (!session) return null;

  await repository.lockSession(session.id, tx);

  const hasFogAssignment = session.assignments.some(
    (assignment) => assignment.activityId === FOG_ACTIVITY_ID
  );

  if (session.assignments.length === ASSIGNMENTS_PER_DAY) {
    if (hasFogAssignment) return session;

    // Backfill without deleting completed assignments. Prefer the calm slot
    // so the remaining assignments still cover distinct kinds when possible.
    const openAssignment =
      session.assignments.find(
        (assignment) =>
          !assignment.completion &&
          getActivity(assignment.activityId)?.kind === "calm"
      ) ??
      session.assignments.find((assignment) => !assignment.completion);

    if (!openAssignment) return session;

    await repository.deleteAssignment(openAssignment.id, tx);
    const [created] = await repository.createAssignments(
      [
        {
          dailySessionId: session.id,
          activityId: FOG_ACTIVITY_ID,
          position: openAssignment.position
        }
      ],
      tx
    );

    return {
      ...session,
      assignments: sortAssignments([
        ...session.assignments.filter(
          (assignment) => assignment.id !== openAssignment.id
        ),
        { ...created, completion: null }
      ])
    };
  }

  // Regenerate incomplete assignments.
  if (session.assignments.length > 0) {
    console.warn(
      "Terrarium: incomplete daily assignments regenerated.",
      session.id
    );
    await repository.deleteAssignments(session.id, tx);
  }

  const preference = await preferences.findPreference(userId, tx);
  const preferenceTags = preferenceTagsFromAnswers(preference?.answers);
  const key = dateKey(date);
  const rows = [];

  for (const kind of ACTIVITY_KINDS) {
    const selected =
      kind === "calm"
        ? getActivity(FOG_ACTIVITY_ID)
        : selectActivity({
            candidates: activeActivitiesByKind(kind),
            preferenceTags,
            userId,
            date: key,
            kind
          });

    if (selected) {
      rows.push({
        dailySessionId: session.id,
        activityId: selected.id,
        position: rows.length
      });
    }
  }

  if (rows.length > 0) {
    const created = await repository.createAssignments(rows, tx);

    return {
      ...session,
      assignments: sortAssignments(
        created.map((row) => ({ ...row, completion: null }))
      )
    };
  }

  return { ...session, assignments: [] };
}

function isCompleteSession(session) {
  return (
    session?.assignments.length === ASSIGNMENTS_PER_DAY &&
    session.assignments.some(
      (assignment) => assignment.activityId === FOG_ACTIVITY_ID
    )
  );
}

/** Today's session for the user, with its four assignments. */
export async function currentSession(
  userId,
  {
    now = Date.now(),
    repository = prismaRepository,
    preferences = prismaPreferences
  } = {}
) {
  const date = logicalDate(now);
  let session = await repository.findSessionWithAssignments(userId, date);

  // Fast path: a complete session is read-only, no transaction or lock needed.
  if (isCompleteSession(session)) return session;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      if (!session) session = await ensureSessionRow(userId, date, repository);

      const resolved = await repository.transaction((tx) =>
        ensureAssignmentsInTransaction(userId, date, {
          tx,
          repository,
          preferences
        })
      );

      if (resolved) return resolved;

      session = null;
    } catch (error) {
      if (!isRetryableTransactionError(error) || attempt === 2) throw error;
    }

    if (attempt < 2) await waitBeforeTransactionRetry(attempt);
  }

  throw new Error("Daily session could not be loaded.");
}

/** Client-facing shape of the current session. */
export async function currentSessionView(userId, options = {}) {
  const session = await currentSession(userId, options);

  return {
    id: session.id,
    date: session.date.toISOString().slice(0, 10),
    activities: session.assignments.map((assignment) => ({
      activityId: assignment.activityId,
      position: assignment.position,
      completed: Boolean(assignment.completion)
    }))
  };
}
