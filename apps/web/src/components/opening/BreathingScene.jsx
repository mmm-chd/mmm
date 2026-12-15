"use client";

import { useEffect, useState } from "react";
import { BreathingSprout } from "./BreathingSprout";
import { PondBackground } from "./PondBackground";

const GROWTH_STAGES = [
  { name: "seed", duration: 600 },
  { name: "sprout", duration: 700 },
  { name: "bud", duration: 900 },
  { name: "bloom", duration: 1000 },
];

const BREATH_PHASES = [
  { name: "inhale", duration: 3000, text: "Breathe in slowly..." },
  { name: "hold", duration: 1000, text: "Let the moment settle." },
  { name: "exhale", duration: 4000, text: "And gently breathe out..." },
];

const TOTAL_CYCLES = 2;

export function BreathingScene({ onComplete }) {
  const [growthIndex, setGrowthIndex] = useState(0);
  const [isBreathing, setIsBreathing] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [cycle, setCycle] = useState(1);

  const growthStage = GROWTH_STAGES[growthIndex];
  const phase = BREATH_PHASES[phaseIndex];

  // Animasi pertumbuhan sprout.
  useEffect(() => {
    if (isBreathing) return;

    const timer = setTimeout(() => {
      if (growthIndex < GROWTH_STAGES.length - 1) {
        setGrowthIndex((current) => current + 1);
      } else {
        setIsBreathing(true);
      }
    }, growthStage.duration);

    return () => clearTimeout(timer);
  }, [growthIndex, growthStage.duration, isBreathing]);

  // Panduan napas setelah sprout tumbuh.
  useEffect(() => {
    if (!isBreathing) return;

    const timer = setTimeout(() => {
      if (phaseIndex < BREATH_PHASES.length - 1) {
        setPhaseIndex((current) => current + 1);
        return;
      }

      if (cycle < TOTAL_CYCLES) {
        setCycle((current) => current + 1);
        setPhaseIndex(0);
      } else {
        onComplete?.();
      }
    }, phase.duration);

    return () => clearTimeout(timer);
  }, [isBreathing, phaseIndex, cycle, phase?.duration, onComplete]);

  return (
    <>
      {/* Genangan air pixel: daun jatuh pelan, klik = riak air. */}
      <PondBackground />

      <section className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-10">
        <BreathingSprout
          stage={isBreathing ? "bloom" : growthStage.name}
        />

        <div className="px-6 text-center">
          <p
            key={isBreathing ? `${cycle}-${phaseIndex}` : growthStage.name}
            className="text-lg font-serif tracking-wide text-[#e5eddf]"
          >
            {!isBreathing
              ? "A little life begins..."
              : phase.text}
          </p>

          {isBreathing && (
            <span className="mt-5 block text-xs tracking-[0.2em] text-[#91a58e]">
              {cycle} / {TOTAL_CYCLES}
            </span>
          )}
        </div>
      </section>
    </>
  );
}
