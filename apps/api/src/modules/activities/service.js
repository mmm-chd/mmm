import { getActivity } from "../../domain/activity/catalog.js";
import { logicalDate } from "../../domain/time/logical-date.js";
import * as prismaRepository from "./repository.js";
import * as prismaSessions from "../daily-sessions/repository.js";
import * as prismaTerrariums from "../terrariums/repository.js";
import { advanceInTransaction, replaceInTransaction, toPublicTerrarium } from "../terrariums/service.js";

// Matches the current Website daily cap.
export const DAILY_ACTIVITY_CAP = 3;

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
    terrariums = prismaTerrariums,
    now = Date.now,
    cap = DAILY_ACTIVITY_CAP,
    gachaConfig,
    random
  } = options;
  const key = actionId.trim();

  return repository.transaction(async (tx) => {
    const existing = await repository.findCompletion(userId, key, tx);

    if (existing) {
      return {
        completion: existing,
        terrarium: toPublicTerrarium(await terrariums.findActive(userId, tx)),
        replayed: true
      };
    }

    const date = logicalDate(now());
    const session = await sessions.ensureSession(userId, date, tx);

    // One writer at a time per session; keeps the cap and duplicate checks honest.
    await sessions.lockSession(session.id, tx);

    if ((await repository.countCompletions(session.id, tx)) >= cap) {
      return { status: 409, error: "Daily activity limit reached." };
    }

    if (
      (await repository.countActivityCompletions(
        session.id,
        activity.id,
        tx
      )) > 0
    ) {
      return { status: 409, error: "Activity already completed today." };
    }

    const advanced = await advanceInTransaction(userId, {
      repository: terrariums,
      tx,
      now
    });

    if (advanced.status) return advanced;

    if (advanced.changed === false) {
      return { status: 409, error: "Terrarium is fully formed." };
    }

    let terrarium = advanced.terrarium;
    let archivedTerrariumId;

    if (advanced.completed) {
      const replaced = await replaceInTransaction(userId, {
        repository: terrariums,
        tx,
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

    const completion = await repository.createCompletion(
      {
        userId,
        dailySessionId: session.id,
        activityId: activity.id,
        actionId: key
      },
      tx
    );

    return {
      completion,
      terrarium: toPublicTerrarium(terrarium),
      completed: advanced.completed,
      ...(archivedTerrariumId ? { archivedTerrariumId } : {})
    };
  });
}
