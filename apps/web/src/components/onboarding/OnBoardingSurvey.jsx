
"use client";

import { useState } from "react";
import { SURVEY_QUESTIONS } from "@/data/surveyQuestions";

const INITIAL_ANSWERS = {
  availableTime: 10,
  preferredCategories: [],
  preferredExperience: "quiet",
};

export function OnboardingSurvey({ onComplete, onSkip }) {
  const [answers, setAnswers] = useState(INITIAL_ANSWERS);

  function handleSingleChange(questionId, value) {
    setAnswers((current) => ({
      ...current,
      [questionId]: value,
    }));
  }

  function handleMultipleChange(questionId, value) {
    setAnswers((current) => {
      const selected = current[questionId];

      return {
        ...current,
        [questionId]: selected.includes(value)
          ? selected.filter((item) => item !== value)
          : [...selected, value],
      };
    });
  }

  return (
    <main className="fixed inset-0 z-[10000] flex items-center justify-center overflow-y-auto bg-[#101a13]/95 p-5 text-[#edf1e8]">
      <section className="my-auto w-full max-w-xl rounded-2xl border border-white/10 bg-[#2d4035] p-6 shadow-2xl sm:p-9">
        <p className="text-xs tracking-[0.25em] text-[#a8bd96]">
          A LITTLE INTRODUCTION
        </p>

        <h1 className="mt-3 font-serif text-3xl sm:text-4xl">
          Make this place yours.
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-white/60">
          Tell us a little about how you like to unwind.
          We'll use your preferences to suggest activities
          that feel right for you.
        </p>

        <div className="mt-8 flex flex-col gap-7">
          {SURVEY_QUESTIONS.map((question, index) => (
            <div key={question.id}>
              <h2 className="text-sm font-medium">
                {index + 1}. {question.title}
              </h2>

              <p className="mt-1 text-xs text-white/50">
                {question.description}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {question.options.map((option) => {
                  const selected =
                    question.type === "multiple"
                      ? answers[question.id].includes(option.value)
                      : answers[question.id] === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() =>
                        question.type === "multiple"
                          ? handleMultipleChange(question.id, option.value)
                          : handleSingleChange(question.id, option.value)
                      }
                      aria-pressed={selected}
                      className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                        selected
                          ? "border-[#a8c58d] bg-[#a8c58d]/15 text-white"
                          : "border-white/10 bg-white/[0.03] text-white/65 hover:bg-white/[0.08]"
                      }`}
                    >
                      <span className="mr-2">
                        {selected ? "✓" : "○"}
                      </span>
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-9 flex flex-col-reverse justify-between gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onSkip}
            className="py-3 text-sm text-white/50 hover:text-white"
          >
            Maybe later
          </button>

          <button
            type="button"
            onClick={() => onComplete(answers)}
            className="rounded-full bg-[#a8c58d] px-7 py-3 text-sm font-medium text-[#26372c] transition hover:bg-[#bed5a6]"
          >
            Let's begin
          </button>
        </div>
      </section>
    </main>
  );
}
