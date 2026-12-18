import { describe, expect, it } from "vitest";
import { resolveOnboardingEntry } from "@/components/app/onboarding-entry";

const QUESTIONS = [{ id: "q1" }];
const fulfilled = (value) => ({ status: "fulfilled", value });
const rejected = (message) => ({
  status: "rejected",
  reason: new Error(message),
});

describe("resolveOnboardingEntry", () => {
  it("opens the app when preferences are completed even if questions fail", () => {
    expect(
      resolveOnboardingEntry(
        rejected("Questions unavailable."),
        fulfilled({ completed: true }),
      ),
    ).toEqual({ stage: "opening", questions: [], error: "" });
  });

  it("shows onboarding when questions load even if preferences fail", () => {
    expect(
      resolveOnboardingEntry(
        fulfilled({ items: QUESTIONS }),
        rejected("Unable to load onboarding preferences."),
      ),
    ).toEqual({
      stage: "onboarding",
      questions: QUESTIONS,
      error: "",
    });
  });

  it("reports the API error detail instead of a generic message", () => {
    expect(
      resolveOnboardingEntry(
        rejected("Request timed out."),
        rejected("Unable to load onboarding preferences."),
      ),
    ).toEqual({
      stage: "error",
      questions: [],
      error: "Request timed out.",
    });
  });

  it("ignores aborted requests", () => {
    expect(
      resolveOnboardingEntry(
        { status: "rejected", reason: new DOMException("Aborted", "AbortError") },
        rejected("Unable to load onboarding preferences."),
      ),
    ).toEqual({ aborted: true });
  });
});
