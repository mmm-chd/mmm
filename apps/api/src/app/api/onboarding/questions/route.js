import { getQuestions } from "../../../../modules/onboarding/service.js";

export const runtime = "nodejs";

export async function GET() {
  return Response.json(getQuestions());
}
