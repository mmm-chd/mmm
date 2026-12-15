import { jsonError } from "../../../../lib/http.js";
import { authenticate } from "../../../../modules/auth/session.js";
import { getCurrent } from "../../../../modules/terrariums/service.js";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const current = await getCurrent(session.user.id);

    if (!current) {
      return jsonError("No active Terrarium.", 404);
    }

    return Response.json(current);
  } catch (error) {
    console.error("Unable to load terrarium.", error);
    return jsonError("Unable to load terrarium.", 500);
  }
}
