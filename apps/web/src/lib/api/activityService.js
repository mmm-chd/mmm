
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
};
