export function jsonError(message, status = 400, details) {
  return Response.json(
    details ? { error: message, ...details } : { error: message },
    { status }
  );
}

// Marks a legacy endpoint that has a successor, per RFC 9745.
export function deprecated(response, successor) {
  response.headers.set("Deprecation", "true");
  response.headers.set("Link", `<${successor}>; rel="successor-version"`);

  return response;
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
