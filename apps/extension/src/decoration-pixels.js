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
export const BUTTERFLY = [
  "1...1",
  ".1.1.",
  "..2..",
  ".1.1.",
  "1...1"
];

export function patternCells(rows, offsetY = 0) {
  const width = rows[0].length;
  const left = -Math.floor(width / 2);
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
    butterfly: {
      angle: (300 * Math.PI) / 180,
      cells: patternCells(BUTTERFLY, -48)
    }
  };
}
