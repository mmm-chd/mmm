
"use client";

import { useEffect, useState } from "react";
import { activityService } from "@/lib/api/activityService";

export function useActivities(token) {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchActivities() {
      setLoading(true);
      setError(null);

      try {
        const result = await activityService.getActivities({
          token,
          signal: controller.signal,
        });

        setActivities(result);
      } catch (err) {
        if (err.name === "AbortError") return;

        setError(err.message || "Gagal mengambil aktivitas.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchActivities();

    return () => controller.abort();
  }, [token]);

  return {
    activities,
    loading,
    error,
  };
}
