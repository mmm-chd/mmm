import { jsonError, readJson } from "../../../../lib/http.js";
import { enforceRateLimit } from "../../../../lib/rate-limit/index.js";
import { authenticate } from "../../../../modules/auth/session.js";
import { updateConfig } from "../../../../modules/pomodoro/service.js";

export const runtime = "nodejs";

export async function PUT(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const limited = await enforceRateLimit(request, "pomodoro.config", {
      userId: session.user.id
    });

    if (limited) return limited;

    const result = await updateConfig(session.user.id, await readJson(request));

    if (result.error) {
      return jsonError(result.error.message, result.error.status);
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
