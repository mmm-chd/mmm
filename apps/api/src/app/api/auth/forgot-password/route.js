import { after } from "next/server";
import { jsonError, readJson } from "../../../../lib/http.js";
import { enforceRateLimit } from "../../../../lib/rate-limit/index.js";
import { forgotPassword } from "../../../../modules/auth/password-reset.js";
import { normalizeEmail } from "../../../../modules/auth/validation.js";

export const runtime = "nodejs";

export async function POST(request) {
  const body = await readJson(request);
  const [ipLimited, emailLimited] = await Promise.all([
    enforceRateLimit(request, "auth.forgot-password.ip"),
    enforceRateLimit(request, "auth.forgot-password.email", {
      email: normalizeEmail(body?.email) || "unknown"
    })
  ]);

  if (ipLimited) return ipLimited;
  if (emailLimited) return emailLimited;

  // shortcut: reset email is best-effort after the response; use a background job if delivery must be durable.
  const result = await forgotPassword(body, { defer: after });

  if (!result.ok) {
    return jsonError(result.error, result.status);
  }

  return Response.json(result.body, { status: result.status });
}
