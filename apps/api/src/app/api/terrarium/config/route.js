import { deprecated } from "../../../../lib/http.js";
import { PUT as updateConfig } from "../../pomodoro/config/route.js";

export const runtime = "nodejs";

// Legacy alias; the canonical endpoint is /api/pomodoro/config.
export async function PUT(request) {
  return deprecated(await updateConfig(request), "/api/pomodoro/config");
}
