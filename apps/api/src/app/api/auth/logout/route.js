import { bearerToken, destroySession } from "../../../../lib/auth.js";
import { jsonError } from "../../../../lib/http.js";

export const runtime = "nodejs";

export async function POST(request) {
  const token = bearerToken(request);

  if (!token) {
    return jsonError("Authentication required.", 401);
  }

  try {
    await destroySession(token);
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("Unable to log out.", error);
    return jsonError("Unable to log out.", 500);
  }
}
