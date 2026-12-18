
"use client";

import { useCallback, useEffect, useState } from "react";
import { AwakeningScene } from "./AwakeningScene";
import { BreathingScene } from "./BreathingScene";
import OpeningGrassBackground from "./OpeningGrassBackground";
import "./opening.css";

const PHASE = {
  AWAKENING: "awakening",
  BREATHING: "breathing",
  WELCOME: "welcome",
  ENTERING: "entering",
};

const TRANSITION_DURATION = 2200;

export function OpeningSequence({ onComplete }) {
  const [phase, setPhase] = useState(PHASE.AWAKENING);

  // Awakening -> Breathing
  useEffect(() => {
    if (phase !== PHASE.AWAKENING) return;

    const timer = setTimeout(() => {
      setPhase(PHASE.BREATHING);
    }, 6500);

    return () => clearTimeout(timer);
  }, [phase]);

  // Jalankan callback setelah transisi selesai.
  useEffect(() => {
    if (phase !== PHASE.ENTERING) return;

    const timer = setTimeout(() => {
      onComplete?.();
    }, TRANSITION_DURATION);

    return () => clearTimeout(timer);
  }, [phase, onComplete]);

  const handleBreathingComplete = useCallback(() => {
    setPhase(PHASE.WELCOME);
  }, []);

  const handleSkipIntro = useCallback(() => {
    setPhase(PHASE.WELCOME);
  }, []);

  const handleEnter = useCallback(() => {
    if (phase === PHASE.ENTERING) return;

    setPhase(PHASE.ENTERING);
  }, [phase]);

  return (
    <div className="fixed inset-0 h-[100dvh] w-full overflow-hidden bg-[#080e0a]">
      <main
        className={`absolute inset-0 z-10 h-full w-full overflow-hidden bg-[#080e0a] text-[#e5eddf] transition-opacity duration-[2200ms] ease-in-out ${
          phase === PHASE.ENTERING
            ? "pointer-events-none opacity-0"
            : "opacity-100"
        }`}
      >
        {/* Ambient background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#17271b_0%,#0d1810_45%,#080e0a_100%)]" />

        {/* Awakening */}
        {phase === PHASE.AWAKENING && (
          <div className="absolute inset-0">
            <AwakeningScene />
          </div>
        )}

        {/* Breathing */}
        {phase === PHASE.BREATHING && (
          <div className="absolute inset-0">
            <BreathingScene onComplete={handleBreathingComplete} />
          </div>
        )}

        {/* Welcome */}
        {phase === PHASE.WELCOME && (
          <section className="welcome-scene absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-6 text-center welcome-visible">
            <OpeningGrassBackground />

            <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#080e0a]/45 via-transparent to-[#080e0a]/55" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="welcome-title">
                <img
                  src="/icon.png"
                  alt=""
                  width={112}
                  height={112}
                  className="mx-auto mb-6 h-24 w-24 select-none sm:h-28 sm:w-28"
                  style={{ imageRendering: "pixelated" }}
                />

                <h1 className="font-serif text-5xl tracking-[0.12em] text-[#e5eddf] sm:text-7xl">
                  Hesper
                </h1>

                <p className="mt-5 text-xs tracking-[0.25em] text-[#dce9d2] sm:text-sm">
                  YOUR LITTLE PLACE TO GROW
                </p>
              </div>

              <button
                type="button"
                onClick={handleEnter}
                className="welcome-button mt-16 rounded-full border border-[#a2bd8b]/50 bg-[#dce9d2]/[0.06] px-8 py-4 text-sm tracking-[0.12em] text-[#e5eddf] transition duration-500 hover:border-[#c1d9a7] hover:bg-[#dce9d2]/[0.13] hover:shadow-[0_0_35px_rgba(162,199,123,0.12)]"
              >
                Your Place After Work
              </button>

              <p className="mt-6 text-xs tracking-wider text-[#bfd5a9]">
                Take your time. You're home.
              </p>
            </div>
          </section>
        )}

        {/* Skip intro */}
        {(phase === PHASE.AWAKENING ||
          phase === PHASE.BREATHING) && (
          <button
            type="button"
            onClick={handleSkipIntro}
            className="absolute right-6 top-6 z-50 rounded-full border border-white/10 bg-black/10 px-4 py-2 text-xs tracking-wider text-[#a8b8a3] transition hover:border-white/30 hover:text-white"
          >
            Skip Intro
          </button>
        )}
      </main>
    </div>
  );
}
