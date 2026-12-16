import { jsonError, readJson } from "../../../lib/http.js";
import { enforceRateLimit } from "../../../lib/rate-limit/index.js";
import { authenticate } from "../../../modules/auth/session.js";
import { completeActivity } from "../../../modules/activities/service.js";
import { GACHA_CONFIG } from "../../../modules/biomes/config.js";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const limited = await enforceRateLimit(request, "activities.completion", {
      userId: session.user.id
    });

    if (limited) return limited;

    const body = await readJson(request);
    const result = await completeActivity(
      session.user.id,
      {
        activityId: body?.activityId,
        actionId: request.headers.get("idempotency-key")
      },
      { gachaConfig: GACHA_CONFIG }
    );

    if (result.status) {
      return jsonError(result.error, result.status);
    }

    return Response.json(result);
  } catch (error) {
    if (error?.status) {
      return jsonError(error.message, error.status);
    }

    console.error("Unable to complete activity.", error);
    return jsonError("Unable to complete activity.", 500);
  }
}
