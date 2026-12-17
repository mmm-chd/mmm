
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { pomodoroService } from "@/services/pomodoroService";

export function usePomodoro() {
  const { token } = useAuth();

  const [snapshot, setSnapshot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [now, setNow] = useState(Date.now());

  const refresh = useCallback(async (signal) => {
    if (!token) return null;

    const result = await pomodoroService.getSnapshot({
      token,
      signal,
    });

    setSnapshot(result);
    setError("");

    return result;
  }, [token]);

  // Ambil snapshot ketika token tersedia.
  useEffect(() => {
    if (!token) {
      setSnapshot(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function load() {
      setLoading(true);

      try {
        await refresh(controller.signal);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Gagal mengambil Pomodoro.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => controller.abort();
  }, [token, refresh]);

  // Jam lokal untuk memperbarui tampilan countdown.
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 250);

    return () => clearInterval(interval);
  }, []);

  // Sinkronisasi ulang saat sesi aktif.
  useEffect(() => {
    if (snapshot?.runtime?.state !== "working") return;

    const interval = setInterval(() => {
      refresh().catch((err) => {
        setError(err.message || "Gagal menyinkronkan timer.");
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [snapshot?.runtime?.state, refresh]);

  const config = snapshot?.config ?? null;
  const runtime = snapshot?.runtime ?? null;

  // Koreksi selisih jam lokal dengan jam server.
  const serverOffset = useMemo(() => {
    if (!snapshot?.serverTime) return 0;

    return Date.parse(snapshot.serverTime) - Date.now();
  }, [snapshot?.serverTime]);

  const remainingSeconds = useMemo(() => {
    if (!runtime?.phaseEndsAt) return 0;

    const serverNow = now + serverOffset;
    const remaining = Date.parse(runtime.phaseEndsAt) - serverNow;

    return Math.max(0, Math.ceil(remaining / 1000));
  }, [runtime?.phaseEndsAt, now, serverOffset]);

  // Mengirim command dengan revision runtime terbaru.
  const sendCommand = useCallback(async (type, payload = {}) => {
    if (!snapshot?.runtime) {
      throw new Error("Snapshot Pomodoro belum tersedia.");
    }

    setSaving(true);
    setError("");

    try {
      const result = await pomodoroService.applyCommand({
        token,
        expectedRevision: snapshot.runtime.revision,
        type,
        payload,
      });

      setSnapshot(result);
      return result;
    } catch (err) {
      if (err.status === 409) {
        await refresh();
      }

      setError(err.message || "Command Pomodoro gagal.");
      throw err;
    } finally {
      setSaving(false);
    }
  }, [snapshot, token, refresh]);

  // Update konfigurasi dengan revision config terbaru.
  const updateConfig = useCallback(async (values) => {
    if (!snapshot?.config) {
      throw new Error("Konfigurasi Pomodoro belum tersedia.");
    }

    setSaving(true);
    setError("");

    try {
      const result = await pomodoroService.updateConfig({
        token,
        ...values,
        expectedRevision: snapshot.config.revision,
      });

      setSnapshot(result);
      return result;
    } catch (err) {
      if (err.status === 409) {
        await refresh();
      }

      setError(err.message || "Gagal mengubah konfigurasi.");
      throw err;
    } finally {
      setSaving(false);
    }
  }, [snapshot, token, refresh]);

  return {
    snapshot,
    config,
    runtime,
    loading,
    saving,
    error,
    remainingSeconds,
    refresh,
    sendCommand,
    updateConfig,
  };
}
