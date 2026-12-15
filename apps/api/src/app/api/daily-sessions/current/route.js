import { jsonError } from "../../../../lib/http.js";
import { authenticate } from "../../../../modules/auth/session.js";
import { currentSessionView } from "../../../../modules/daily-sessions/service.js";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    return Response.json(await currentSessionView(session.user.id));
  } catch (error) {
    console.error("Unable to load daily session.", error);
    return jsonError("Unable to load daily session.", 500);
  }
}
