import { bearerToken, findSession } from "../../../../modules/auth/session.js";
import { jsonError } from "../../../../lib/http.js";
import { createRealtimeToken } from "../../../../lib/realtime.js";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const session = await findSession(bearerToken(request));

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const result = await createRealtimeToken(session.user.id);

    return Response.json(result, {
      headers: { "Cache-Control": "no-store" }
    });
  } catch (error) {
    console.error("Unable to create realtime token.", error);
    return jsonError("Unable to create realtime token.", 500);
  }
}
