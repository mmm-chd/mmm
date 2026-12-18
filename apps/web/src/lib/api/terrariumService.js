import { apiRequest } from "@/lib/api/client";

export const terrariumService = {
  getCurrent(token, { signal } = {}) {
    return apiRequest("/api/terrariums/current", {
      method: "GET",
      token,
      signal,
      expectedStatuses: [404],
    });
  },

  openCurrent(token, { signal } = {}) {
    return apiRequest("/api/terrariums", {
      method: "POST",
      token,
      signal,
      expectedStatuses: [409],
    });
  },

  async getArchive(token, { limit = 20, cursor, signal } = {}) {
    const params = new URLSearchParams({ limit: String(limit) });

    if (cursor) params.set("cursor", cursor);

    const response = await apiRequest(
      `/api/terrariums/archive?${params.toString()}`,
      {
        method: "GET",
        token,
        signal,
      },
    );

    return {
      items: response?.items ?? [],
      nextCursor: response?.nextCursor ?? null,
    };
  },
};
