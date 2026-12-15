
"use client";

const COLORS = {
  o: "#344c35", // outline
  d: "#456b3c", // shadow
  m: "#75a653", // base
  l: "#a5c978", // light
  h: "#d5e9a5", // highlight
  s: "#718e49", // stem
};

const FRAMES = {
  seed: [
    "...............",
    "...............",
    "...............",
    "...............",
    "...............",
    "...............",
    "...............",
    ".......o.......",
    "......odo......",
    "......omd......",
    ".......o.......",
    "...............",
    "...............",
    "...............",
    "...............",
  ],

  sprout: [
    "...............",
    "...............",
    "...............",
    "...............",
    ".......o.......",
    ".......m.......",
    ".......l.......",
    ".......o.......",
    "......odo......",
    "......omd......",
    ".......o.......",
    ".......s.......",
    ".......s.......",
    "......odo......",
    "...............",
  ],

  bud: [
    "...............",
    "...............",
    "...............",
    ".......o.......",
    "......olo......",
    "......omm......",
    ".......om.......",
    ".......o.......",
    "......odo......",
    "......omd......",
    ".......o.......",
    ".......s.......",
    "......sos......",
    "......odo......",
    "...............",
  ],

  bloom: [
    "...............",
    "...oo.....oo...",
    "..olmo...omlo..",
    ".odmmo...ommd.",
    "..ommdo.odmmo..",
    "...oodo.odoo...",
    ".....o...o.....",
    "......ooo......",
    ".......o.......",
    ".......o.......",
    "......oso......",
    ".....osso......",
    "......sso......",
    ".....oddo......",
    "....odmmdo.....",
  ],
};

export function BreathingSprout({ stage = "bloom" }) {
  const sprite = FRAMES[stage] || FRAMES.bloom;

  return (
    <div
      role="img"
      aria-label="A growing pixel-art sprout"
      className="relative flex items-center justify-center"
    >
      <div className="absolute h-28 w-28 rounded-full bg-[#a5c978]/10 blur-2xl" />

      <div
        className="relative grid grid-cols-[repeat(15,6px)]"
        style={{ imageRendering: "pixelated" }}
      >
        {sprite.flatMap((row, y) =>
          [...row].map((pixel, x) => (
            <span
              key={`${stage}-${x}-${y}`}
              className="h-[6px] w-[6px]"
              style={{
                backgroundColor: COLORS[pixel] || "transparent",
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}
