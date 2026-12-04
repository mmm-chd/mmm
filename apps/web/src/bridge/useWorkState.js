"use client";

import { useEffect, useState } from "react";
import { parseWorkStateEvent } from "@/bridge/parse-message";

const INITIAL_WORK = Object.freeze({
  connected: false, // becomes true after the first valid message
  state: "idle",
  sessionId: null,
  endedAt: null,
  focusSessions: 0,
});

/** Latest work status reported by the extension. Starts as "idle" and not connected. */
export function useWorkState() {
  const [work, setWork] = useState(INITIAL_WORK);

  useEffect(() => {
    function handleMessage(event) {
      const message = parseWorkStateEvent(event, {
        windowRef: window,
        origin: window.location.origin,
      });
      if (!message) return;

      setWork({
        connected: true,
        state: message.state,
        sessionId: message.sessionId,
        endedAt: message.endedAt ?? null,
        focusSessions: message.focusSessions ?? 0,
      });
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return work;
}