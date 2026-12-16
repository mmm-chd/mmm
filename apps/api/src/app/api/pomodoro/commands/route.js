import { jsonError, readJson } from "../../../../lib/http.js";
import { enforceRateLimit } from "../../../../lib/rate-limit/index.js";
import { authenticate } from "../../../../modules/auth/session.js";
import { sendCommand } from "../../../../modules/pomodoro/service.js";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const limited = await enforceRateLimit(request, "pomodoro.command", {
      userId: session.user.id
    });

    if (limited) return limited;

    const result = await sendCommand(
      session.user.id,
      await readJson(request)
    );

    if (result.error) {
      return jsonError(result.error.message, result.error.status);
    }

    if (result.conflict) {
      return jsonError(result.conflict, 409, { snapshot: result.snapshot });
    }

    return Response.json(result.snapshot);
  } catch (error) {
    console.error("Unable to process terrarium command.", error);
    return jsonError("Unable to process command.", 500);
  }
}
