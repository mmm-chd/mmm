
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { useTerrarium } from "@/store/useTerrarium";
import { TerrariumScene } from "@/components/scene/TerrariumScene";

const JAR_SHAPES = ["wide", "horizontal"];

export function TerrariumApp() {
  const terrarium = useTerrarium();

  const [foundationStep, setFoundationStep] = useState(0);
  const [jarShapeIndex, setJarShapeIndex] = useState(0);

  const selectedJarShape = JAR_SHAPES[jarShapeIndex];

  if (!terrarium.hydrated) {
    return (
      <AppShell>
        <p role="status" className="text-center text-sm">
          Loading...
        </p>
      </AppShell>
    );
  }

  return (
    <AppShell isDemo={terrarium.isDemo}>
      {/* Debug plants */}
      <pre className="absolute left-4 top-4 z-50 bg-black p-3 text-xs text-white">
        {JSON.stringify(terrarium.plants, null, 2)}
      </pre>

      {/* Terrarium Scene */}
      <TerrariumScene
        plants={terrarium.plants}
        foundationStep={foundationStep}
        jarShape={selectedJarShape}
        jarSeed={20261208}
      />

      {/* Debug Controllers */}
      <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 flex-col gap-2 rounded-xl bg-[#26372c]/95 p-3 text-white shadow-lg">

        {/* Foundation */}
        <div className="flex items-center justify-between gap-5">
          <span className="min-w-24 text-sm">Foundation</span>

          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                setFoundationStep((step) => Math.max(0, step - 1))
              }
              disabled={foundationStep === 0}
              className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
            >
              −
            </button>

            <span className="min-w-8 text-center text-sm">
              {foundationStep}/4
            </span>

            <button
              onClick={() =>
                setFoundationStep((step) => Math.min(4, step + 1))
              }
              disabled={foundationStep === 4}
              className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
            >
              +
            </button>
          </div>
        </div>

        <div className="h-px bg-white/15" />

        {/* Jar Shape */}
        <div className="flex items-center justify-between gap-5">
          <span className="min-w-24 text-sm">Jar Shape</span>

          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                setJarShapeIndex((index) => Math.max(0, index - 1))
              }
              disabled={jarShapeIndex === 0}
              className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
            >
              −
            </button>

            <span className="min-w-28 text-center text-sm">
              {selectedJarShape === "round" ? "Round" : "Horizontal"}
            </span>

            <button
              onClick={() =>
                setJarShapeIndex((index) =>
                  Math.min(JAR_SHAPES.length - 1, index + 1)
                )
              }
              disabled={jarShapeIndex === JAR_SHAPES.length - 1}
              className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
