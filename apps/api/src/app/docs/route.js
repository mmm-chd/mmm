import { ApiReference } from "@scalar/nextjs-api-reference";
import openapi from "./openapi.json";

const reference = ApiReference({
  content: openapi,
  pageTitle: "Terrarium API"
});

export function GET() {
  if (process.env.ENABLE_API_DOCS !== "1") {
    return new Response("Not Found", { status: 404 });
  }

  return reference();
}
