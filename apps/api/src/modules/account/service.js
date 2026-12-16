import { authenticate } from "../auth/session.js";

export async function getSessionInfo(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return {
        ok: false,
        status: 401,
        error: "Authentication required."
      };
    }

    return {
      ok: true,
      body: { user: session.user, expiresAt: session.expiresAt }
    };
  } catch (error) {
    console.error("Unable to restore session.", error);
    return { ok: false, status: 500, error: "Unable to restore session." };
  }
}
