import { jsonError } from "../../../../lib/http.js";
import { getSessionInfo } from "../../../../modules/account/service.js";

export const runtime = "nodejs";

export async function GET(request) {
  const result = await getSessionInfo(request);

  if (!result.ok) {
    return jsonError(result.error, result.status);
  }

  return Response.json(result.body);
}
