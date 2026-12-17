import { apiRequest } from "@/lib/api/client";

export const biomeService = {
  async getBiomes({ signal } = {}) {
    const response = await apiRequest("/api/biomes", {
      method: "GET",
      signal,
    });

    return response?.items ?? [];
  },

  getCollection(token, { signal } = {}) {
    return apiRequest("/api/biomes/collection", {
      method: "GET",
      token,
      signal,
    });
  },
};
