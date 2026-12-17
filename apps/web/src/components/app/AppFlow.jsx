
"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { OnboardingSurvey } from "@/components/onboarding/OnBoardingSurvey";
import { OpeningSequence } from "@/components/opening/OpeningSequence";
import { TerrariumApp } from "@/components/TerrariumApp";

import {
  hasCompletedOnboarding,
  savePreferences,
} from "@/services/preferenceService";

export function AppFlow() {
  const { user, loading, isAuthenticated } = useAuth();

  const [stage, setStage] = useState("checking");

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated) {
      setStage("auth");
      return;
    }

    setStage(
      hasCompletedOnboarding()
        ? "opening"
        : "onboarding"
    );
  }, [loading, isAuthenticated, user]);

  function handleOnboardingComplete(answers) {
    savePreferences(answers);
    setStage("opening");
  }

  function handleOnboardingSkip() {
    setStage("opening");
  }

  if (loading || stage === "checking") {
    return (
      <main className="fixed inset-0 flex items-center justify-center bg-[#080e0a] text-[#a8b99d]">
        <p className="text-sm tracking-[0.2em]">
          RESTORING YOUR LITTLE WORLD...
        </p>
      </main>
    );
  }

  if (stage === "auth") {
    return <AuthScreen />;
  }

  if (stage === "onboarding") {
    return (
      <OnboardingSurvey
        onComplete={handleOnboardingComplete}
        onSkip={handleOnboardingSkip}
      />
    );
  }

  if (stage === "opening") {
    return (
      <OpeningSequence
        onComplete={() => setStage("terrarium")}
      />
    );
  }

  if (stage === "terrarium") {
    return <TerrariumApp />;
  }

  return null;
}
