
"use client";

import { useCallback, useEffect, useState } from "react";
import { TerrariumApp } from "@/components/TerrariumApp";
import { AwakeningScene } from "./AwakeningScene";
import { BreathingScene } from "./BreathingScene";
import OpeningGrassBackground from "./OpeningGrassBackground";
import { OnboardingSurvey } from "@/components/onboarding/OnBoardingSurvey";
import {
  hasCompletedOnboarding,
  savePreferences,
} from "@/services/preferenceService";
import "./opening.css";

const PHASE = {
  AWAKENING: "awakening",
  BREATHING: "breathing",
  WELCOME: "welcome",
  ONBOARDING: "onboarding",
  ENTERING: "entering",
};

export function OpeningSequence() {
  const [phase, setPhase] = useState(PHASE.AWAKENING);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (phase !== PHASE.AWAKENING) return;

    const timer = setTimeout(() => {
      setPhase(PHASE.BREATHING);
    }, 6500);

    return () => clearTimeout(timer);
  }, [phase]);

  const handleBreathingComplete = useCallback(() => {
    setPhase(PHASE.WELCOME);
  }, []);

  const handleSkipIntro = () => {
    setPhase(PHASE.WELCOME);
  };

  function beginEntering() {
    setPhase(PHASE.ENTERING);

    setTimeout(() => {
      setEntered(true);
    }, 1200);
  }

  function handleEnter() {
    if (hasCompletedOnboarding()) {
      beginEntering();
      return;
    }

    setPhase(PHASE.ONBOARDING);
  }

  function handleSurveyComplete(answers) {
    savePreferences(answers);
    beginEntering();
  }

  function handleSurveySkip() {
    beginEntering();
  }

  if (entered) {
    return <TerrariumApp />;
  }

  return (
    <main className="fixed inset-0 z-[9999] h-[100dvh] w-full overflow-hidden bg-[#080e0a] text-[#e5eddf]">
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
      {(phase === PHASE.WELCOME || phase === PHASE.ENTERING) && (
        <section
          className={`welcome-scene absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-6 text-center ${
            phase === PHASE.ENTERING
              ? "welcome-leaving"
              : "welcome-visible"
          }`}
        >
          <OpeningGrassBackground />

          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#080e0a]/45 via-transparent to-[#080e0a]/55" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="welcome-title">
              <h1 className="font-serif text-5xl tracking-[0.12em] text-[#e5eddf] sm:text-7xl">
                Terrarium
              </h1>

              <p className="mt-5 text-xs tracking-[0.25em] text-[#a8b99d] sm:text-sm">
                YOUR LITTLE PLACE TO GROW
              </p>
            </div>

            <button
              type="button"
              onClick={handleEnter}
              disabled={phase === PHASE.ENTERING}
              className="welcome-button mt-16 rounded-full border border-[#a2bd8b]/50 bg-[#dce9d2]/[0.06] px-8 py-4 text-sm tracking-[0.12em] text-[#e5eddf] transition duration-500 hover:border-[#c1d9a7] hover:bg-[#dce9d2]/[0.13] hover:shadow-[0_0_35px_rgba(162,199,123,0.12)] disabled:opacity-50"
            >
              Your Place After Work
            </button>

            <p className="mt-6 text-xs tracking-wider text-[#82947d]">
              Take your time. You're home.
            </p>
          </div>
        </section>
      )}

      {/* Onboarding survey */}
      {phase === PHASE.ONBOARDING && (
        <OnboardingSurvey
          onComplete={handleSurveyComplete}
          onSkip={handleSurveySkip}
        />
      )}

      {/* Skip intro */}
      {(phase === PHASE.AWAKENING || phase === PHASE.BREATHING) && (
        <button
          type="button"
          onClick={handleSkipIntro}
          className="absolute right-6 top-6 z-50 rounded-full border border-white/10 bg-black/10 px-4 py-2 text-xs tracking-wider text-[#a8b8a3] transition hover:border-white/30 hover:text-white"
        >
          Skip Intro
        </button>
      )}

      {/* Transition overlay */}
      <div
        className={`pointer-events-none absolute inset-0 z-[10001] bg-[#080e0a] transition-opacity duration-1000 ${
          phase === PHASE.ENTERING ? "opacity-100" : "opacity-0"
        }`}
      />
    </main>
  );
}
