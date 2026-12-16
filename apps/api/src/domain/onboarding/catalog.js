// Backend-owned onboarding questionnaire. Static configuration; changes ship
// with a deploy and bump QUESTIONNAIRE_VERSION. Ids and option values are stable.

export const QUESTIONNAIRE_VERSION = 1;

export const QUESTIONS = Object.freeze([
  {
    id: "availableTime",
    title: "How much time do you usually have to unwind?",
    description: "Choose the amount of time that feels comfortable.",
    type: "single_select",
    required: true,
    order: 0,
    active: true,
    options: [
      { value: 5, label: "5 minutes" },
      { value: 10, label: "10 minutes" },
      { value: 15, label: "15 minutes" },
      { value: 20, label: "20 minutes or more" }
    ]
  },
  {
    id: "preferredCategories",
    title: "What would you enjoy doing?",
    description: "You can choose more than one.",
    type: "multi_select",
    required: true,
    order: 1,
    active: true,
    options: [
      { value: "mindfulness", label: "Breathing exercises" },
      { value: "relaxation", label: "Listening to sounds" },
      { value: "movement", label: "Light movement" },
      { value: "reflection", label: "Writing and reflection" },
      { value: "self-care", label: "Taking care of myself" }
    ]
  },
  {
    id: "preferredExperience",
    title: "What kind of atmosphere do you prefer?",
    description: "Choose the atmosphere that feels right for you.",
    type: "single_select",
    required: true,
    order: 2,
    active: true,
    options: [
      { value: "quiet", label: "Quiet and peaceful" },
      { value: "cozy", label: "Warm and cozy" },
      { value: "playful", label: "Playful and light" },
      { value: "guided", label: "Guided and structured" }
    ]
  }
]);

const BY_ID = new Map(QUESTIONS.map((question) => [question.id, question]));

export function activeQuestions() {
  return QUESTIONS.filter((question) => question.active).sort(
    (a, b) => a.order - b.order
  );
}

export function getQuestion(id) {
  const question = BY_ID.get(id);

  return question?.active ? question : null;
}

function optionValues(question) {
  return question.options.map((option) => option.value);
}

function validateValue(question, value) {
  if (question.type === "multi_select") {
    if (!Array.isArray(value)) return "Must be a list.";

    const allowed = new Set(optionValues(question));
    const unique = new Set(value);

    if (unique.size !== value.length) return "Options must be unique.";
    if (!value.every((item) => allowed.has(item))) return "Unknown option.";

    return null;
  }

  if (question.type === "text") {
    if (typeof value !== "string") return "Must be text.";
    if (value.length > 500) return "Must be at most 500 characters.";

    return null;
  }

  return optionValues(question).includes(value) ? null : "Unknown option.";
}

/**
 * Validate raw answers against the active questionnaire.
 * @returns {{ answers: object, errors: null } | { answers: null, errors: Array<{field: string, message: string}> }}
 */
export function validateAnswers(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      answers: null,
      errors: [{ field: "answers", message: "Must be an object." }]
    };
  }

  const errors = [];
  const answers = {};

  for (const [id, value] of Object.entries(raw)) {
    const question = getQuestion(id);

    if (!question) {
      errors.push({ field: id, message: "Unknown question." });
      continue;
    }

    const problem = validateValue(question, value);

    if (problem) {
      errors.push({ field: id, message: problem });
      continue;
    }

    answers[id] = value;
  }

  for (const question of activeQuestions()) {
    if (question.required && answers[question.id] === undefined) {
      errors.push({ field: question.id, message: "This question is required." });
    }
  }

  return errors.length > 0
    ? { answers: null, errors }
    : { answers, errors: null };
}
