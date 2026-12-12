import { bearerToken, findSession } from "../../../../lib/auth.js";
import { normalizeConfig } from "../../../../lib/config.js";
import { jsonError, readJson } from "../../../../lib/http.js";
import { getPrisma } from "../../../../lib/prisma.js";

export const runtime = "nodejs";

export async function PUT(request) {
  try {
    const session = await findSession(bearerToken(request));

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const config = normalizeConfig(await readJson(request));

    if (!config) {
      return jsonError("Invalid configuration.", 400);
    }

    const result = await getPrisma().$transaction(async (tx) => {
      const runtime = await tx.terrariumRuntime.upsert({
        where: { userId: session.user.id },
        update: {},
        create: { userId: session.user.id }
      });

      if (runtime.state === "working") {
        return { conflict: true };
      }

      const saved = await tx.terrariumConfig.upsert({
        where: { userId: session.user.id },
        update: { ...config, revision: { increment: 1 } },
        create: { userId: session.user.id, ...config }
      });

      return { config: saved };
    });

    if (result.conflict) {
      return jsonError(
        "Configuration cannot change while a session is running.",
        409
      );
    }

    return Response.json({ config: result.config });
  } catch (error) {
    console.error("Unable to save terrarium configuration.", error);
    return jsonError("Unable to save configuration.", 500);
  }
}
