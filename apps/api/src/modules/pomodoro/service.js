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
import * as repository from "./repository.js";

function invalidConfiguration(status = 400) {
  return { error: { status, message: "Invalid configuration." } };
}

export async function getSnapshot(userId, now = Date.now()) {
  const { config, runtime } = await repository.ensureTerrarium(userId);

  return createSnapshot({ config, runtime, now });
}

export async function updateConfig(userId, body, now = Date.now()) {
  const expectedRevision = normalizeExpectedRevision(body?.expectedRevision);

  if (expectedRevision === undefined || expectedRevision === null) {
    return invalidConfiguration(400);
  }

  if (body?.timezone !== undefined && typeof body.timezone !== "string") {
    return invalidConfiguration(400);
  }

  const parsed = parseConfigPayload(body);

  if (parsed.error) {
    return { error: parsed.error };
  }

  return repository.transaction(async (tx) => {
    const { config: currentConfig, runtime: currentRuntime } =
      await repository.ensureTerrarium(userId, tx);
    const timezone = normalizeTimezone(body?.timezone, currentConfig.timezone);

    if (timezone === null) {
      return invalidConfiguration(422);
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

    const updated = await repository.updateConfig(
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
        repository.findConfig(userId, tx),
        repository.findRuntime(userId, tx)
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

    const [savedConfig, latestRuntime] = await Promise.all([
      repository.findConfig(userId, tx),
      repository.findRuntime(userId, tx)
    ]);

    return {
      snapshot: createSnapshot({
        config: savedConfig,
        runtime: latestRuntime,
        now
      })
    };
  });
}

async function loadSnapshot(userId, now) {
  const [config, runtime] = await Promise.all([
    repository.findConfig(userId),
    repository.findRuntime(userId)
  ]);

  return createSnapshot({ config, runtime, now });
}

export async function sendCommand(userId, body, now = Date.now()) {
  const { command, error } = parseCommand(body);

  if (error) {
    return { error };
  }

  try {
    return await repository.transaction(async (tx) => {
      const existing = await repository.findAction(userId, command.actionId, tx);
      const { config, runtime } = await repository.ensureTerrarium(userId, tx);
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

      const updated = await repository.updateRuntime(
        userId,
        command.expectedRevision,
        {
          ...toStoredRuntime(applied.runtime),
          revision: { increment: 1 }
        },
        tx
      );

      if (updated.count === 0) {
        const latest = await repository.ensureTerrarium(userId, tx);

        return {
          conflict: "Revision conflict.",
          snapshot: createSnapshot({ ...latest, now })
        };
      }

      await repository.createAction(
        {
          userId,
          actionId: command.actionId,
          type: command.type,
          payload: command.payload
        },
        tx
      );

      const savedRuntime = await repository.findRuntime(userId, tx);

      return {
        snapshot: createSnapshot({ config, runtime: savedRuntime, now })
      };
    });
  } catch (error) {
    if (
      error?.code === "P2002" &&
      String(error.meta?.target).includes("actionId")
    ) {
      return { snapshot: await loadSnapshot(userId, now) };
    }

    throw error;
  }
}
