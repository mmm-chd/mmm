import { NextResponse } from "next/server";
import { corsHeaders, isAllowedOrigin } from "./lib/cors.js";

export function proxy(request) {
  const origin = request.headers.get("origin");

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
