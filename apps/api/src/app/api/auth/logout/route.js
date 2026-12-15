import { jsonError } from "../../../../lib/http.js";
import { bearerToken } from "../../../../modules/auth/session.js";
import { logout } from "../../../../modules/auth/service.js";

export const runtime = "nodejs";

export async function POST(request) {
  const result = await logout(bearerToken(request));

  if (!result.ok) {
    return jsonError(result.error, result.status);
  }

  return new Response(null, { status: 204 });
}
