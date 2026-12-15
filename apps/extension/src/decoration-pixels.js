export const LEAF = [
  ".111.",
  "11111",
  "11111",
  ".111.",
  "..1.."
];
export const FLOWER = [
  ".1.1.",
  "11111",
  ".121.",
  "11111",
  ".1.1."
];
export const CAT_HEAD = [
  ".........#.#.",
  "........###..",
  ".....#####e#."
];
export const CAT_BODY = [
  "..##########n",
  ".############",
  "..#..#..#...."
];
export const CAT_TAIL = [
  "#...",
  "##..",
  ".##.",
  "..#.",
  "..#."
];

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

// Denser at upper-left and right, sparser at top and bottom center.
const LEAF_ANGLES = [
  -24, -12, 0, 12, 36, 50, 64, 78, 102, 105, 115, 125, 147, 157, 175, 187,
  252, 288, 300, 324
];

export function ringLayout() {
  // Screen coordinates are y-down, so 135° is the lower-left arc.
  const catAngle = (135 * Math.PI) / 180;

  return {
    leaves: LEAF_ANGLES.map((degrees, index) => ({
      angle: (degrees * Math.PI) / 180,
      alpha: index % 3 === 0 ? 0.85 : 0.55,
      colorIndex: index % 3,
      cells: patternCells(LEAF, -49)
    })),
    flowers: [60, 160, 240, 320].map((angle, index) => ({
      angle: (angle * Math.PI) / 180,
      colorIndex: index % 2,
      cells: patternCells(FLOWER, -48)
    })),
    cat: {
      angle: catAngle,
      radius: 46.5,
      rotation: catAngle + Math.PI / 2,
      headCells: patternCells(CAT_HEAD, -3),
      bodyCells: patternCells(CAT_BODY, 0),
      tailCells: patternCells(CAT_TAIL, -2, -6)
    }
  };
}
