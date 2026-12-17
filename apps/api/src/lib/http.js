export function jsonError(message, status = 400, details) {
  return Response.json(
    details ? { error: message, ...details } : { error: message },
    { status }
  );
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
