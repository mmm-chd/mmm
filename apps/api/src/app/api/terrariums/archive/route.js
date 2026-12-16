import { jsonError } from "../../../../lib/http.js";
import { authenticate } from "../../../../modules/auth/session.js";
import { getArchive } from "../../../../modules/terrariums/service.js";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const { searchParams } = new URL(request.url);

    return Response.json(
      await getArchive(session.user.id, {
        limit: searchParams.get("limit"),
        cursor: searchParams.get("cursor")
      })
    );
  } catch (error) {
    console.error("Unable to load terrarium archive.", error);
    return jsonError("Unable to load terrarium archive.", 500);
  }
}
