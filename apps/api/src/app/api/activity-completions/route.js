import { jsonError, readJson } from "../../../lib/http.js";
import { authenticate } from "../../../modules/auth/session.js";
import { completeActivity } from "../../../modules/activities/service.js";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const body = await readJson(request);
    const result = await completeActivity(session.user.id, {
      activityId: body?.activityId,
      actionId: request.headers.get("idempotency-key")
    });

    if (result.status) {
      return jsonError(result.error, result.status);
    }

    return Response.json(result);
  } catch (error) {
    console.error("Unable to complete activity.", error);
    return jsonError("Unable to complete activity.", 500);
  }
}
