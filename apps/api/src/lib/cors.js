const DEV_WEB_ORIGINS = new Set([
  "http://localhost:3000",
  "http://127.0.0.1:3000"
]);

export function isAllowedOrigin(
  origin,
  {
    nodeEnv = process.env.NODE_ENV,
    webOrigin = process.env.WEB_ORIGIN,
    extensionOrigin = process.env.EXTENSION_ORIGIN
  } = {}
) {
  if (!origin) return false;

  if (origin.startsWith("chrome-extension://")) {
    return extensionOrigin ? origin === extensionOrigin : nodeEnv !== "production";
  }

  if (nodeEnv !== "production" && DEV_WEB_ORIGINS.has(origin)) return true;

  if (webOrigin) return origin === webOrigin;

  return false;
}

export function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
    "Access-Control-Allow-Headers":
      "Authorization, Content-Type, Idempotency-Key",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin"
  };
}
