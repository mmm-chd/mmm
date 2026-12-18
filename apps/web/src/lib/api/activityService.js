import { apiRequest } from "@/lib/api/client";

export const activityService = {
  async getActivities({ token, signal } = {}) {
    const response = await apiRequest("/api/activities", {
      method: "GET",
      token,
      signal,
    });

    return response.items ?? [];
  },

  getCurrentSession({ token, signal } = {}) {
    return apiRequest("/api/daily-sessions/current", {
      method: "GET",
      token,
      signal,
    });
  },

  completeActivity({ token, activityId, idempotencyKey, signal } = {}) {
    return apiRequest("/api/activity-completions", {
      method: "POST",
      token,
      signal,
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
      body: { activityId },
      expectedStatuses: [400, 404, 409, 422],
    });
  },
};
