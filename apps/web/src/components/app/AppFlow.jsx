"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { OnboardingSurvey } from "@/components/onboarding/OnBoardingSurvey";
import { OpeningSequence } from "@/components/opening/OpeningSequence";
import { TerrariumApp } from "@/components/TerrariumApp";
import { resolveOnboardingEntry } from "@/components/app/onboarding-entry";
import { onboardingService } from "@/lib/api/onboardingService";

export function AppFlow() {
  const { user, token, loading, isAuthenticated, logout } = useAuth();

  const [stage, setStage] = useState("checking");
  const [questions, setQuestions] = useState([]);
  const [loadError, setLoadError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated) {
      setStage("checking");
      setQuestions([]);
      setLoadError("");
      return undefined;
    }

    const controller = new AbortController();
    let active = true;

    async function loadOnboarding() {
      setStage("checking");
      setLoadError("");

      try {
        const [questionsResult, preferencesResult] = await Promise.allSettled([
          onboardingService.getQuestions({ signal: controller.signal }),
          onboardingService.getPreferences(token, {
            signal: controller.signal,
          }),
        ]);

        if (!active) return;

        const entry = resolveOnboardingEntry(
          questionsResult,
          preferencesResult,
        );

        if (entry.aborted) return;

        setQuestions(entry.questions);

        if (entry.stage === "error") {
          setLoadError(entry.error || "Unable to load your little world.");
          setStage("error");
          return;
        }

        setStage(entry.stage);
      } catch (err) {
        if (!active || err.name === "AbortError") return;

        setLoadError(err.message || "Unable to load your little world.");
        setStage("error");
      }
    }

    loadOnboarding();

    return () => {
      active = false;
      controller.abort();
    };
  }, [loading, isAuthenticated, token, user, retryCount]);

  async function handleOnboardingComplete(answers) {
    await onboardingService.savePreferences(token, answers);
    setStage("opening");
  }

  function handleOnboardingSkip() {
    setStage("opening");
  }

  if (loading) {
    return (
      <main className="fixed inset-0 flex items-center justify-center bg-[#080e0a] text-[#a8b99d]">
        <p className="text-sm tracking-[0.2em]">
          RESTORING YOUR LITTLE WORLD...
        </p>
      </main>
    );
  }

  // Auth always wins over a stale stage, so onboarding can never render
  // for a signed-out visitor.
  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  if (stage === "checking") {
    return (
      <main className="fixed inset-0 flex items-center justify-center bg-[#080e0a] text-[#a8b99d]">
        <p className="text-sm tracking-[0.2em]">
          RESTORING YOUR LITTLE WORLD...
        </p>
      </main>
    );
  }

  if (stage === "error") {
    return (
      <main className="fixed inset-0 flex items-center justify-center bg-[#080e0a] px-6 text-[#e5eddf]">
        <section className="w-full max-w-md rounded-2xl border border-[var(--color-primary-on-dark)]/20 bg-[var(--color-night)] p-8 text-center">
          <h1 className="mb-3 font-serif text-3xl">
            Your little world is taking a moment
          </h1>
          <p role="alert" className="mb-6 text-sm text-[#a8b99d]">
            {loadError}
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
              className="w-full rounded-lg bg-[var(--color-primary-on-dark)] py-3 font-medium text-[var(--color-night)] transition hover:bg-[var(--color-primary-on-dark-hover)]"
            >
              Try again
            </button>
            <button
              type="button"
              onClick={logout}
              className="w-full rounded-lg border border-[var(--color-primary-on-dark)]/30 py-3 text-sm text-[#a8b99d] transition hover:text-white"
            >
              Log out
            </button>
          </div>
        </section>
      </main>
    );
  }

  if (stage === "onboarding") {
    return (
      <OnboardingSurvey
        questions={questions}
        onComplete={handleOnboardingComplete}
        onSkip={handleOnboardingSkip}
        onLogout={logout}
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
