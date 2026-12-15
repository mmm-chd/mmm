import { bearerToken, findSession } from "../../../../lib/auth.js";
import {
  normalizeExpectedRevision,
  normalizeTimezone,
  parseConfigPayload
} from "../../../../lib/config.js";
import { jsonError, readJson } from "../../../../lib/http.js";
import { getPrisma } from "../../../../lib/prisma.js";
import { createSnapshot } from "../../../../lib/terrarium.js";

export const runtime = "nodejs";

export async function PUT(request) {
  try {
    const session = await findSession(bearerToken(request));

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const body = await readJson(request);
    const expectedRevision = normalizeExpectedRevision(body?.expectedRevision);

    if (expectedRevision === undefined || expectedRevision === null) {
      return jsonError("Invalid configuration.", 400);
    }

    if (body?.timezone !== undefined && typeof body.timezone !== "string") {
      return jsonError("Invalid configuration.", 400);
    }

    const parsed = parseConfigPayload(body);

    if (parsed.error) {
      return jsonError(parsed.error.message, parsed.error.status);
    }

    const now = Date.now();

    const result = await getPrisma().$transaction(async (tx) => {
      const currentConfig = await tx.terrariumConfig.upsert({
        where: { userId: session.user.id },
        update: {},
        create: { userId: session.user.id }
      });
      const currentRuntime = await tx.terrariumRuntime.upsert({
        where: { userId: session.user.id },
        update: {},
        create: { userId: session.user.id }
      });
      const timezone = normalizeTimezone(body?.timezone, currentConfig.timezone);

      if (timezone === null) {
        return { status: 422 };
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

      const updated = await tx.terrariumConfig.updateMany({
        where: { userId: session.user.id, revision: expectedRevision },
        data: {
          ...parsed.config,
          timezone,
          revision: { increment: 1 }
        }
      });

      if (updated.count === 0) {
        const latestConfig = await tx.terrariumConfig.findUnique({
          where: { userId: session.user.id }
        });
        const latestRuntime = await tx.terrariumRuntime.findUnique({
          where: { userId: session.user.id }
        });

        return {
          conflict: "Revision conflict.",
          snapshot: createSnapshot({
            config: latestConfig,
            runtime: latestRuntime,
            now
          })
        };
      }

      const saved = await tx.terrariumConfig.findUnique({
        where: { userId: session.user.id }
      });
      const latestRuntime = await tx.terrariumRuntime.findUnique({
        where: { userId: session.user.id }
      });

      return {
        snapshot: createSnapshot({ config: saved, runtime: latestRuntime, now })
      };
    });

    if (result.status) {
      return jsonError("Invalid configuration.", result.status);
    }

    if (result.conflict) {
      return jsonError(result.conflict, 409, { snapshot: result.snapshot });
    }

    return Response.json(result.snapshot);
  } catch (error) {
    console.error("Unable to save terrarium configuration.", error);
    return jsonError("Unable to save configuration.", 500);
  }
}
