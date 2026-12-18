"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { fogStepFor, mapTerrariumView } from "@/domain/terrarium-view";
import { activityService } from "@/lib/api/activityService";
import { biomeService } from "@/lib/api/biomeService";
import { terrariumService } from "@/lib/api/terrariumService";
import { makeId } from "@/store/make-id";

export function useTerrariumWorld() {
  const { token } = useAuth();

  const [current, setCurrent] = useState(null);
  const [archive, setArchive] = useState([]);
  const [biomes, setBiomes] = useState([]);
  const [collection, setCollection] = useState(null);
  const [session, setSession] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [sessionError, setSessionError] = useState("");
  const [supportError, setSupportError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [doneIds, setDoneIds] = useState([]);
  const [completingActivityId, setCompletingActivityId] = useState(null);
  const [actionError, setActionError] = useState("");

  const loadCurrent = useCallback(
    async (signal) => {
      if (!token) return null;

      try {
        return await terrariumService.getCurrent(token, { signal });
      } catch (err) {
        if (err?.status === 404 && !signal?.aborted) {
          return terrariumService.openCurrent(token, { signal });
        }

        throw err;
      }
    },
    [token],
  );

  useEffect(() => {
    if (!token) {
      setCurrent(null);
      setLoading(false);
      setSessionLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    let active = true;

    async function loadWorld() {
      setLoading(true);
      setError("");
      setActionError("");
      setSupportError("");

      try {
        const currentData = await loadCurrent(controller.signal);

        if (!active) return;

        setCurrent(currentData);
        setLoading(false);
        setSessionLoading(true);
        setSessionError("");

        const results = await Promise.allSettled([
          terrariumService.getArchive(token, { signal: controller.signal }),
          biomeService.getBiomes({ signal: controller.signal }),
          biomeService.getCollection(token, { signal: controller.signal }),
          activityService.getCurrentSession({
            token,
            signal: controller.signal,
          }),
        ]);

        if (!active) return;

        const [archiveResult, biomesResult, collectionResult, sessionResult] =
          results;

        if (archiveResult.status === "fulfilled") {
          setArchive(archiveResult.value.items);
        }

        if (biomesResult.status === "fulfilled") {
          setBiomes(biomesResult.value);
        }

        if (collectionResult.status === "fulfilled") {
          setCollection(collectionResult.value);
        }

        const supportFailed = [
          archiveResult,
          biomesResult,
          collectionResult,
        ].some((result) => result.status === "rejected");

        setSupportError(
          supportFailed
            ? "Some collection data could not be loaded."
            : "",
        );

        if (sessionResult.status === "fulfilled") {
          const loadedSession = sessionResult.value;

          setSession(loadedSession);
          setDoneIds(
            (loadedSession.activities ?? [])
              .filter((assignment) => assignment.completed)
              .map((assignment) => assignment.activityId),
          );
          setSessionError("");
        } else {
          setSessionError(
            sessionResult.reason?.message || "Unable to load today's session.",
          );
        }

        setSessionLoading(false);
      } catch (err) {
        if (!active || err.name === "AbortError") return;

        setError(err.message || "Unable to load terrarium.");
        setLoading(false);
        setSessionLoading(false);
      }
    }

    loadWorld();

    return () => {
      active = false;
      controller.abort();
    };
  }, [token, retryCount, loadCurrent]);

  const refreshWorld = useCallback(async ({ completed = false } = {}) => {
    if (!token) return;

    const results = completed
      ? await Promise.allSettled([
          loadCurrent(),
          terrariumService.getArchive(token),
          biomeService.getCollection(token),
        ])
      : await Promise.allSettled([loadCurrent()]);

    if (results[0].status === "fulfilled") {
      setCurrent(results[0].value);
    }

    if (completed) {
      if (results[1].status === "fulfilled") {
        setArchive(results[1].value.items);
      }

      if (results[2].status === "fulfilled") {
        setCollection(results[2].value);
      }

      setSupportError(
        results.slice(1).some((result) => result.status === "rejected")
          ? "Some collection data could not be loaded."
          : "",
      );
    }

    if (results[0].status === "rejected") {
      setActionError(
        results[0].reason?.message || "Unable to refresh your terrarium.",
      );
    }
  }, [token, loadCurrent]);

  const completeActivity = useCallback(
    async (activityId) => {
      if (!token || completingActivityId) return;

      setCompletingActivityId(activityId);
      setActionError("");

      try {
        const result = await activityService.completeActivity({
          token,
          activityId,
          idempotencyKey: makeId(),
        });

        setDoneIds((ids) =>
          ids.includes(activityId) ? ids : [...ids, activityId],
        );
        await refreshWorld({ completed: result?.completed === true });
      } catch (err) {
        if (
          err?.status === 409 &&
          /already completed/i.test(err.message || "")
        ) {
          setDoneIds((ids) =>
            ids.includes(activityId) ? ids : [...ids, activityId],
          );
          await refreshWorld();
        }

        setActionError(err.message || "Unable to complete activity.");
      } finally {
        setCompletingActivityId(null);
      }
    },
    [token, completingActivityId, refreshWorld],
  );

  const assignedActivityIds = useMemo(() => {
    const activities = Array.isArray(session?.activities)
      ? session.activities
      : [];

    return [...activities]
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
      .map((assignment) => assignment.activityId);
  }, [session]);

  const fogStep = useMemo(
    () => fogStepFor(assignedActivityIds, doneIds),
    [assignedActivityIds, doneIds],
  );

  const view = useMemo(
    () => ({ ...mapTerrariumView(current), glassStep: fogStep }),
    [current, fogStep],
  );

  return {
    loading,
    error,
    current,
    view,
    archive,
    biomes,
    collection,
    session,
    sessionLoading,
    sessionError,
    supportError,
    assignedActivityIds,
    doneIds,
    completingActivityId,
    actionError,
    completeActivity,
    retry: () => setRetryCount((count) => count + 1),
  };
}
