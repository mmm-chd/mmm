import { jsonError, readJson } from "../../../../lib/http.js";
import { authenticate } from "../../../../modules/auth/session.js";
import {
  getPreferences,
  savePreferences
} from "../../../../modules/onboarding/service.js";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    return Response.json(await getPreferences(session.user.id));
  } catch (error) {
    console.error("Unable to load onboarding preferences.", error);
    return jsonError("Unable to load onboarding preferences.", 500);
  }
}

export async function PUT(request) {
  try {
    const session = await authenticate(request);

    if (!session) {
      return jsonError("Authentication required.", 401);
    }

    const result = await savePreferences(
      session.user.id,
      await readJson(request)
    );

    if (result.error) {
      return jsonError(result.error.message, result.error.status, {
        details: result.error.details
      });
    }

    return Response.json(result.preferences);
  } catch (error) {
    console.error("Unable to save onboarding preferences.", error);
    return jsonError("Unable to save onboarding preferences.", 500);
  }
}
