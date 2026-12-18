import { apiRequest } from "@/lib/api/client";

export const onboardingService = {
  getQuestions({ signal } = {}) {
    return apiRequest("/api/onboarding/questions", {
      method: "GET",
      signal,
    });
  },

  getPreferences(token, { signal } = {}) {
    return apiRequest("/api/onboarding/preferences", {
      method: "GET",
      token,
      signal,
    });
  },

  savePreferences(token, answers) {
    return apiRequest("/api/onboarding/preferences", {
      method: "PUT",
      token,
      body: { answers },
      expectedStatuses: [400, 422],
    });
  },
};
