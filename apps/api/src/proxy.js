import { NextResponse } from "next/server";
import { corsHeaders, isAllowedOrigin } from "./lib/cors.js";
import { checkRateLimit } from "./lib/rate-limit/index.js";

export async function proxy(request) {
  const origin = request.headers.get("origin");

  // General read policy: permissive and fail-open when the store is down.
  if (request.method === "GET") {
    const decision = await checkRateLimit("general.read", { request });

    if (!decision.allowed) {
      return NextResponse.json(
        { error: "Too many requests." },
        {
          status: 429,
          headers: { "Retry-After": String(decision.retryAfter) }
        }
      );
    }
  }

  if (!isAllowedOrigin(origin)) {
    if (request.method === "OPTIONS") {
      return new NextResponse(null, { status: 403 });
    }

    return NextResponse.next();
  }

  const headers = corsHeaders(origin);

  if (request.method === "OPTIONS") {
    return new NextResponse(null, { status: 204, headers });
  }

  const response = NextResponse.next();

  for (const [key, value] of Object.entries(headers)) {
    response.headers.set(key, value);
  }

  return response;
}

export const config = {
  matcher: "/api/:path*"
};
