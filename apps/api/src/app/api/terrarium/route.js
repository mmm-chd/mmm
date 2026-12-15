import { deprecated } from "../../../lib/http.js";
import { GET as snapshot } from "../pomodoro/snapshot/route.js";

export const runtime = "nodejs";

// Legacy alias; the canonical endpoint is /api/pomodoro/snapshot.
export async function GET(request) {
  return deprecated(await snapshot(request), "/api/pomodoro/snapshot");
}
