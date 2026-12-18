import {
  FOG_ACTIVITY_ID,
  getActivity
} from "../../domain/activity/catalog.js";
import { logicalDate } from "../../domain/time/logical-date.js";
import * as prismaRepository from "./repository.js";
import * as prismaSessions from "../daily-sessions/repository.js";
import * as prismaPreferences from "../onboarding/repository.js";
import * as prismaTerrariums from "../terrariums/repository.js";
import { ensureAssignmentsInTransaction } from "../daily-sessions/service.js";
import {
  advanceInTransaction,
  replaceInTransaction,
  toPublicTerrarium
} from "../terrariums/service.js";

/**
 * Record one activity completion and advance the Terrarium by one event.
 * `actionId` is the Idempotency-Key: the same key never applies twice.
 */
export async function completeActivity(
  userId,
  { activityId, actionId } = {},
  options = {}
) {
  if (typeof actionId !== "string" || actionId.trim() === "") {
    return { status: 400, error: "Idempotency-Key header is required." };
  }

  if (typeof activityId !== "string" || activityId.trim() === "") {
    return { status: 400, error: "activityId is required." };
  }

  const activity = getActivity(activityId);

  if (!activity) {
    return { status: 422, error: "Unknown activity." };
  }

  const {
    repository = prismaRepository,
    sessions = prismaSessions,
    preferences = prismaPreferences,
    terrariums = prismaTerrariums,
    now = Date.now,
    gachaConfig,
    random
  } = options;
  const key = actionId.trim();
  const date = logicalDate(now());

  // Create the day's session before the transaction: an upsert race cannot be
  // recovered inside an aborted Postgres transaction.
  try {
    await sessions.ensureSession(userId, date);
  } catch (error) {
    if (error?.code !== "P2002") throw error;
  }

  try {
    return await repository.transaction(async (tx) => {
      const replay = async (completion) => ({
        completion,
        terrarium: toPublicTerrarium(await terrariums.findActive(userId, tx)),
        replayed: true
      });
      const existing = await repository.findCompletion(userId, key, tx);

      if (existing) return replay(existing);

      // Also locks the session row for the rest of this transaction.
      const daily = await ensureAssignmentsInTransaction(userId, date, {
        tx,
        repository: sessions,
        preferences
      });

      if (!daily) return { status: 409, error: "No daily session." };

      // A concurrent request with the same key may have committed while waiting.
      const locked = await repository.findCompletion(userId, key, tx);

      if (locked) return replay(locked);

      const assignment = daily.assignments.find(
        (item) => item.activityId === activity.id
      );

      if (!assignment) {
        return {
          status: 409,
          error: "Activity is not assigned to today's session."
        };
      }

      const completedActivityIds = daily.assignments
        .filter((item) => item.completion)
        .map((item) => item.activityId);

      if (completedActivityIds.includes(activity.id)) {
        return { status: 409, error: "Activity already completed today." };
      }

      if (completedActivityIds.length >= daily.assignments.length) {
        return { status: 409, error: "Daily activity limit reached." };
      }

      let terrarium;
      let completed = false;
      let archivedTerrariumId;

      if (activity.id === FOG_ACTIVITY_ID) {
        terrarium = await terrariums.findActive(userId, tx);

        if (!terrarium) {
          return { status: 404, error: "No active Terrarium." };
        }
      } else {
        const advanced = await advanceInTransaction(userId, {
          repository: terrariums,
          tx,
          now
        });

        if (advanced.status) return advanced;

        if (advanced.changed === false) {
          return { status: 409, error: "Terrarium is fully formed." };
        }

        terrarium = advanced.terrarium;
        completed = advanced.completed;

        if (advanced.completed) {
          const replaced = await replaceInTransaction(userId, {
            repository: terrariums,
            tx,
            terrarium: advanced.terrarium,
            gachaConfig,
            random,
            now
          });

          if (replaced.status) {
            // Roll the whole transaction back instead of committing a half state.
            const failure = new Error(replaced.error);

            failure.status = replaced.status;
            throw failure;
          }

          terrarium = replaced.terrarium;
          archivedTerrariumId = replaced.archived.id;
        }
      }

      const completion = await repository.createCompletion(
        {
          userId,
          dailySessionId: daily.id,
          activityId: activity.id,
          assignmentId: assignment.id,
          actionId: key
        },
        tx
      );

      return {
        completion,
        terrarium: toPublicTerrarium(terrarium),
        completed,
        ...(archivedTerrariumId ? { archivedTerrariumId } : {})
      };
    });
  } catch (error) {
    // Same key committed by a concurrent request: the unique actionId wins.
    if (
      error?.code === "P2002" &&
      String(error.meta?.target).includes("actionId")
    ) {
      const completion = await repository.findCompletion(userId, key);

      if (completion) {
        return {
          completion,
          terrarium: toPublicTerrarium(await terrariums.findActive(userId)),
          replayed: true
        };
      }
    }

    // The assignment was completed by a concurrent request.
    if (
      error?.code === "P2002" &&
      String(error.meta?.target).includes("assignmentId")
    ) {
      return { status: 409, error: "Activity already completed today." };
    }

    throw error;
  }
}
