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

  forgotPassword(payload) {
    return apiRequest("/api/auth/forgot-password", {
      method: "POST",
      body: payload,
    });
  },

  resetPassword(payload) {
    return apiRequest("/api/auth/reset-password", {
      method: "POST",
      body: payload,
    });
  },

  getSession(token) {
    return apiRequest("/api/auth/session", {
      method: "GET",
      token,
      expectedStatuses: [401],
    });
  },

  logout(token) {
    return apiRequest("/api/auth/logout", {
      method: "POST",
      token,
    });
  },
};
