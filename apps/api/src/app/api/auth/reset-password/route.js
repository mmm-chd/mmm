import { jsonError, readJson } from "../../../../lib/http.js";
import { enforceRateLimit } from "../../../../lib/rate-limit/index.js";
import { resetPassword } from "../../../../modules/auth/password-reset.js";

export const runtime = "nodejs";

export async function POST(request) {
  const limited = await enforceRateLimit(request, "auth.reset-password.ip");

  if (limited) return limited;

  const result = await resetPassword(await readJson(request));

  if (!result.ok) {
    return jsonError(result.error, result.status);
  }

  return new Response(null, { status: 204 });
}
