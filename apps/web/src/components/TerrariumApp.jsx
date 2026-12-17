
"use client";

import { useState } from "react";
import { ActivityPanel, PixelTabs } from "@/components/activities/ActivityPanel";
import { AppShell } from "@/components/layout/AppShell";
import { useTerrarium } from "@/store/useTerrarium";
import { TerrariumScene } from "@/components/scene/TerrariumScene";
import { ActivityList } from "@/components/activities/ActivityList";
import { ACTIVITY_TABS, ACTIVITIES } from "@/config/activities";
import { PomodoroPanel } from "@/components/panels/PomodoroPanel";
import { WorkSchedule } from "@/components/panels/WorkSchedule";
import { PomodoroSettings } from "@/components/panels/PomodoroSettings";
import { CollectionScene } from "@/components/scene/CollectionScene";
import { usePomodoro } from "@/hooks/usePomodoro";

export function TerrariumApp() {
  const terrarium = useTerrarium();
  const pomodoro = usePomodoro();

  // Terrarium progression
  const [foliageStep, setFoliageStep] = useState(0);
  const [foundationStep, setFoundationStep] = useState(0);
  const [grassStep, setGrassStep] = useState(0);
  const [fireflyStep, setFireflyStep] = useState(0);
  const [treeStep, setTreeStep] = useState(0);
  const [bambooStep, setBambooStep] = useState(0);
  const [jarShapeIndex, setJarShapeIndex] = useState(0);
  const [lanternStep, setLanternStep] = useState(0);
  const [logStep, setLogStep] = useState(0);
  const [houseStep, setHouseStep] = useState(0);
  const [leafStep, setLeafStep] = useState(0);
  const [flowerStep, setFlowerStep] = useState(0);
  const [glassStep, setGlassStep] = useState(0);

  // Activity state
  const [activeTab, setActiveTab] = useState(ACTIVITY_TABS[0].id);
  const [doneIds, setDoneIds] = useState([]);
  const [activityNotes, setActivityNotes] = useState({});
  const [open, setOpen] = useState(true);

  // Settings state
  const [scheduleOpen, setScheduleOpen] = useState(true);
  const [settingsTab, setSettingsTab] = useState("schedule");

  // Room navigation
  const [showCollection, setShowCollection] = useState(false);

  const toggle = () => setOpen((value) => !value);

  const SETTINGS_TABS = [
    { id: "schedule", label: "WORK HOURS" },
    { id: "pomodoro", label: "POMODORO" },
  ];

  const foundationComplete = foundationStep >= 4;

  const remaining = Math.max(0, ACTIVITIES.length - doneIds.length);

  const canDo = (activityId) => {
    return remaining > 0 && !doneIds.includes(activityId);
  };

  const handleCompleteActivity = (activityId, note) => {
    if (doneIds.includes(activityId)) return;
    if (remaining <= 0) return;

    setDoneIds((current) => [...current, activityId]);

    setActivityNotes((current) => ({
      ...current,
      [activityId]: note,
    }));
  };

  const toggleCollection = () => {
    setShowCollection((current) => !current);
  };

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
      {/* ================================================== */}
      {/* ROOM VIEWPORT */}
      {/* ================================================== */}

      <div className="absolute inset-0 overflow-hidden">
        {/* ================================================== */}
        {/* TERRARIUM ROOM */}
        {/* ================================================== */}

        <div
          className="absolute left-0 top-0 h-full w-full transition-transform duration-700 ease-in-out"
          style={{
            transform: showCollection
              ? "translateX(-100%)"
              : "translateX(0)",
            willChange: "transform",
          }}
        >
          {/* Terrarium scene */}
          <TerrariumScene
            plants={terrarium.plants}
            foundationStep={foundationStep}
            foliageStep={foliageStep}
            grassStep={grassStep}
            fireflyStep={fireflyStep}
            treeStep={treeStep}
            jarShape={terrarium.jarShape}
            bambooStep={bambooStep}
            lanternStep={lanternStep}
            logStep={logStep}
            houseStep={houseStep}
            leafStep={leafStep}
            flowerStep={flowerStep}
            glassStep={glassStep}
          />

          {/* Debug plants */}
          <pre className="absolute left-4 top-4 z-50 max-h-40 overflow-auto bg-black p-3 text-xs text-white">
            {JSON.stringify(terrarium.plants, null, 2)}
          </pre>

          {/* ================================================== */}
          {/* DEBUG CONTROLLERS */}
          {/* ================================================== */}

          <div className="fixed bottom-5 left-1/2 z-50 flex max-h-[70vh] w-[min(92vw,360px)] -translate-x-1/2 flex-col gap-3 overflow-y-auto rounded-xl bg-[#26372c]/95 p-4 text-white shadow-lg">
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

            {/* Fireflies */}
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

            {/* Tree */}
            <div className="flex items-center justify-between gap-5">
              <span className="min-w-24 text-sm">Tree</span>

              <div className="flex items-center gap-3">
                <button
                  onClick={() =>
                    setTreeStep((step) => Math.max(0, step - 1))
                  }
                  disabled={treeStep === 0}
                  className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
                >
                  −
                </button>

                <span className="min-w-8 text-center text-sm">
                  {treeStep}/2
                </span>

                <button
                  onClick={() =>
                    setTreeStep((step) => Math.min(2, step + 1))
                  }
                  disabled={treeStep === 2}
                  className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
                >
                  +
                </button>
              </div>
            </div>

            {/* Bamboo */}
            <div className="flex items-center justify-between gap-5">
              <span className="min-w-24 text-sm">Bamboo</span>

              <div className="flex items-center gap-3">
                <button
                  onClick={() =>
                    setBambooStep((step) => Math.max(0, step - 1))
                  }
                  disabled={bambooStep === 0}
                  className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
                >
                  −
                </button>

                <span className="min-w-8 text-center text-sm">
                  {bambooStep}/2
                </span>

                <button
                  onClick={() =>
                    setBambooStep((step) => Math.min(2, step + 1))
                  }
                  disabled={bambooStep === 2}
                  className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
                >
                  +
                </button>
              </div>
            </div>

            <div className="h-px bg-white/15" />

            {/* Lantern */}
            <div className="flex items-center justify-between gap-5">
              <span className="min-w-24 text-sm">Lantern</span>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setLanternStep(0)}
                  disabled={lanternStep === 0}
                  className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
                >
                  −
                </button>

                <span className="min-w-8 text-center text-sm">
                  {lanternStep}/1
                </span>

                <button
                  onClick={() => setLanternStep(1)}
                  disabled={lanternStep === 1}
                  className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
                >
                  +
                </button>
              </div>
            </div>

            <div className="h-px bg-white/15" />

            {/* Log */}
            <div className="flex items-center justify-between gap-5">
              <span className="min-w-24 text-sm">Log</span>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setLogStep(0)}
                  disabled={logStep === 0}
                  className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
                >
                  −
                </button>

                <span className="min-w-8 text-center text-sm">
                  {logStep}/1
                </span>

                <button
                  onClick={() => setLogStep(1)}
                  disabled={logStep === 1}
                  className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
                >
                  +
                </button>
              </div>
            </div>

            <div className="h-px bg-white/15" />

            {/* House */}
            <div className="flex items-center justify-between gap-5">
              <span className="min-w-24 text-sm">House</span>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setHouseStep(0)}
                  disabled={houseStep === 0}
                  className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
                >
                  −
                </button>

                <span className="min-w-8 text-center text-sm">
                  {houseStep}/1
                </span>

                <button
                  onClick={() => setHouseStep(1)}
                  disabled={houseStep === 1}
                  className="rounded-lg bg-white/15 px-4 py-2 disabled:opacity-30"
                >
                  +
                </button>
              </div>
            </div>

            {/* Leaf */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">Leaf</span>

              <div className="flex items-center gap-2">
                {[0, 1].map((step) => (
                  <button
                    key={step}
                    onClick={() => setLeafStep(step)}
                    className={`rounded px-3 py-1 text-xs ${
                      leafStep === step
                        ? "bg-green-700 text-white"
                        : "bg-stone-200 text-stone-700"
                    }`}
                  >
                    {step}
                  </button>
                ))}
              </div>
            </div>

            {/* Flowers */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">Flowers</span>

              <div className="flex items-center gap-2">
                {[0, 1].map((step) => (
                  <button
                    key={step}
                    onClick={() => setFlowerStep(step)}
                    className={`rounded px-3 py-1 text-xs ${
                      flowerStep === step
                        ? "bg-green-700 text-white"
                        : "bg-stone-200 text-stone-700"
                    }`}
                  >
                    {step}
                  </button>
                ))}
              </div>
            </div>

            {/* Glass */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">Glass</span>

              <div className="flex items-center gap-2">
                {[0, 1, 2].map((step) => (
                  <button
                    key={step}
                    onClick={() => setGlassStep(step)}
                    className={`rounded px-3 py-1 text-xs ${
                      glassStep === step
                        ? "bg-green-700 text-white"
                        : "bg-stone-200 text-stone-700"
                    }`}
                  >
                    {step}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================================================== */}
        {/* COLLECTION ROOM */}
        {/* ================================================== */}

        <div
          className="absolute left-0 top-0 h-full w-full transition-transform duration-700 ease-in-out"
          style={{
            transform: showCollection
              ? "translateX(0)"
              : "translateX(100%)",
            willChange: "transform",
          }}
        >
          <CollectionScene />
        </div>
      </div>

      {/* ================================================== */}
      {/* ROOM NAVIGATION BUTTON */}
      {/* Always visible */}
      {/* ================================================== */}

      <button
        type="button"
        onClick={toggleCollection}
        className="fixed bottom-5 right-5 z-[120] flex items-center gap-2 px-4 py-3 text-xs font-bold tracking-wider text-[#f6ead0] transition-transform hover:-translate-y-1 active:translate-y-1"
        style={{
          fontFamily: "var(--font-pixel, ui-monospace, monospace)",
          backgroundColor: "#68452c",
          boxShadow:
            "0 -4px 0 #2a1a14, 0 4px 0 #2a1a14, -4px 0 0 #2a1a14, 4px 0 0 #2a1a14, inset 4px 4px 0 #a77a4d, inset -4px -4px 0 #49301f",
        }}
      >
        <span className="text-base">
          {showCollection ? "◀" : "▦"}
        </span>

        <span>
          {showCollection ? "BACK" : "COLLECTION"}
        </span>
      </button>

      {/* ================================================== */}
      {/* TERRARIUM UI PANELS */}
      {/* Hidden while visiting Collection Room */}
      {/* ================================================== */}

      {!showCollection && (
        <>
          {/* Pomodoro */}
          <div className="fixed inset-0 z-[100] pointer-events-none">
            <div className="pointer-events-auto">
              <PomodoroPanel pomodoro={pomodoro} />
            </div>
          </div>

          {/* Activity Panel */}
          <ActivityPanel
            open={open}
            onToggle={toggle}
            tabs={
              <PixelTabs
                tabs={ACTIVITY_TABS}
                value={activeTab}
                onChange={setActiveTab}
              />
            }
          >
            <ActivityList
              activeTab={activeTab}
              doneIds={doneIds}
              canDo={canDo}
              onComplete={handleCompleteActivity}
            />
          </ActivityPanel>

          {/* Settings Panel */}
          <ActivityPanel
            open={scheduleOpen}
            onToggle={() => setScheduleOpen((value) => !value)}
            title="Settings"
            side="left"
            tabs={
              <PixelTabs
                tabs={SETTINGS_TABS}
                value={settingsTab}
                onChange={setSettingsTab}
              />
            }
          >
            {settingsTab === "schedule" ? (
              <WorkSchedule pomodoro={pomodoro} />
            ) : (
              <PomodoroSettings pomodoro={pomodoro} />
            )}
          </ActivityPanel>
        </>
      )}
    </AppShell>
  );
}
