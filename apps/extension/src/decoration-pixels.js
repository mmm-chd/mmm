export const LEAF_VARIANTS = [
  [
    "..1..",
    ".111.",
    "11111",
    ".121.",
    "..1..",
    "..1.."
  ],
  [
    "..11...",
    ".1111..",
    "111211.",
    ".1111..",
    "..11...",
    "..1...."
  ],
  [
    "..1..",
    ".121.",
    "11211",
    ".111.",
    "..1..",
    "..1.."
  ]
];
export const LEAF = LEAF_VARIANTS[0];
export const FLOWER = [
  ".11.11.",
  "1112111",
  ".11211.",
  "1112111",
  ".11.11."
];
export const GRASS = [
  "1.1.1",
  "11111",
  ".111.",
  "..1.."
];
export const MUSHROOM = [
  ".111.",
  "11111",
  ".121.",
  "..2..",
  "..2..",
  "..2.."
];
export const PEBBLE = [
  ".121.",
  "11111",
  ".111."
];
export const SPARKLE = [
  ".1.",
  "121",
  ".1."
];
export const CAT = [
  "...##....##...",
  "..####..####..",
  "..#n##..##n#..",
  "..##########..",
  "..##e####e##..",
  "..##########..",
  "..####nn####..",
  "...########...",
  "...########...",
  ".#.########...",
  "###########...",
  "##.########...",
  "#..########...",
  "#..##.##.##...",
  "##.###..###..."
];

export const LEAF_COLORS = [0x6e956b, 0x9db094, 0x607c5a];
export const LEAF_HIGHLIGHTS = [0xb3c9a8, 0xc9d8bf, 0x8fa987];
export const FLOWER_COLORS = [0xd8c9a8, 0xc9a7a0];
export const FLOWER_CENTER = 0xf5f5ed;
export const CAT_PALETTE = {
  "#": 0x263329,
  h: 0x3f4f3c,
  e: 0x9cc44a,
  n: 0xd8a7a0
};
export const VINE_PALETTE = { 1: 0x5f7a59 };
export const ACCENT_PALETTES = {
  grass: { 1: 0x7c9a73 },
  mushroom: { 1: 0xc9a7a0, 2: 0xd8c9a8 },
  pebble: { 1: 0xa7ad9b, 2: 0x8f9685 },
  sparkle: { 1: 0xd8c9a8, 2: 0xf0e2b8 }
};

const ACCENT_SHAPES = {
  grass: GRASS,
  mushroom: MUSHROOM,
  pebble: PEBBLE,
  sparkle: SPARKLE
};

// One unit of the decoration grid is 1/72 of the circle diameter.
export const SILHOUETTE_SIZE = 72;

// Stepped circle in the same 100-unit space as the decoration: boundary cells
// become the outline, everything inside stays cream.
export function silhouetteCells(cells = SILHOUETTE_SIZE) {
  const step = 100 / cells;
  const inside = (x, y) => {
    const dx = (x + 0.5) * step - 50;
    const dy = (y + 0.5) * step - 50;

    return dx * dx + dy * dy <= 2500;
  };
  const fill = [];
  const outline = [];

  for (let y = 0; y < cells; y += 1) {
    for (let x = 0; x < cells; x += 1) {
      if (!inside(x, y)) continue;

      const edge =
        !inside(x - 1, y) ||
        !inside(x + 1, y) ||
        !inside(x, y - 1) ||
        !inside(x, y + 1);

      (edge ? outline : fill).push({ x: x * step, y: y * step });
    }
  }

  return { fill, outline, step };
}

export function patternCells(rows, offsetY = 0, offsetX = 0) {
  const width = rows[0].length;
  const left = -Math.floor(width / 2) + offsetX;
  const cells = [];

  rows.forEach((row, y) => {
    [...row].forEach((tone, x) => {
      if (tone === ".") return;

      cells.push({ x: left + x, y: offsetY + y, tone });
    });
  });

  return cells;
}

function ringCells(radius, count) {
  const cells = [];

  for (let index = 0; index < count; index += 1) {
    const angle = (index / count) * Math.PI * 2;

    cells.push({
      x: Math.cos(angle) * radius - 0.5,
      y: Math.sin(angle) * radius - 0.5,
      tone: "1"
    });
  }

  return cells;
}

// Full wreath; the gap around 126-150° is reserved for the cat.
const LEAF_ANGLES = Array.from(
  { length: 32 },
  (_, index) => -24 + index * 11.25
).filter((degrees) => degrees < 126 || degrees > 150);

const ACCENT_SPECS = [
  { type: "sparkle", degrees: 15.4, minDiameter: 200, alpha: 0.85, twinkle: true },
  { type: "grass", degrees: 37.9, minDiameter: 200, alpha: 0.9 },
  { type: "mushroom", degrees: 60.4, minDiameter: 260, alpha: 1 },
  { type: "sparkle", degrees: 82.9, minDiameter: 200, alpha: 0.8, twinkle: true },
  { type: "pebble", degrees: 105.4, minDiameter: 260, alpha: 0.8 },
  { type: "grass", degrees: 184.1, minDiameter: 200, alpha: 0.85 },
  { type: "sparkle", degrees: 206.6, minDiameter: 200, alpha: 0.8, twinkle: true },
  { type: "mushroom", degrees: 229.1, minDiameter: 260, alpha: 1 },
  { type: "grass", degrees: 262.9, minDiameter: 200, alpha: 0.85 },
  { type: "pebble", degrees: 296.6, minDiameter: 260, alpha: 0.8 },
  { type: "sparkle", degrees: 319.1, minDiameter: 200, alpha: 0.85, twinkle: true }
];

export function ringLayout() {
  return {
    vine: {
      cells: ringCells(43.4, 220)
    },
    leaves: LEAF_ANGLES.map((degrees, index) => ({
      angle: (degrees * Math.PI) / 180,
      alpha: index % 3 === 0 ? 0.95 : 0.72,
      colorIndex: index % 3,
      cells: patternCells(
        LEAF_VARIANTS[(index + Math.floor(index / 4)) % LEAF_VARIANTS.length],
        -49
      )
    })),
    flowers: [20, 76, 160, 214, 270, 326].map((angle, index) => ({
      angle: (angle * Math.PI) / 180,
      colorIndex: index % 2,
      cells: patternCells(FLOWER, -48)
    })),
    accents: ACCENT_SPECS.map((spec, index) => ({
      type: spec.type,
      angle: (spec.degrees * Math.PI) / 180,
      alpha: spec.alpha,
      minDiameter: spec.minDiameter,
      twinkle: spec.twinkle === true,
      phase: index * 1.3,
      cells: patternCells(
        ACCENT_SHAPES[spec.type],
        spec.type === "mushroom" ? -49 : -48
      )
    })),
    cat: {
      // Coordinates are relative to the ring center (50, 50).
      x: -29,
      y: 18,
      cells: patternCells(CAT)
    }
  };
}
