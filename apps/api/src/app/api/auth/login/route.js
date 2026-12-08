import { createSession, verifyPassword } from "../../../../lib/auth.js";
import { jsonError, readJson } from "../../../../lib/http.js";
import { getPrisma } from "../../../../lib/prisma.js";
import { validateCredentials } from "../../../../lib/validation.js";

export const runtime = "nodejs";

export async function POST(request) {
  const credentials = validateCredentials(await readJson(request));

  if (credentials.error) {
    return jsonError("Invalid email or password.", 401);
  }

  try {
    const user = await getPrisma().user.findUnique({
      where: { email: credentials.email },
      select: { id: true, email: true, passwordHash: true }
    });

    if (!user || !(await verifyPassword(credentials.password, user.passwordHash))) {
      return jsonError("Invalid email or password.", 401);
    }

    const session = await createSession(user.id);

    return Response.json({
      token: session.token,
      expiresAt: session.expiresAt,
      user: { id: user.id, email: user.email }
    });
  } catch (error) {
    console.error("Unable to log in.", error);
    return jsonError("Unable to log in.", 500);
  }
}
