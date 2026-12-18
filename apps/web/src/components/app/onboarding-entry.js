function rejectionMessage(result) {
  if (result.status !== "rejected") return "";

  const message = result.reason?.message;
  return typeof message === "string" ? message.trim() : "";
}

export function resolveOnboardingEntry(questionsResult, preferencesResult) {
  if (
    [questionsResult, preferencesResult].some(
      (result) =>
        result.status === "rejected" && result.reason?.name === "AbortError",
    )
  ) {
    return { aborted: true };
  }

  const questions =
    questionsResult.status === "fulfilled" &&
    Array.isArray(questionsResult.value?.items)
      ? questionsResult.value.items
      : [];
  const preferences =
    preferencesResult.status === "fulfilled"
      ? preferencesResult.value
      : null;

  if (preferences?.completed) {
    return { stage: "opening", questions, error: "" };
  }

  if (questions.length > 0) {
    return { stage: "onboarding", questions, error: "" };
  }

  return {
    stage: "error",
    questions,
    error:
      rejectionMessage(questionsResult) ||
      rejectionMessage(preferencesResult) ||
      "Onboarding questions are unavailable.",
  };
}
