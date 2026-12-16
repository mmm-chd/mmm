import { jsonError } from "../../../lib/http.js";
import { enforceRateLimit } from "../../../lib/rate-limit/index.js";
import { authenticate } from "../../../modules/auth/session.js";
import { openCurrent } from "../../../modules/terrariums/service.js";
import { GACHA_CONFIG } from "../../../modules/biomes/config.js";

export const runtime = "nodejs";

// Idempotent bootstrap: creates the first Terrarium through gacha if needed.
export async function POST(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const limited = await enforceRateLimit(request, "terrariums.gacha", {
      userId: session.user.id
    });

    if (limited) return limited;

    return Response.json(
      await openCurrent(session.user.id, { gachaConfig: GACHA_CONFIG })
    );
  } catch (error) {
    console.error("Unable to open terrarium.", error);
    return jsonError("Unable to open terrarium.", 500);
  }
}
