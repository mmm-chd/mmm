import { jsonError, readJson } from "../../../../lib/http.js";
import { enforceRateLimit } from "../../../../lib/rate-limit/index.js";
import { register } from "../../../../modules/auth/service.js";

export const runtime = "nodejs";

export async function POST(request) {
  const limited = await enforceRateLimit(request, "auth.register.ip");

  if (limited) return limited;

  const result = await register(await readJson(request));

  if (!result.ok) {
    return jsonError(result.error, result.status);
  }

  return Response.json(result.body, { status: result.status });
}
