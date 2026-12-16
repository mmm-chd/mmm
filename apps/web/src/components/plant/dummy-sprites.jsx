import { PART_CLASS, PART_ORDER, GRID } from "@/components/plant/sprite-contract";
import { cssColor, shapesFor } from "@/components/plant/dummy-shapes";

/**
 * Placeholder sprite drawn from simple rectangles.
 * Real SVG sprites later must follow the same contract: viewBox, part classes, CSS-variable colors.
 */
export function DummySprite({ species, stage, className, style, title }) {
  const shapes = shapesFor(species, stage);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${GRID} ${GRID}`}
      className={className}
      style={style}
      shapeRendering="crispEdges"
      role="img"
      aria-label={title}
    >
      {PART_ORDER.map((part) => {
        const items = shapes.filter((shape) => shape.part === part);
        if (items.length === 0) return null;

        return (
          <g key={part} className={PART_CLASS[part]}>
            {items.map((shape, index) => (
              <rect
                key={index}
                x={shape.x}
                y={shape.y}
                width={shape.w}
                height={shape.h}
                fill={cssColor(shape.color)}
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
}