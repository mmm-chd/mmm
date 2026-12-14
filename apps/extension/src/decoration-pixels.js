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
export const CAT_BODY = [
  ".........#.#.",
  "........###..",
  ".....#####e#.",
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

export function ringLayout() {
  const catAngle = (225 * Math.PI) / 180;

  return {
    leaves: Array.from({ length: 20 }, (_, index) => ({
      angle: (index * Math.PI * 2) / 20,
      alpha: index % 3 === 0 ? 0.85 : 0.55,
      colorIndex: index % 3,
      cells: patternCells(LEAF, -49)
    })),
    flowers: [45, 135, 225, 315].map((angle, index) => ({
      angle: (angle * Math.PI) / 180,
      colorIndex: index % 2,
      cells: patternCells(FLOWER, -48)
    })),
    cat: {
      angle: catAngle,
      radius: 46.5,
      rotation: catAngle + Math.PI / 2,
      bodyCells: patternCells(CAT_BODY, -3),
      tailCells: patternCells(CAT_TAIL, -2, -6)
    }
  };
}
