import { jsonError, readJson } from "../../../../lib/http.js";
import { login } from "../../../../modules/auth/service.js";

export const runtime = "nodejs";

export async function POST(request) {
  const result = await login(await readJson(request));

  if (!result.ok) {
    return jsonError(result.error, result.status);
  }

  return Response.json(result.body);
}
