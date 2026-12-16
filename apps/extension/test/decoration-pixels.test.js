import test from "node:test";
import assert from "node:assert/strict";
import {
  ACCENT_PALETTES,
  CAT_PALETTE,
  FLOWER_CENTER,
  FLOWER_COLORS,
  LEAF_COLORS,
  LEAF_HIGHLIGHTS,
  SILHOUETTE_SIZE,
  VINE_PALETTE,
  ringLayout,
  silhouetteCells
} from "../src/decoration-pixels.js";

function radius(cell) {
  return Math.hypot(cell.x, cell.y);
}

function catPoint(cell, cat) {
  return {
    x: cat.x + cell.x,
    y: cat.y + cell.y
  };
}

test("ring decoration stays outside the content area and inside the circle", () => {
  const layout = ringLayout();

  for (const group of [
    ...layout.leaves,
    ...layout.flowers,
    ...layout.accents
  ]) {
    for (const cell of group.cells) {
      assert.ok(
        radius(cell) >= 44,
        `cell ${cell.x},${cell.y} is too close to the center`
      );
      assert.ok(
        radius(cell) <= 50,
        `cell ${cell.x},${cell.y} is outside the circle`
      );
    }
  }
});

test("the cat is large, upright, inside the circle, and clear of the timer", () => {
  const layout = ringLayout();
  const points = layout.cat.cells.map((cell) => catPoint(cell, layout.cat));
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);

  assert.ok(Math.max(...xs) - Math.min(...xs) >= 11, "cat is too narrow");
  assert.ok(Math.max(...ys) - Math.min(...ys) >= 14, "cat is too short");

  for (const point of points) {
    assert.ok(radius(point) >= 30, "cat overlaps the timer content area");
    assert.ok(radius(point) <= 50, "cat cell is outside the circle");
  }
});

test("vine follows the inner ring", () => {
  const layout = ringLayout();

  for (const cell of layout.vine.cells) {
    const point = { x: cell.x + 0.5, y: cell.y + 0.5 };

    assert.ok(radius(point) >= 42.5 && radius(point) <= 44.5);
  }
});

test("leaves cover the full perimeter outside the cat gap", () => {
  const layout = ringLayout();

  assert.equal(layout.leaves.length, 30);
  assert.equal(new Set(layout.leaves.map((leaf) => leaf.angle)).size, 30);
});

test("patternCells skips transparent pixels", () => {
  const layout = ringLayout();
  const empty = [
    ...layout.leaves,
    ...layout.flowers,
    ...layout.accents,
    layout.vine
  ]
    .flatMap((group) => group.cells)
    .filter((cell) => cell.tone === ".");

  assert.equal(empty.length, 0);
});

test("every decoration pattern tone has a palette color", () => {
  const layout = ringLayout();
  const checks = [
    ...layout.leaves.map((leaf) => [
      leaf.cells,
      { 1: LEAF_COLORS[leaf.colorIndex], 2: LEAF_HIGHLIGHTS[leaf.colorIndex] },
      "leaf"
    ]),
    ...layout.flowers.map((flower) => [
      flower.cells,
      { 1: FLOWER_COLORS[flower.colorIndex], 2: FLOWER_CENTER },
      "flower"
    ]),
    ...layout.accents.map((accent) => [
      accent.cells,
      ACCENT_PALETTES[accent.type],
      accent.type
    ]),
    [layout.vine.cells, VINE_PALETTE, "vine"],
    [layout.cat.cells, CAT_PALETTE, "cat"]
  ];

  for (const [cells, palette, name] of checks) {
    assert.ok(palette, `${name} has no palette`);

    for (const cell of cells) {
      assert.notEqual(
        palette[cell.tone],
        undefined,
        `${name} tone ${cell.tone} is missing from its palette`
      );
    }
  }
});

test("the cat has a solid body, two eyes, ears, and a tail", () => {
  const cells = ringLayout().cat.cells;
  const count = (tone) => cells.filter((cell) => cell.tone === tone).length;

  assert.ok(count("#") >= 70);
  assert.equal(count("e"), 2);
  assert.ok(count("n") >= 4);
});

test("silhouette fills the circle with a one-cell outline", () => {
  const { fill, outline, step } = silhouetteCells();
  const index = (cell) =>
    `${Math.round(cell.x / step)},${Math.round(cell.y / step)}`;
  const inside = new Set([...fill, ...outline].map(index));
  const neighbors = (cell) => {
    const x = Math.round(cell.x / step);
    const y = Math.round(cell.y / step);

    return [`${x - 1},${y}`, `${x + 1},${y}`, `${x},${y - 1}`, `${x},${y + 1}`];
  };

  assert.ok(outline.length > 0, "silhouette has no outline");
  assert.ok(fill.length > outline.length, "outline should be the thin band");
  assert.equal(step, 100 / SILHOUETTE_SIZE);

  for (const cell of outline) {
    assert.ok(
      neighbors(cell).some((key) => !inside.has(key)),
      `outline cell ${index(cell)} is not on the edge`
    );
  }

  for (const cell of fill) {
    assert.ok(
      neighbors(cell).every((key) => inside.has(key)),
      `fill cell ${index(cell)} touches the edge`
    );
  }
});

test("silhouette steps mirror on both axes", () => {
  const { fill, outline, step } = silhouetteCells();
  const last = SILHOUETTE_SIZE - 1;
  const keys = (list, map = (x, y) => [x, y]) =>
    new Set(
      list.map((cell) => {
        const [x, y] = map(
          Math.round(cell.x / step),
          Math.round(cell.y / step)
        );

        return `${x},${y}`;
      })
    );

  for (const list of [fill, outline]) {
    assert.deepEqual(keys(list), keys(list, (x, y) => [last - x, y]));
    assert.deepEqual(keys(list), keys(list, (x, y) => [x, last - y]));
  }
});

test("silhouette touches the box edges once per side", () => {
  const { fill, outline, step } = silhouetteCells();
  const columns = new Map();
  const rows = new Map();

  for (const cell of [...fill, ...outline]) {
    const x = Math.round(cell.x / step);
    const y = Math.round(cell.y / step);

    columns.set(x, (columns.get(x) ?? 0) + 1);
    rows.set(y, (rows.get(y) ?? 0) + 1);
  }

  assert.deepEqual(
    [Math.min(...columns.keys()), Math.max(...columns.keys())],
    [0, SILHOUETTE_SIZE - 1]
  );
  assert.deepEqual(
    [Math.min(...rows.keys()), Math.max(...rows.keys())],
    [0, SILHOUETTE_SIZE - 1]
  );
});
