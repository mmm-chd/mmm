import test from "node:test";
import assert from "node:assert/strict";
import { ringLayout } from "../src/decoration-pixels.js";

function radius(cell) {
  return Math.hypot(cell.x, cell.y);
}

test("decoration stays outside the content area and inside the circle", () => {
  const layout = ringLayout();
  const groups = [
    ...layout.leaves,
    ...layout.flowers,
    layout.butterfly
  ];

  for (const group of groups) {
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
