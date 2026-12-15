import { jsonError } from "../../../../lib/http.js";
import { authenticate } from "../../../../modules/auth/session.js";
import { getSnapshot } from "../../../../modules/pomodoro/service.js";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    return Response.json(await getSnapshot(session.user.id));
  } catch (error) {
    console.error("Unable to load terrarium.", error);
    return jsonError("Unable to load terrarium.", 500);
  }
}
