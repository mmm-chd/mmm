import { jsonError } from "../../../../../lib/http.js";
import { enforceRateLimit } from "../../../../../lib/rate-limit/index.js";
import { authenticate, isAdmin } from "../../../../../modules/auth/session.js";
import { deleteBiomeData } from "../../../../../modules/terrariums/service.js";

export const runtime = "nodejs";

// Destructive admin cleanup. Removing the biome definition itself is a code
// change and deploy, not an API operation.
export async function DELETE(request, { params }) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    if (!isAdmin(session)) {
      return jsonError("Admin access required.", 403);
    }

    const limited = await enforceRateLimit(request, "admin.delete", {
      userId: session.user.id
    });

    if (limited) return limited;

    const { biomeId } = await params;
    const force = new URL(request.url).searchParams.get("force") === "true";
    const result = await deleteBiomeData(biomeId, { force });

    if (result.status) {
      return jsonError(result.error, result.status);
    }

    return Response.json(result);
  } catch (error) {
    console.error("Unable to delete biome data.", error);
    return jsonError("Unable to delete biome data.", 500);
  }
}
