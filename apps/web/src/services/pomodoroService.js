
import { apiRequest } from "@/lib/api/client";

export const pomodoroService = {
  // Mengambil konfigurasi dan runtime Pomodoro.
  async getSnapshot({ token, signal } = {}) {
    return apiRequest("/api/pomodoro/snapshot", {
      method: "GET",
      token,
      signal,
    });
  },

  // Membuat JWT singkat untuk Supabase Realtime.
  async getRealtimeToken({ token, signal } = {}) {
    return apiRequest("/api/realtime/token", {
      method: "GET",
      token,
      signal,
    });
  },

  // Mengubah konfigurasi Pomodoro.
  async updateConfig({
    token,
    expectedRevision,
    workMinutes,
    breakMinutes,
    workSets,
    startTime,
    endTime,
    timezone,
    signal,
  }) {
    return apiRequest("/api/pomodoro/config", {
      method: "PUT",
      token,
      signal,
      expectedStatuses: [400, 409, 422],
      body: {
        workMinutes,
        breakMinutes,
        workSets,
        startTime,
        endTime,
        timezone,
        expectedRevision,
      },
    });
  },

  // Menjalankan command Pomodoro.
  async applyCommand({
    token,
    expectedRevision,
    type,
    payload = {},
    signal,
  }) {
    return apiRequest("/api/pomodoro/commands", {
      method: "POST",
      token,
      signal,
      expectedStatuses: [400, 409, 422],
      body: {
        actionId: crypto.randomUUID(),
        expectedRevision,
        type,
        payload,
      },
    });
  },
};
