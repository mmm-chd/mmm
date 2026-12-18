"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  computeServerClockOffset,
  phaseEndDelayMs,
  remainingSecondsUntil,
} from "@/domain/pomodoro-time";
import { pomodoroService } from "@/services/pomodoroService";
import { subscribePomodoroRealtime } from "@/services/pomodoroRealtime";

export function usePomodoro() {
  const { token, user } = useAuth();

  const [snapshot, setSnapshot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [now, setNow] = useState(Date.now());
  const [serverOffset, setServerOffset] = useState(0);
  const lastReturnRefreshRef = useRef(0);
  // shortcut: own-write echo suppression window; use revision filtering if multi-tab edits matter
  const lastLocalWriteRef = useRef(0);
  const refreshInFlightRef = useRef(null);

  const applySnapshot = useCallback((result, requestStartedAt) => {
    setServerOffset(
      computeServerClockOffset({
        requestStartedAt,
        responseReceivedAt: Date.now(),
        serverTime: result?.serverTime,
      }),
    );
    setSnapshot(result);
  }, []);

  const refresh = useCallback(
    (signal) => {
      if (!token) return Promise.resolve(null);

      const current = refreshInFlightRef.current;

      if (current?.token === token) return current.promise;

      const requestStartedAt = Date.now();
      const entry = { token, promise: null };

      entry.promise = pomodoroService
        .getSnapshot({ token, signal })
        .then((result) => {
          if (!signal?.aborted) {
            applySnapshot(result, requestStartedAt);
            setError("");
          }

          return result;
        })
        .finally(() => {
          if (refreshInFlightRef.current === entry) {
            refreshInFlightRef.current = null;
          }
        });

      refreshInFlightRef.current = entry;
      return entry.promise;
    },
    [token, applySnapshot],
  );

  // Ambil snapshot ketika token tersedia.
  useEffect(() => {
    if (!token) {
      setSnapshot(null);
      setServerOffset(0);
      setError("");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function load() {
      setSnapshot(null);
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

  // Fallback polling saat sesi aktif.
  useEffect(() => {
    if (snapshot?.runtime?.state !== "working") return;

    const interval = setInterval(() => {
      if (document.visibilityState !== "visible") return;

      refresh().catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message || "Gagal menyinkronkan timer.");
        }
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [snapshot?.runtime?.state, refresh]);

  // Refresh tepat saat fase berakhir agar transisi tidak menunggu polling.
  useEffect(() => {
    const runtime = snapshot?.runtime;

    if (runtime?.state !== "working" || !runtime?.phaseEndsAt) return;

    let cancelled = false;
    let timer = null;

    const delay = phaseEndDelayMs(runtime.phaseEndsAt, Date.now(), serverOffset);

    if (delay !== null) {
      timer = setTimeout(async () => {
        if (cancelled) return;

        try {
          await refresh();
        } catch (err) {
          if (!cancelled && err.name !== "AbortError") {
            setError(err.message || "Gagal menyinkronkan timer.");
          }
        }
      }, delay);
    }

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [snapshot?.runtime, serverOffset, refresh]);

  // Sinkronkan ulang saat tab kembali aktif.
  useEffect(() => {
    if (!token) return;

    function refreshOnReturn() {
      if (document.visibilityState !== "visible") return;

      const current = Date.now();

      if (current - lastReturnRefreshRef.current < 1000) return;

      lastReturnRefreshRef.current = current;
      setNow(current);

      refresh().catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message || "Gagal menyinkronkan timer.");
        }
      });
    }

    document.addEventListener("visibilitychange", refreshOnReturn);
    window.addEventListener("focus", refreshOnReturn);
    window.addEventListener("online", refreshOnReturn);

    return () => {
      document.removeEventListener("visibilitychange", refreshOnReturn);
      window.removeEventListener("focus", refreshOnReturn);
      window.removeEventListener("online", refreshOnReturn);
    };
  }, [token, refresh]);

  // Fallback ringan saat realtime terputus atau tidak mengirim event.
  useEffect(() => {
    if (!token) return undefined;

    const interval = setInterval(() => {
      if (document.visibilityState !== "visible") return;

      refresh().catch(() => {});
    }, 30_000);

    return () => clearInterval(interval);
  }, [token, refresh]);

  // Realtime hanya pemicu refresh; polling tetap menjadi fallback.
  useEffect(() => {
    if (!token) return;

    return subscribePomodoroRealtime({
      token,
      userId: user?.id,
      onEvent: () => {
        if (Date.now() - lastLocalWriteRef.current < 3000) return undefined;

        return refresh().catch((err) => {
          if (err.name !== "AbortError") {
            setError(err.message || "Gagal menyinkronkan timer.");
          }
        });
      },
      onError: setError,
    });
  }, [token, user?.id, refresh]);

  const config = snapshot?.config ?? null;
  const runtime = snapshot?.runtime ?? null;

  const remainingSeconds = useMemo(
    () => remainingSecondsUntil(runtime?.phaseEndsAt, now, serverOffset),
    [runtime?.phaseEndsAt, now, serverOffset],
  );

  // Mengirim command dengan revision runtime terbaru.
  const sendCommand = useCallback(async (type, payload = {}) => {
    if (!snapshot?.runtime) {
      throw new Error("Snapshot Pomodoro belum tersedia.");
    }

    setSaving(true);
    setError("");
    lastLocalWriteRef.current = Date.now();

    try {
      const requestStartedAt = Date.now();
      const result = await pomodoroService.applyCommand({
        token,
        expectedRevision: snapshot.runtime.revision,
        type,
        payload,
      });

      applySnapshot(result, requestStartedAt);
      return result;
    } catch (err) {
      let synced = false;

      if (err.status === 409) {
        try {
          await refresh();
          synced = true;
        } catch {
          synced = false;
        }
      }

      if (!synced) setError(err.message || "Command Pomodoro gagal.");
      throw err;
    } finally {
      setSaving(false);
    }
  }, [snapshot, token, refresh, applySnapshot]);

  // Update konfigurasi dengan revision config terbaru.
  const updateConfig = useCallback(async (values) => {
    if (!snapshot?.config) {
      throw new Error("Konfigurasi Pomodoro belum tersedia.");
    }

    setSaving(true);
    setError("");
    lastLocalWriteRef.current = Date.now();

    try {
      const requestStartedAt = Date.now();
      const result = await pomodoroService.updateConfig({
        token,
        ...values,
        expectedRevision: snapshot.config.revision,
      });

      applySnapshot(result, requestStartedAt);
      return result;
    } catch (err) {
      let synced = false;

      if (err.status === 409) {
        try {
          await refresh();
          synced = true;
        } catch {
          synced = false;
        }
      }

      if (!synced) setError(err.message || "Gagal mengubah konfigurasi.");
      throw err;
    } finally {
      setSaving(false);
    }
  }, [snapshot, token, refresh, applySnapshot]);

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
