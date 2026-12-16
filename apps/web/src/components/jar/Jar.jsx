import { buildSlots, idleDelay } from "@/components/jar/jar-layout";
import { Plant } from "@/components/plant/Plant";
import { GRID } from "@/components/plant/sprite-contract";
import { formatMonth } from "@/domain/format";

const INK_BORDER = "border-[color:var(--color-ink,#2b2d42)]";

/**
 * @typedef {import("@/domain/types").Plant & { stage: number }} PlantWithStage
 */

/**
 * @param {Object} props
 * @param {string} props.month                 "YYYY-MM"
 * @param {PlantWithStage[]} props.plants
 * @param {number} [props.scale]               whole-number zoom for each plant
 * @param {boolean} [props.animate]
 */
export function Jar({ month, plants, scale = 2, animate = true }) {
  const cell = GRID * Math.max(1, Math.round(scale));
  const slots = buildSlots(plants);
  const label = formatMonth(month);

  return (
    <section aria-label={`Terrarium ${label}`} className="mx-auto w-fit">
      <div
        aria-hidden="true"
        className={`mx-auto h-3 w-2/5 border-4 border-b-0 ${INK_BORDER} bg-[color:var(--color-lid,#b08968)]`}
      />
      <ul
        className={`grid grid-cols-4 gap-1 border-4 ${INK_BORDER} bg-[color:var(--color-glass,#cfe8f0)] p-2 shadow-[4px_4px_0_0_var(--color-ink,#2b2d42)]`}
      >
        {slots.map((plant, index) => (
          <li
            key={index}
            style={{ width: cell, height: cell }}
            className="flex items-end justify-center"
            aria-hidden={plant ? undefined : "true"}
          >
            {plant ? (
              <Plant
                species={plant.species}
                stage={plant.stage}
                scale={scale}
                animate={animate}
                delay={idleDelay(index)}
              />
            ) : (
              <span className="mb-1 block h-1 w-8 bg-[color:var(--color-soil,#6b4a2f)] opacity-30" />
            )}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-center text-sm">{label}</p>
    </section>
  );
}