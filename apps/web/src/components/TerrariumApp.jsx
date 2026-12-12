
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { useTerrarium } from "@/store/useTerrarium";
import { TerrariumScene } from "@/components/scene/TerrariumScene";

const JAR_SHAPES = ["wide", "horizontal"];

export function TerrariumApp() {
  const terrarium = useTerrarium();
  const [foliageStep, setFoliageStep] = useState(0);
  const [foundationStep, setFoundationStep] = useState(0);
  const [grassStep, setGrassStep] = useState(0);
  const [fireflyStep, setFireflyStep] = useState(0);
  const [jarShapeIndex, setJarShapeIndex] = useState(0);

  const selectedJarShape = JAR_SHAPES[jarShapeIndex];
  const foundationComplete = foundationStep >= 4;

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
      <pre className="absolute left-4 top-4 z-50 max-h-40 overflow-auto bg-black p-3 text-xs text-white">
        {JSON.stringify(terrarium.plants, null, 2)}
      </pre>

      {/* Terrarium Scene */}
      <TerrariumScene
        plants={terrarium.plants}
        foundationStep={foundationStep}
        foliageStep={foliageStep}
        grassStep={grassStep}
        fireflyStep={fireflyStep}
        jarShape={terrarium.jarShape}
      />

      {/* Debug Controllers */}
      <div className="fixed bottom-5 left-1/2 z-50 flex max-h-[70vh] -translate-x-1/2 flex-col gap-3 overflow-y-auto rounded-xl bg-[#26372c]/95 p-4 text-white shadow-lg">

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

        {/* Grass */}
        <div
          className={`flex flex-col gap-2 ${
            !foundationComplete ? "opacity-40" : ""
          }`}
        >
          <div className="flex items-center justify-between gap-5">
            <span className="min-w-24 text-sm">Grass</span>

            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  setGrassStep((step) => Math.max(0, step - 1))
                }
                disabled={!foundationComplete || grassStep === 0}
                className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
              >
                −
              </button>

              <span className="min-w-8 text-center text-sm">
                {grassStep}/2
              </span>

              <button
                onClick={() =>
                  setGrassStep((step) => Math.min(2, step + 1))
                }
                disabled={!foundationComplete || grassStep === 2}
                className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
              >
                +
              </button>
            </div>
          </div>

          {!foundationComplete && (
            <p className="text-right text-xs text-white/50">
              Complete Foundation to unlock
            </p>
          )}
        </div>

        <div className="h-px bg-white/15" />

        {/* Fireflies - tetap independen */}
        <div className="flex items-center justify-between gap-5">
          <span className="min-w-24 text-sm">Fireflies</span>

          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                setFireflyStep((step) => Math.max(0, step - 1))
              }
              disabled={fireflyStep === 0}
              className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
            >
              −
            </button>

            <span className="min-w-8 text-center text-sm">
              {fireflyStep}/1
            </span>

            <button
              onClick={() =>
                setFireflyStep((step) => Math.min(1, step + 1))
              }
              disabled={fireflyStep === 1}
              className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
            >
              +
            </button>
          </div>
        </div>

        <div className="h-px bg-white/15" />

        {/* Jar Shape */}
        {/* <div className="flex items-center justify-between gap-5">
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
              {selectedJarShape === "wide" ? "Wide" : "Horizontal"}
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
        </div> */}
      </div>
      <div>
        <p>Foliage</p>

        <button onClick={() => setFoliageStep(0)}>
          0/1
        </button>

        <button onClick={() => setFoliageStep(1)}>
          1/1
        </button>
      </div>
    </AppShell>
  );
}
