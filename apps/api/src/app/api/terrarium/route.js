import { bearerToken, findSession } from "../../../lib/auth.js";
import { jsonError } from "../../../lib/http.js";
import { createSnapshot, ensureTerrarium } from "../../../lib/terrarium.js";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const session = await findSession(bearerToken(request));

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const terrarium = await ensureTerrarium(session.user.id);

    return Response.json(createSnapshot(terrarium));
  } catch (error) {
    console.error("Unable to load terrarium.", error);
    return jsonError("Unable to load terrarium.", 500);
  }
}
