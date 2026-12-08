import {
  assertSessionConfig,
  createSession,
  hashPassword
} from "../../../../lib/auth.js";
import { jsonError, readJson } from "../../../../lib/http.js";
import { getPrisma } from "../../../../lib/prisma.js";
import { validateCredentials } from "../../../../lib/validation.js";

export const runtime = "nodejs";

export async function POST(request) {
  const credentials = validateCredentials(await readJson(request));

  if (credentials.error) {
    return jsonError(credentials.error);
  }

  try {
    assertSessionConfig();

    const user = await getPrisma().user.create({
      data: {
        email: credentials.email,
        passwordHash: await hashPassword(credentials.password),
        config: { create: {} },
        runtime: { create: {} }
      },
      select: { id: true, email: true }
    });
    const session = await createSession(user.id);

    return Response.json(
      {
        token: session.token,
        expiresAt: session.expiresAt,
        user
      },
      { status: 201 }
    );
  } catch (error) {
    if (error?.code === "P2002") {
      return jsonError("An account with that email already exists.", 409);
    }

    console.error("Unable to register user.", error);
    return jsonError("Unable to create account.", 500);
  }
}
