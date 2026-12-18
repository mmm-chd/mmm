"use client";

const CONTROLS = [
  { key: "foundationStep", label: "Foundation", max: 4 },
  { key: "grassStep", label: "Grass", max: 2 },
  { key: "fireflyStep", label: "Fireflies", max: 1 },
  { key: "treeStep", label: "Tree", max: 2 },
  { key: "bambooStep", label: "Bamboo", max: 2 },
  { key: "lanternStep", label: "Lantern", max: 1 },
  { key: "logStep", label: "Log", max: 1 },
  { key: "houseStep", label: "House", max: 1 },
  { key: "leafStep", label: "Leaf", max: 1 },
  { key: "flowerStep", label: "Flowers", max: 1 },
  { key: "glassStep", label: "Glass fog", max: 2 },
];

const MONO = { fontFamily: "var(--font-pixel, ui-monospace, monospace)" };

export function SceneDevPanel({
  view,
  overrides,
  assignedActivityIds,
  doneIds,
  onChange,
  onReset,
}) {
  return (
    <details
      open
      className="fixed bottom-4 left-4 z-[140] max-h-[70vh] w-[280px] overflow-y-auto border-2 border-dashed border-[#2a1a14] bg-[#f0dfb8]/95 p-3 text-[#3a2418] shadow-[4px_4px_0_#2a1a14]"
      style={MONO}
    >
      <summary className="cursor-pointer text-xs font-bold">
        SCENE DEBUG · ?debug=1
      </summary>

      <div className="mt-3 space-y-2">
        {CONTROLS.map(({ key, label, max }) => {
          const value = overrides[key] ?? view[key] ?? 0;

          return (
            <label key={key} className="block text-[10px]">
              <span className="flex items-center justify-between gap-2">
                <span>{label}</span>
                <strong>{value}</strong>
              </span>
              <input
                type="range"
                min={0}
                max={max}
                step={1}
                value={value}
                onChange={(event) => onChange(key, Number(event.target.value))}
                className="mt-1 w-full accent-[#6d4a2a]"
              />
            </label>
          );
        })}
      </div>

      <div className="mt-3 border-t border-[#60432f]/30 pt-2 text-[9px] leading-relaxed">
        <p>formationStep: {view.formationStep ?? 0}</p>
        <p>assigned: {assignedActivityIds.join(", ") || "-"}</p>
        <p>done: {doneIds.join(", ") || "-"}</p>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-3 w-full border border-[#60432f] bg-[#b9824e] px-3 py-2 text-[10px] font-bold text-[#fff0ce] transition hover:bg-[#a56f3e]"
      >
        RESET OVERRIDES
      </button>
    </details>
  );
}
