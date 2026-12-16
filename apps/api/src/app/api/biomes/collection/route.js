import { jsonError } from "../../../../lib/http.js";
import { authenticate } from "../../../../modules/auth/session.js";
import { getCollection } from "../../../../modules/biomes/service.js";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    return Response.json(await getCollection(session.user.id));
  } catch (error) {
    console.error("Unable to load biome collection.", error);
    return jsonError("Unable to load biome collection.", 500);
  }
}
