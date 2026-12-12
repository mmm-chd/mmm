
const WORLD_WIDTH = 1280;
const WORLD_HEIGHT = 720;

export const JAR_SHAPES = {
    wide: {
      id: "wide",
      name: "Wide Glass",
      bounds: {
        left: 320,
        right: 1120,
        top: 175,
        bottom: 590,
      },
      interior: {
        left: 365,
        right: 1075,
        top: 230,
        bottom: 580,
        soilY: 520,
      },
      lid: {
        x: 370,
        y: 180,
        width: 700,
        height: 30,
      },
    },


  horizontal: {
    id: "horizontal",
    name: "Horizontal Terrarium",

    bounds: {
      left: 370,
      right: 1080,
      top: 175,
      bottom: 590,
    },

    interior: {
      left: 420,
      right: 990,
      top: 245,
      bottom: 575,
      soilY: 505,
    },

    lid: {
      x: 1010,
      y: 285,
      width: 55,
      height: 190,
    },
  },
};

function createRandom(seed) {
  let value = Math.abs(Math.floor(seed)) % 2147483647;

  if (value === 0) value = 1;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export function createJarConfig({
  shapeId = "round",
  seed = 20261208,
} = {}) {
  const selected = JAR_SHAPES[shapeId];

  if (!selected) {
    throw new Error(`Unknown jar shape: ${shapeId}`);
  }

  const interior = selected.interior;

  const slotCount = 6;
  const slotSpacing =
    (interior.right - interior.left) / (slotCount + 1);

  const plantSlots = Array.from(
    { length: slotCount },
    (_, index) => ({
      id: `slot-${index}`,
      x: Math.round(interior.left + slotSpacing * (index + 1)),
      y: interior.soilY,
    })
  );

  return {
    id: selected.id,
    seed,
    world: {
      width: 1280,
      height: 720,
    },
    bounds: selected.bounds,
    interior,
    lid: selected.lid,
    plantSlots,
  };
}
