import { bearerToken, findSession } from "../../../../lib/auth.js";
import { applyCommand, parseCommand } from "../../../../lib/commands.js";
import { jsonError, readJson } from "../../../../lib/http.js";
import { getPrisma } from "../../../../lib/prisma.js";
import {
  createSnapshot,
  deriveTerrarium,
  ensureTerrarium,
  loadSnapshot,
  toStoredRuntime
} from "../../../../lib/terrarium.js";

export const runtime = "nodejs";

export async function POST(request) {
  let userId;

  try {
    const session = await findSession(bearerToken(request));

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    userId = session.user.id;

    const { command, error } = parseCommand(await readJson(request));

    if (error) {
      return jsonError(error.message, error.status);
    }

    const now = Date.now();

    const result = await getPrisma().$transaction(async (tx) => {
      const existing = await tx.terrariumAction.findUnique({
        where: {
          userId_actionId: { userId, actionId: command.actionId }
        }
      });
      const { config, runtime } = await ensureTerrarium(userId, tx);
      const { derived, snapshot } = deriveTerrarium({
        config,
        runtime,
        now
      });

      if (existing) {
        return { duplicate: true, snapshot };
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

      const updated = await tx.terrariumRuntime.updateMany({
        where: { userId, revision: command.expectedRevision },
        data: {
          ...toStoredRuntime(applied.runtime),
          revision: { increment: 1 }
        }
      });

      if (updated.count === 0) {
        const latest = await ensureTerrarium(userId, tx);

        return {
          conflict: "Revision conflict.",
          snapshot: createSnapshot({ ...latest, now })
        };
      }

      await tx.terrariumAction.create({
        data: {
          userId,
          actionId: command.actionId,
          type: command.type,
          payload: command.payload
        }
      });

      const savedRuntime = await tx.terrariumRuntime.findUnique({
        where: { userId }
      });

      return {
        snapshot: createSnapshot({ config, runtime: savedRuntime, now })
      };
    });

    if (result.duplicate) {
      return Response.json(result.snapshot);
    }

    if (result.conflict) {
      return jsonError(result.conflict, 409, { snapshot: result.snapshot });
    }

    return Response.json(result.snapshot);
  } catch (error) {
    if (
      error?.code === "P2002" &&
      String(error.meta?.target).includes("actionId")
    ) {
      return Response.json(await loadSnapshot(userId));
    }

    console.error("Unable to process terrarium command.", error);
    return jsonError("Unable to process command.", 500);
  }
}
