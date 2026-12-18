import { randomBytes } from "node:crypto";
import {
  isRetryableTransactionError,
  waitBeforeTransactionRetry
} from "../../lib/retry.js";
import { BIOME_IDS } from "../../domain/biome/catalog.js";
import { selectBiome } from "../../domain/biome/gacha.js";
import { resolveDefinitions } from "../../domain/terrarium/registry.js";
import {
  applyFormationEvent,
  isFullyFormed,
  normalizeProgress
} from "../../domain/terrarium/progression.js";
import * as prismaRepository from "./repository.js";

function secureRandom() {
  return randomBytes(6).readUIntBE(0, 6) / 2 ** 48;
}

function initialElementState(formation) {
  return Object.fromEntries(
    formation.elements.map((element) => [element.id, 0])
  );
}

function versionsOf(terrarium) {
  return {
    biome: terrarium.biomeVersion,
    manifest: terrarium.manifestVersion,
    formation: terrarium.formationVersion
  };
}

function progressOf(terrarium, formation) {
  return normalizeProgress(
    { formationStep: terrarium.formationStep, elements: terrarium.elementState },
    formation
  );
}

function publicTerrarium(terrarium) {
  return {
    id: terrarium.id,
    biomeId: terrarium.biomeId,
    versions: versionsOf(terrarium),
    status: terrarium.status,
    formationStep: terrarium.formationStep,
    startedAt: terrarium.startedAt,
    completedAt: terrarium.completedAt ?? null
  };
}

export function toPublicTerrarium(terrarium) {
  return terrarium ? publicTerrarium(terrarium) : null;
}

function currentView(terrarium) {
  if (!terrarium) return null;

  const definitions = resolveDefinitions({
    biomeId: terrarium.biomeId,
    versions: versionsOf(terrarium)
  });

  if (!definitions) {
    throw new Error("Terrarium definition version is unavailable.");
  }

  const progress = progressOf(terrarium, definitions.formation);

  return {
    terrarium: publicTerrarium(terrarium),
    formation: definitions.formation,
    manifest: definitions.manifest,
    elements: definitions.formation.elements.map((element) => ({
      id: element.id,
      type: element.type,
      required: element.required,
      stage: progress.elements[element.id],
      maxStage: element.maxStage
    }))
  };
}

/** Active Terrarium with its resolved definitions and element stages. */
export async function getCurrent(userId, options = {}) {
  const { repository = prismaRepository } = options;
  return currentView(await repository.findActive(userId));
}

/** Client-facing shape of the active Terrarium, creating it if needed. */
export async function openCurrent(userId, options = {}) {
  const { repository = prismaRepository, ...rest } = options;

  return currentView(await ensureActive(userId, { repository, ...rest }));
}

/** Admin-only: delete every Terrarium of a biome. The route checks the role. */
export async function deleteBiomeData(
  biomeId,
  { force = false, repository = prismaRepository } = {}
) {
  if (typeof biomeId !== "string" || biomeId.trim() === "") {
    return { status: 400, error: "biomeId is required." };
  }

  const id = biomeId.trim();

  return repository.transaction(async (tx) => {
    const active = await repository.countActiveByBiome(id, tx);

    if (active > 0 && !force) {
      return {
        status: 409,
        error: "Biome has active Terrariums. Retry with force=true.",
        active
      };
    }

    const deleted = await repository.deleteByBiome(id, tx);

    if (deleted.count === 0) {
      return { status: 404, error: "No Terrarium data for this biome." };
    }

    return { deleted: deleted.count, forced: active > 0 };
  });
}

/** Completed Terrariums, newest first, with cursor pagination. */
export async function getArchive(userId, query = {}, options = {}) {
  const { repository = prismaRepository } = options;
  const limit = Math.min(
    50,
    Math.max(1, Math.trunc(Number(query.limit)) || 20)
  );
  const cursor = typeof query.cursor === "string" && query.cursor !== ""
    ? query.cursor
    : undefined;
  const rows = await repository.findArchive(userId, {
    take: limit + 1,
    cursorId: cursor
  });
  const items = rows.slice(0, limit).map(publicTerrarium);

  return {
    items,
    nextCursor: rows.length > limit ? items[items.length - 1].id : null
  };
}

async function createNext(userId, options) {
  const {
    repository,
    tx,
    gachaConfig,
    random = secureRandom,
    now = Date.now
  } = options;

  if (!gachaConfig) {
    throw new TypeError("gachaConfig is required to create a Terrarium.");
  }

  const pity = await repository.findPity(userId, tx);
  const assignments = await repository.findAssignments(userId, tx);
  const discovered = [...new Set(assignments.map((entry) => entry.biomeId))];
  const pullsSinceNew = pity?.pullsSinceNew ?? 0;
  const result = selectBiome({
    biomes: BIOME_IDS,
    discovered,
    pullsSinceNew,
    config: gachaConfig,
    random
  });
  const definitions = resolveDefinitions({ biomeId: result.biomeId });

  if (!definitions) {
    throw new Error(`No definitions available for biome ${result.biomeId}.`);
  }

  const terrarium = await repository.createTerrarium(
    {
      userId,
      biomeId: result.biomeId,
      biomeVersion: definitions.versions.biome,
      manifestVersion: definitions.versions.manifest,
      formationVersion: definitions.versions.formation,
      status: "active",
      formationStep: 0,
      elementState: initialElementState(definitions.formation),
      startedAt: new Date(now())
    },
    tx
  );

  await repository.createAssignment(
    { userId, terrariumId: terrarium.id, biomeId: result.biomeId, source: "gacha" },
    tx
  );
  await repository.createGachaRoll(
    {
      userId,
      terrariumId: terrarium.id,
      resultBiomeId: result.biomeId,
      roll: result.roll,
      weights: {
        probabilityNew: result.probabilityNew,
        entries: result.probabilities
      },
      pityBefore: pullsSinceNew,
      pityAfter: result.pityAfter,
      hardPity: result.hardPity
    },
    tx
  );
  await repository.savePity(
    userId,
    {
      pullsSinceNew: result.pityAfter,
      totalPulls: (pity?.totalPulls ?? 0) + 1,
      lastNewBiomeAt: result.isNew
        ? new Date(now())
        : pity?.lastNewBiomeAt ?? null
    },
    tx
  );

  return terrarium;
}

/**
 * The active Terrarium, created through gacha when the user has none.
 * The partial unique index makes concurrent creation safe.
 */
export async function ensureActive(userId, options = {}) {
  const { repository = prismaRepository, ...rest } = options;

  for (let attempt = 0; ; attempt += 1) {
    try {
      return await repository.transaction(
        async (tx) => {
          const existing = await repository.findActive(userId, tx);

          if (existing) return existing;

          return createNext(userId, { repository, tx, ...rest });
        },
        { maxWait: 10_000, timeout: 15_000 }
      );
    } catch (error) {
      if (error?.code === "P2002") {
        const active = await repository.findActive(userId);

        if (active) return active;
      }

      if (isRetryableTransactionError(error) && attempt < 2) {
        await waitBeforeTransactionRetry(attempt);
        continue;
      }

      throw error;
    }
  }
}

/** Advance exactly one formation event inside an existing transaction. */
export async function advanceInTransaction(userId, options = {}) {
  const { repository = prismaRepository, tx, now = Date.now } = options;
  const terrarium = await repository.findActive(userId, tx);

  if (!terrarium) {
    return { status: 404, error: "No active Terrarium." };
  }

  const definitions = resolveDefinitions({
    biomeId: terrarium.biomeId,
    versions: versionsOf(terrarium)
  });

  if (!definitions) {
    return { status: 500, error: "Terrarium definition version is unavailable." };
  }

  const result = applyFormationEvent(
    progressOf(terrarium, definitions.formation),
    definitions.formation
  );

  if (!result.event) {
    return { terrarium, completed: true, changed: false };
  }

  const updated = await repository.updateActive(
    terrarium.id,
    userId,
    {
      formationStep: result.progress.formationStep,
      elementState: result.progress.elements
    },
    tx
  );

  if (updated.count === 0) {
    return { status: 409, error: "Terrarium changed concurrently." };
  }

  return {
    terrarium: {
      ...terrarium,
      formationStep: result.progress.formationStep,
      elementState: result.progress.elements
    },
    completed: result.completed,
    changed: true,
    updatedAt: now()
  };
}

/** Advance exactly one formation event. */
export async function advance(userId, options = {}) {
  const { repository = prismaRepository } = options;

  return repository.transaction((tx) =>
    advanceInTransaction(userId, { ...options, repository, tx })
  );
}

/** Archive a formed Terrarium and create the next one inside a transaction. */
export async function replaceInTransaction(userId, options = {}) {
  const {
    repository = prismaRepository,
    tx,
    terrarium: activeTerrarium,
    now = Date.now
  } = options;
  const terrarium =
    activeTerrarium ?? (await repository.findActive(userId, tx));

  if (!terrarium) {
    return { status: 404, error: "No active Terrarium." };
  }

  const definitions = resolveDefinitions({
    biomeId: terrarium.biomeId,
    versions: versionsOf(terrarium)
  });

  if (!definitions) {
    return { status: 500, error: "Terrarium definition version is unavailable." };
  }

  if (!isFullyFormed(progressOf(terrarium, definitions.formation), definitions.formation)) {
    return { status: 409, error: "Terrarium is not fully formed." };
  }

  const archived = await repository.updateActive(
    terrarium.id,
    userId,
    { status: "completed", completedAt: new Date(now()) },
    tx
  );

  if (archived.count === 0) {
    return { status: 409, error: "Terrarium changed concurrently." };
  }

  const next = await createNext(userId, options);

  return {
    archived: { ...terrarium, status: "completed" },
    terrarium: next
  };
}

/** Archive a fully formed Terrarium and create the next one. */
export async function complete(userId, options = {}) {
  const { repository = prismaRepository } = options;

  return repository.transaction((tx) =>
    replaceInTransaction(userId, { ...options, repository, tx })
  );
}
