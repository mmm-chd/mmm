import { jsonError } from "../../../lib/http.js";
import { listActivities } from "../../../domain/activity/catalog.js";

export const runtime = "nodejs";

export async function GET(request) {
  const kind = new URL(request.url).searchParams.get("kind");
  const items = listActivities(kind ?? undefined);

  if (!items) {
    return jsonError("Unknown activity kind.", 422);
  }

  return Response.json({ items });
}
