
"use client";

import { useEffect, useState } from "react";
import { BreathingSprout } from "@/components/opening/BreathingSprout";
// Sesuaikan path import dengan lokasi BreathingSprout.jsx kamu.

const GROWTH_STAGES = [
  "seed",
  "sprout",
  "bud",
  "bloom",
];

export function GrowthLoading() {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStageIndex((current) => (current + 1) % GROWTH_STAGES.length);
    }, 650);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center bg-[#172018]/65 p-4"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="w-full max-w-[320px] border-[4px] border-[#2b1a12] bg-[#8a5330] p-[5px] shadow-[6px_6px_0_#2b1a12]">
        <div className="flex flex-col items-center border-[3px] border-[#2b1a12] bg-[#e8c690] px-6 py-7">
          <div className="flex h-28 items-center justify-center">
            <BreathingSprout stage={GROWTH_STAGES[stageIndex]} />
          </div>

          <h2 className="mt-3 text-center font-pixel text-[11px] leading-6 text-[#3d2519]">
            GROWING YOUR TERRARIUM
          </h2>

          <p className="mt-2 text-center text-xs text-[#68452c]">
            A little progress is taking root...
          </p>

          <div className="mt-5 flex gap-1">
            {[0, 1, 2, 3].map((dot) => (
              <span
                key={dot}
                className="h-2 w-2 animate-pulse bg-[#657b37]"
                style={{ animationDelay: `${dot * 150}ms` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
