import test from "node:test";
import assert from "node:assert/strict";
import {
  SILHOUETTE_SIZE,
  ringLayout,
  silhouetteCells
} from "../src/decoration-pixels.js";

function radius(cell) {
  return Math.hypot(cell.x, cell.y);
}

function catPoint(cell, cat) {
  const cos = Math.cos(cat.rotation);
  const sin = Math.sin(cat.rotation);

  return {
    x: Math.cos(cat.angle) * cat.radius + cell.x * cos - cell.y * sin,
    y: Math.sin(cat.angle) * cat.radius + cell.x * sin + cell.y * cos
  };
}

test("decoration stays outside the content area and inside the circle", () => {
  const layout = ringLayout();

  for (const group of [...layout.leaves, ...layout.flowers]) {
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

  for (const cell of [
    ...layout.cat.headCells,
    ...layout.cat.bodyCells,
    ...layout.cat.tailCells
  ]) {
    const point = catPoint(cell, layout.cat);

    assert.ok(
      radius(point) >= 44,
      `cat cell ${cell.x},${cell.y} is too close to the center`
    );
    assert.ok(
      radius(point) <= 50,
      `cat cell ${cell.x},${cell.y} is outside the circle`
    );
  }
});

test("leaves cover the full perimeter", () => {
  const layout = ringLayout();

  assert.equal(layout.leaves.length, 20);
  assert.equal(new Set(layout.leaves.map((leaf) => leaf.angle)).size, 20);
});

test("patternCells skips transparent pixels", () => {
  const layout = ringLayout();
  const empty = layout.leaves
    .flatMap((leaf) => leaf.cells)
    .filter((cell) => cell.tone === ".");

  assert.equal(empty.length, 0);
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
