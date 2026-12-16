import { jsonError, readJson } from "../../../../lib/http.js";
import { enforceRateLimit } from "../../../../lib/rate-limit/index.js";
import { login } from "../../../../modules/auth/service.js";
import { normalizeEmail } from "../../../../modules/auth/validation.js";

export const runtime = "nodejs";

export async function POST(request) {
  const ipLimited = await enforceRateLimit(request, "auth.login.ip");

  if (ipLimited) return ipLimited;

  const body = await readJson(request);
  const emailLimited = await enforceRateLimit(request, "auth.login.email", {
    email: normalizeEmail(body?.email) || "unknown"
  });

  if (emailLimited) return emailLimited;

  const result = await login(body);

  if (!result.ok) {
    return jsonError(result.error, result.status);
  }

  return Response.json(result.body);
}
