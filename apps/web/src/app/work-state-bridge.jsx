"use client";

import { useEffect } from "react";
import { isWorkStateMessage } from "@techcom/shared";

const WEB_SOURCE = "terrarium-web";
const READY_TYPE = "TERRARIUM_READY";

export default function WorkStateBridge() {
  useEffect(() => {
    function handleMessage(event) {
      if (event.source !== window) return;
      if (event.origin !== window.location.origin) return;
      if (!isWorkStateMessage(event.data)) return;

      window.__TERRARIUM_WORK_STATE__ = event.data;
    }

    window.addEventListener("message", handleMessage);
    window.postMessage(
      { source: WEB_SOURCE, type: READY_TYPE },
      window.location.origin
    );

    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return null;
}
