import {
  deriveTerrarium,
  createSnapshot,
  toStoredRuntime
} from "../../domain/pomodoro/snapshot.js";
import {
  normalizeExpectedRevision,
  normalizeTimezone,
  parseConfigPayload
} from "../../domain/pomodoro/config.js";
import { applyCommand, parseCommand } from "../../domain/pomodoro/commands.js";
import {
  isRetryableTransactionError,
  waitBeforeTransactionRetry
} from "../../lib/retry.js";
import * as repository from "./repository.js";

function invalidConfiguration(status = 400, message = "Invalid configuration.") {
  return { error: { status, message } };
}

export async function getSnapshot(userId, now = Date.now()) {
  const { config, runtime } = await repository.ensureTerrarium(userId);

  return createSnapshot({ config, runtime, now });
}

export async function updateConfig(
  userId,
  body,
  now = Date.now(),
  { repository: repo = repository } = {}
) {
  const expectedRevision = normalizeExpectedRevision(body?.expectedRevision);

  if (expectedRevision === undefined || expectedRevision === null) {
    return invalidConfiguration(400, "Expected revision is required.");
  }

  if (body?.timezone !== undefined && typeof body.timezone !== "string") {
    return invalidConfiguration(400, "Timezone must be text.");
  }

  const parsed = parseConfigPayload(body);

  if (parsed.error) {
    return { error: parsed.error };
  }

  return repo.transaction(async (tx) => {
    const { config: currentConfig, runtime: currentRuntime } =
      await repo.ensureTerrarium(userId, tx);
    const timezone = normalizeTimezone(body?.timezone, currentConfig.timezone);

    if (timezone === null) {
      return invalidConfiguration(422, "Timezone is invalid.");
    }

    const snapshot = createSnapshot({
      config: currentConfig,
      runtime: currentRuntime,
      now
    });

    if (snapshot.runtime.state === "working") {
      return {
        conflict: "Configuration cannot change while a session is running.",
        snapshot
      };
    }

    const updated = await repo.updateConfig(
      userId,
      expectedRevision,
      {
        ...parsed.config,
        timezone,
        revision: { increment: 1 }
      },
      tx
    );

    if (updated.count === 0) {
      const [latestConfig, latestRuntime] = await Promise.all([
        repo.findConfig(userId, tx),
        repo.findRuntime(userId, tx)
      ]);

      return {
        conflict: "Revision conflict.",
        snapshot: createSnapshot({
          config: latestConfig,
          runtime: latestRuntime,
          now
        })
      };
    }

    const savedConfig = {
      ...currentConfig,
      ...parsed.config,
      timezone,
      revision: currentConfig.revision + 1
    };

    return {
      snapshot: createSnapshot({
        config: savedConfig,
        runtime: currentRuntime,
        now
      })
    };
  });
}

async function loadSnapshot(userId, now, repo = repository) {
  const [config, runtime] = await Promise.all([
    repo.findConfig(userId),
    repo.findRuntime(userId)
  ]);

  return createSnapshot({ config, runtime, now });
}

export async function sendCommand(
  userId,
  body,
  now = Date.now(),
  { repository: repo = repository } = {}
) {
  const { command, error } = parseCommand(body);

  if (error) {
    return { error };
  }

  for (let attempt = 0; ; attempt += 1) {
    try {
      return await repo.transaction(async (tx) => {
        const [existing, { config, runtime }] = await Promise.all([
          repo.findAction(userId, command.actionId, tx),
          repo.ensureTerrarium(userId, tx)
        ]);
        const { derived, snapshot } = deriveTerrarium({ config, runtime, now });

        if (existing) {
          return { snapshot };
        }

        if (derived.revision !== command.expectedRevision) {
          return { conflict: "Revision conflict.", snapshot };
        }

        const applied = applyCommand({
          config,
          runtime: derived,
          command,
          now
        });

        if (applied.conflict) {
          return { conflict: applied.conflict, snapshot };
        }

        const updated = await repo.updateRuntime(
          userId,
          command.expectedRevision,
          {
            ...toStoredRuntime(applied.runtime),
            revision: { increment: 1 }
          },
          tx
        );

        if (updated.count === 0) {
          const latest = await repo.ensureTerrarium(userId, tx);

          return {
            conflict: "Revision conflict.",
            snapshot: createSnapshot({ ...latest, now })
          };
        }

        await repo.createAction(
          {
            userId,
            actionId: command.actionId,
            type: command.type,
            payload: command.payload
          },
          tx
        );

        const savedRuntime = {
          ...toStoredRuntime(applied.runtime),
          revision: command.expectedRevision + 1
        };

        return {
          snapshot: createSnapshot({ config, runtime: savedRuntime, now })
        };
      });
    } catch (error) {
      if (
        error?.code === "P2002" &&
        String(error.meta?.target).includes("actionId")
      ) {
        return { snapshot: await loadSnapshot(userId, now, repo) };
      }

      if (isRetryableTransactionError(error) && attempt < 2) {
        await waitBeforeTransactionRetry(attempt);
        continue;
      }

      throw error;
    }
  }
}
