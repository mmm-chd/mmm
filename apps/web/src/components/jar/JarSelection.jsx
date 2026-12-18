
"use client";

import { useState } from "react";
import { JAR_SHAPES } from "@/components/scene/config/JarConfig";

function JarPreview({ shapeId }) {
  if (shapeId === "horizontal") {
    return (
      <div className="flex h-36 items-center justify-center">
        <div className="relative flex h-24 w-44 items-center justify-center">
          {/* Glass body */}
          <div className="h-20 w-36 rounded-xl border-[5px] border-[#aeb6d9] bg-[#c5d5f4]/30 shadow-inner">
            <div className="absolute bottom-5 left-5 h-3 w-20 bg-[#92765d]/70" />
            <div className="absolute bottom-5 left-9 h-2 w-12 bg-[#b5a184]/70" />
          </div>

          {/* Side lid */}
          <div className="absolute right-0 top-5 h-14 w-5 rounded-r-md border-2 border-[#77736c] bg-[#b0aaa0]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-36 items-center justify-center">
      <div className="relative flex h-32 w-36 flex-col items-center">
        {/* Wooden lid */}
        <div className="z-10 mt-1 h-4 w-24 rounded-sm border-b-4 border-[#684630] bg-[#b98952]" />

        {/* Glass body */}
        <div className="relative -mt-1 h-28 w-28 rounded-b-[35px] rounded-t-[22px] border-[5px] border-[#aeb6d9] bg-[#c5d5f4]/30 shadow-inner">
          <div className="absolute bottom-3 left-2 h-3 w-16 rounded-sm bg-[#92765d]/70" />
          <div className="absolute bottom-3 left-5 h-2 w-10 bg-[#b5a184]/70" />
          <div className="absolute left-2 top-5 h-12 w-1.5 bg-white/50" />
          <div className="absolute right-2 top-8 h-8 w-1.5 bg-[#9ca8e8]/50" />
        </div>
      </div>
    </div>
  );
}

export function JarSelection({
  initialShape = "round",
  onConfirm,
  isSaving = false,
}) {
  const [selectedShape, setSelectedShape] = useState(initialShape);

  const shapes = Object.values(JAR_SHAPES);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#c9c2a8] px-6 py-12 text-[var(--color-ink)]">
      <section className="w-full max-w-3xl">
        <div className="mb-8 text-center">
          <p className="mb-3 text-xs font-bold tracking-[0.3em] text-[#78816a]">
            YOUR LITTLE WORLD
          </p>

          <h1 className="text-3xl font-bold tracking-tight">
            Choose Your Jar
          </h1>

          <p className="mt-3 text-sm text-[#68715f]">
            Choose a home for your little ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {shapes.map((shape) => {
            const isSelected = selectedShape === shape.id;

            return (
              <button
                key={shape.id}
                type="button"
                onClick={() => setSelectedShape(shape.id)}
                aria-pressed={isSelected}
                className={`relative rounded-xl border-2 p-5 text-left transition-colors ${
                  isSelected
                    ? "border-[var(--color-primary)] bg-[#e7e3cd]"
                    : "border-[#a9a58e] bg-[#d5d0b9] hover:border-[#78816a]"
                }`}
              >
                {isSelected && (
                  <span className="absolute right-4 top-4 text-xs font-bold tracking-wider text-[var(--color-primary)]">
                    SELECTED
                  </span>
                )}

                <JarPreview shapeId={shape.id} />

                <h2 className="mt-3 text-lg font-bold">
                  {shape.name}
                </h2>

                <p className="mt-1 text-sm text-[#68715f]">
                  {shape.id === "round"
                    ? "A classic rounded home for your plants."
                    : "A wider space for a layered miniature garden."}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            disabled={isSaving}
            onClick={() => onConfirm?.(selectedShape)}
            className="min-w-52 rounded-lg border-2 border-[var(--color-ink)] bg-[var(--color-primary)] px-8 py-3 text-sm font-bold tracking-wide text-[var(--color-paper-raised)] transition hover:bg-[#405c3d] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? "CREATING..." : "CREATE TERRARIUM"}
          </button>
        </div>
      </section>
    </main>
  );
}
