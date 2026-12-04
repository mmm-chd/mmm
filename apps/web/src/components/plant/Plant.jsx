import { DummySprite } from "@/components/plant/dummy-sprites";
import { GRID, clampStage, describePlant } from "@/components/plant/sprite-contract";

/**
 * @param {Object} props
 * @param {import("@/domain/types").Species} props.species
 * @param {number} props.stage     0..3
 * @param {number} [props.scale]   whole-number zoom, size = 32 * scale px
 * @param {boolean} [props.animate]
 * @param {number} [props.delay]   idle animation offset in seconds
 * @param {string} [props.className]
 */
export function Plant({ species, stage, scale = 3, animate = false, delay = 0, className = "" }) {
  const safeStage = clampStage(stage);
  const px = GRID * Math.max(1, Math.round(scale));
  const classes = ["plant", animate ? "plant--animate" : "", className].filter(Boolean).join(" ");

  return (
    <DummySprite
      species={species}
      stage={safeStage}
      className={classes}
      style={{ width: px, height: px, "--idle-delay": `${delay}s` }}
      title={describePlant(species, safeStage)}
    />
  );
}