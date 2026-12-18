"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  ActivityPanel,
  PixelTabs,
} from "@/components/activities/ActivityPanel";
import { SceneDevPanel } from "@/components/dev/SceneDevPanel";
import { AppShell } from "@/components/layout/AppShell";
import { useTerrariumWorld } from "@/hooks/useTerrariumWorld";
import { TerrariumScene } from "@/components/scene/TerrariumScene";
import { ActivityList } from "@/components/activities/ActivityList";
import { ACTIVITY_TABS } from "@/config/activities";
import { PomodoroPanel } from "@/components/panels/PomodoroPanel";
import { WorkSchedule } from "@/components/panels/WorkSchedule";
import { PomodoroSettings } from "@/components/panels/PomodoroSettings";
import { CollectionScene } from "@/components/scene/CollectionScene";
import { usePomodoro } from "@/hooks/usePomodoro";
import { GrowthLoading } from "@/components/loading/GrowthLoading";

const SETTINGS_TABS = [
  { id: "schedule", label: "WORK HOURS" },
  { id: "pomodoro", label: "POMODORO" },
];

export function TerrariumApp() {
  const { logout } = useAuth();
  const world = useTerrariumWorld();
  const pomodoro = usePomodoro();
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  // Activity state
  const [activeTab, setActiveTab] = useState(ACTIVITY_TABS[0].id);
  const [open, setOpen] = useState(false);

  // Settings state
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState("schedule");

  // Room navigation
  const [showCollection, setShowCollection] = useState(false);

  // Development scene overrides
  const [debug, setDebug] = useState(false);
  const [sceneOverrides, setSceneOverrides] = useState({});

  useEffect(() => {
    const enabled =
      process.env.NODE_ENV !== "production" &&
      new URLSearchParams(window.location.search).get("debug") === "1";

    setDebug(enabled);
  }, []);

  const toggle = () => setOpen((value) => !value);

  const canDo = (activityId) =>
    world.completingActivityId === null &&
    world.assignedActivityIds.includes(activityId) &&
    !world.doneIds.includes(activityId);

  const handleCompleteActivity = (activityId) => {
    world.completeActivity(activityId);
  };

  const handleGlassCleared = () => {
    if (world.completingActivityId) return;
    if (!world.assignedActivityIds.includes("clean-fog")) return;
    if (world.doneIds.includes("clean-fog")) return;

    world.completeActivity("clean-fog");
  };

  const toggleCollection = () => {
    setShowCollection((current) => !current);
  };

  if (world.loading) {
    return (
      <AppShell>
        <div
          role="status"
          className="flex min-h-screen items-center justify-center bg-[var(--color-paper)] px-6 text-[var(--color-ink)]"
        >
          <p
            className="text-center text-sm"
            style={{ fontFamily: "var(--font-pixel, ui-monospace, monospace)" }}
          >
            GROWING YOUR LITTLE WORLD...
          </p>
        </div>
      </AppShell>
    );
  }

  if (world.error) {
    return (
      <AppShell>
        <div
          role="alert"
          className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[var(--color-paper)] px-6 text-center text-[var(--color-ink)]"
        >
          <p
            className="text-sm"
            style={{ fontFamily: "var(--font-pixel, ui-monospace, monospace)" }}
          >
            {world.error}
          </p>
          <button
            type="button"
            onClick={world.retry}
            className="rounded-lg bg-[var(--color-primary)] px-5 py-3 text-sm text-[#edf1e8] transition hover:bg-[var(--color-ink)]"
          >
            Try again
          </button>
        </div>
      </AppShell>
    );
  }

  const view = world.view;
  const sceneView = debug ? { ...view, ...sceneOverrides } : view;

  return (
    <AppShell>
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
            transform: showCollection ? "translateX(-100%)" : "translateX(0)",
            willChange: "transform",
          }}
        >
          {/* Terrarium scene */}
          <TerrariumScene
            plants={sceneView.plants}
            foundationStep={sceneView.foundationStep}
            foliageStep={sceneView.foliageStep}
            grassStep={sceneView.grassStep}
            fireflyStep={sceneView.fireflyStep}
            treeStep={sceneView.treeStep}
            jarShape="wide"
            bambooStep={sceneView.bambooStep}
            lanternStep={sceneView.lanternStep}
            logStep={sceneView.logStep}
            houseStep={sceneView.houseStep}
            leafStep={sceneView.leafStep}
            flowerStep={sceneView.flowerStep}
            glassStep={sceneView.glassStep}
            onGlassCleared={handleGlassCleared}
          />
        </div>

        {/* ================================================== */}
        {/* COLLECTION ROOM */}
        {/* ================================================== */}

        <div
          className="absolute left-0 top-0 h-full w-full transition-transform duration-700 ease-in-out"
          style={{
            transform: showCollection ? "translateX(0)" : "translateX(100%)",
            willChange: "transform",
          }}
        >
          <CollectionScene
            archive={world.archive}
            biomes={world.biomes}
            collection={world.collection}
          />
        </div>
      </div>

      {world.supportError && (
        <div
          role="alert"
          className="fixed left-1/2 top-4 z-[130] flex -translate-x-1/2 items-center gap-3 border-2 border-[#60432f] bg-[#e4d3a7] px-4 py-2 shadow-[4px_4px_0_#60432f]"
        >
          <span
            className="text-[10px] font-bold text-[var(--color-wood-dark)]"
            style={{ fontFamily: "var(--font-pixel, ui-monospace, monospace)" }}
          >
            {world.supportError}
          </span>
          <button
            type="button"
            onClick={world.retry}
            className="border border-[#60432f] bg-[var(--color-wood)] px-2 py-1 text-[10px] font-bold text-[var(--color-paper-raised)] transition hover:bg-[#a56f3e]"
          >
            RETRY
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={toggleCollection}
        className="fixed bottom-5 right-5 z-[120] flex items-center gap-2 px-4 py-3 text-xs font-bold tracking-wider text-[var(--color-paper-raised)] transition-transform hover:-translate-y-1 active:translate-y-1"
        style={{
          fontFamily: "var(--font-pixel, ui-monospace, monospace)",
          backgroundColor: "#68452c",
          boxShadow:
            "0 -4px 0 var(--color-ink), 0 4px 0 var(--color-ink), -4px 0 0 var(--color-ink), 4px 0 0 var(--color-ink), inset 4px 4px 0 #a77a4d, inset -4px -4px 0 #49301f",
        }}
      >
        <span className="text-base">{showCollection ? "◀" : "▦"}</span>

        <span>{showCollection ? "BACK" : "COLLECTION"}</span>
      </button>

      <button
        type="button"
        onClick={() => setLogoutDialogOpen(true)}
        className="fixed right-5 top-5 z-[130] flex items-center gap-2 px-4 py-3 text-xs font-bold tracking-wider text-[var(--color-paper-raised)] transition-transform hover:-translate-y-1 active:translate-y-1"
        style={{
          fontFamily: "var(--font-pixel, ui-monospace, monospace)",
          backgroundColor: "#68452c",
          boxShadow:
            "0 -4px 0 var(--color-ink), 0 4px 0 var(--color-ink), -4px 0 0 var(--color-ink), 4px 0 0 var(--color-ink), inset 4px 4px 0 #a77a4d, inset -4px -4px 0 #49301f",
        }}
      >
        <span className="text-base">↪</span>
        <span>LOGOUT</span>
      </button>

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
              assignedIds={world.assignedActivityIds}
              sessionLoading={world.sessionLoading}
              sessionError={world.sessionError}
              actionError={world.actionError}
              doneIds={world.doneIds}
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

      {debug && (
        <SceneDevPanel
          view={view}
          overrides={sceneOverrides}
          assignedActivityIds={world.assignedActivityIds}
          doneIds={world.doneIds}
          onChange={(key, value) =>
            setSceneOverrides((current) => ({ ...current, [key]: value }))
          }
          onReset={() => setSceneOverrides({})}
        />
      )}

      {logoutDialogOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#1c241c]/65 p-5"
          onClick={() => setLogoutDialogOpen(false)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            aria-describedby="logout-description"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[360px] border-[4px] border-[#2b1a12] bg-[#8a5330] p-[5px] shadow-[6px_6px_0_#2b1a12]"
          >
            <div className="border-[3px] border-[#2b1a12] bg-[#e8c690] p-5 text-center">
              <div className="mb-4 text-3xl">🚪</div>

              <h2
                id="logout-title"
                className="font-pixel text-[15px] font-bold uppercase text-[#3d2519]"
              >
                Leaving already?
              </h2>

              <p
                id="logout-description"
                className="mt-3 text-xs leading-6 text-[#68452c]"
              >
                Are you sure you want to log out from your little world?
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setLogoutDialogOpen(false)}
                  className="font-pixel flex-1 border-[3px] border-[#2b1a12] bg-[#a6683c] px-3 py-3 text-[10px] font-bold text-[#fff3d0] shadow-[0_3px_0_#2b1a12] active:translate-y-[3px] active:shadow-none"
                >
                  CANCEL
                </button>

                <button
                  type="button"
                  onClick={logout}
                  className="font-pixel flex-1 border-[3px] border-[#2b1a12] bg-[#d77b4b] px-3 py-3 text-[10px] font-bold text-[#fff3d0] shadow-[0_3px_0_#2b1a12] active:translate-y-[3px] active:shadow-none"
                >
                  LOG OUT
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {world.completingActivityId !== null && <GrowthLoading />}
    </AppShell>
  );
}
