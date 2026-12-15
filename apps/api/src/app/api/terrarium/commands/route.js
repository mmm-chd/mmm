import { deprecated } from "../../../../lib/http.js";
import { POST as command } from "../../pomodoro/commands/route.js";

export const runtime = "nodejs";

// Legacy alias; the canonical endpoint is /api/pomodoro/commands.
export async function POST(request) {
  return deprecated(await command(request), "/api/pomodoro/commands");
}
