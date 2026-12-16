import { listBiomes } from "../../../modules/biomes/service.js";

export const runtime = "nodejs";

export async function GET() {
  return Response.json({ items: listBiomes() });
}
