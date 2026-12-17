
import { apiRequest } from "@/lib/api/client";

export const authService = {
  register(payload) {
    return apiRequest("/api/auth/register", {
      method: "POST",
      body: payload,
    });
  },

  login(payload) {
    return apiRequest("/api/auth/login", {
      method: "POST",
      body: payload,
    });
  },

  getSession(token) {
    return apiRequest("/api/auth/session", {
      method: "GET",
      token,
    });
  },

  logout(token) {
    return apiRequest("/api/auth/logout", {
      method: "POST",
      token,
    });
  },
};
