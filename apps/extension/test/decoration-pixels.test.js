import test from "node:test";
import assert from "node:assert/strict";
import { ringLayout } from "../src/decoration-pixels.js";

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

  for (const cell of [...layout.cat.bodyCells, ...layout.cat.tailCells]) {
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
