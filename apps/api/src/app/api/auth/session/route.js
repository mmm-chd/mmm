import { bearerToken, findSession } from "../../../../lib/auth.js";
import { jsonError } from "../../../../lib/http.js";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const session = await findSession(bearerToken(request));

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    return Response.json({
      user: session.user,
      expiresAt: session.expiresAt
    });
  } catch (error) {
    console.error("Unable to restore session.", error);
    return jsonError("Unable to restore session.", 500);
  }
}
