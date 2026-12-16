import { jsonError, readJson } from "../../../../lib/http.js";
import { register } from "../../../../modules/auth/service.js";

export const runtime = "nodejs";

export async function POST(request) {
  const result = await register(await readJson(request));

  if (!result.ok) {
    return jsonError(result.error, result.status);
  }

  return Response.json(result.body, { status: result.status });
}
