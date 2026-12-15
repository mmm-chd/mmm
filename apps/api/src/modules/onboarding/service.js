import {
  QUESTIONNAIRE_VERSION,
  activeQuestions,
  validateAnswers
} from "../../domain/onboarding/catalog.js";
import * as prismaRepository from "./repository.js";

export function getQuestions() {
  return { version: QUESTIONNAIRE_VERSION, items: activeQuestions() };
}

function toView(preference) {
  if (!preference) {
    return { completed: false, version: QUESTIONNAIRE_VERSION, answers: null };
  }

  return {
    completed: true,
    version: preference.catalogVersion,
    answers: preference.answers
  };
}

export async function getPreferences(
  userId,
  { repository = prismaRepository } = {}
) {
  return toView(await repository.findPreference(userId));
}

export async function savePreferences(
  userId,
  body,
  { repository = prismaRepository, now = Date.now } = {}
) {
  if (!body?.answers || typeof body.answers !== "object") {
    return {
      error: {
        status: 400,
        message: "answers is required.",
        details: [{ field: "answers", message: "Must be an object." }]
      }
    };
  }

  const { answers, errors } = validateAnswers(body.answers);

  if (errors) {
    return {
      error: {
        status: 422,
        message: "Invalid onboarding answers.",
        details: errors
      }
    };
  }

  const saved = await repository.savePreference(userId, {
    answers,
    catalogVersion: QUESTIONNAIRE_VERSION,
    completedAt: new Date(now())
  });

  return { preferences: toView(saved) };
}
