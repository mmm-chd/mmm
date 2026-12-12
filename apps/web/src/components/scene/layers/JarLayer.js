
import { Container, Graphics } from "pixi.js";

// Ukuran dasar satu blok pixel
const PIXEL = 6;

const COLORS = {
  glass: 0xc5d5f4,
  outline: 0xb9bdf5,
  highlight: 0xe5e5ff,
  reflection: 0x9ca8e8,
  shadow: 0x7777ad,

  wood: 0x72513b,
  woodBase: 0x986b43,
  woodLight: 0xb98952,
  woodDark: 0x684630,

  shadowGround: 0x493b5a,
};

function pixel(parent, x, y, width, height, color, alpha = 1) {
  const graphic = new Graphics();

  graphic
    .rect(
      Math.round(x),
      Math.round(y),
      Math.round(width),
      Math.round(height)
    )
    .fill({ color, alpha });

  parent.addChild(graphic);
  return graphic;
}

function pixelLine(parent, x1, y1, x2, y2, color, size = PIXEL, alpha = 1) {
  const distance = Math.max(
    Math.abs(x2 - x1),
    Math.abs(y2 - y1)
  );

  const steps = Math.ceil(distance / (size / 2));
  const drawn = new Set();

  for (let i = 0; i <= steps; i++) {
    const t = steps === 0 ? 0 : i / steps;

    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t;

    const px = Math.round(x / size) * size;
    const py = Math.round(y / size) * size;

    const key = `${px},${py}`;

    if (drawn.has(key)) continue;
    drawn.add(key);

    pixel(parent, px, py, size, size, color, alpha);
  }
}

function polygonFill(parent, points, color, alpha = 0.1) {
  const graphic = new Graphics();

  graphic
    .poly(points)
    .fill({ color, alpha });

  parent.addChild(graphic);
  return graphic;
}

function pixelPolygon(parent, points, color, size = PIXEL, alpha = 1) {
  for (let i = 0; i < points.length; i++) {
    const current = points[i];
    const next = points[(i + 1) % points.length];

    pixelLine(
      parent,
      current[0],
      current[1],
      next[0],
      next[1],
      color,
      size,
      alpha
    );
  }
}

function drawWoodenLid(jar, lid) {
  // Base
  pixel(
    jar,
    lid.x - 12,
    lid.y - 10,
    lid.width + 24,
    12,
    COLORS.woodDark
  );

  pixel(
    jar,
    lid.x,
    lid.y,
    lid.width,
    lid.height,
    COLORS.woodBase
  );

  // Top highlight
  pixel(
    jar,
    lid.x + 10,
    lid.y + 6,
    lid.width - 20,
    6,
    COLORS.woodLight
  );

  // Small pixel texture
  pixel(jar, lid.x + 24, lid.y + 15, 24, 6, COLORS.wood);
  pixel(jar, lid.x + 75, lid.y + 15, 30, 6, COLORS.woodDark);
  pixel(jar, lid.x + lid.width - 55, lid.y + 15, 24, 6, COLORS.wood);

  // Bottom edge
  pixel(
    jar,
    lid.x + 8,
    lid.y + lid.height - 5,
    lid.width - 16,
    8,
    COLORS.woodDark
  );

  // Pixel highlights
  pixel(jar, lid.x + 12, lid.y + 3, 30, 5, COLORS.woodLight);
  pixel(jar, lid.x + 48, lid.y + 3, 18, 5, COLORS.woodLight);
}

function drawGlassBody(jar, points) {
  // Transparent glass body
  polygonFill(jar, points, COLORS.glass, 0.1);

  // Main pixel outline
  pixelPolygon(
    jar,
    points,
    COLORS.outline,
    PIXEL,
    1
  );

  // Small inner highlights on selected edges
  pixelLine(
    jar,
    points[0][0] + 12,
    points[0][1] + 8,
    points[1][0] - 12,
    points[1][1] + 8,
    COLORS.highlight,
    4,
    0.85
  );
}

function drawGlassHighlights(jar, config) {
  const { bounds } = config;
  const { left, right, top, bottom } = bounds;

  // Left glass reflection
  pixel(jar, left + 55, top + 125, 6, 72, COLORS.highlight, 0.8);
  pixel(jar, left + 55, top + 205, 6, 42, COLORS.highlight, 0.65);

  pixel(jar, left + 67, top + 115, 6, 18, COLORS.reflection, 0.75);
  pixel(jar, left + 67, top + 145, 6, 30, COLORS.reflection, 0.6);

  // Right glass reflection
  pixel(jar, right - 67, top + 135, 6, 65, COLORS.reflection, 0.65);
  pixel(jar, right - 67, top + 215, 6, 30, COLORS.highlight, 0.55);

  // Top reflections
  pixel(jar, left + 130, top + 28, 30, 6, COLORS.highlight, 0.75);
  pixel(jar, left + 166, top + 28, 18, 6, COLORS.highlight, 0.5);

  // Bottom reflections
  pixel(jar, left + 95, bottom - 25, 24, 6, COLORS.highlight, 0.45);
  pixel(jar, right - 125, bottom - 25, 24, 6, COLORS.highlight, 0.45);

  // Small scattered light pixels
  pixel(jar, left + 78, top + 275, 6, 6, COLORS.highlight, 0.55);
  pixel(jar, right - 85, top + 290, 6, 6, COLORS.highlight, 0.45);
}


function drawHorizontalJar(jar, config) {
  const { bounds, lid } = config;
  const { left, right, top, bottom } = bounds;

  // Ground shadow
  pixel(
    jar,
    left + 45,
    bottom - 3,
    right - left - 100,
    12,
    COLORS.shadowGround,
    0.3
  );

  // Side opening
  pixel(
    jar,
    lid.x - 14,
    lid.y + 12,
    25,
    lid.height - 24,
    COLORS.woodDark
  );

  // Side lid
  pixel(jar, lid.x, lid.y, lid.width, lid.height, 0xb0aaa0);
  pixel(jar, lid.x + 10, lid.y + 12, 8, lid.height - 24, 0xd8d3c6);
  pixel(
    jar,
    lid.x + lid.width - 12,
    lid.y + 12,
    8,
    lid.height - 24,
    0x77736c
  );

  const points = [
    [left + 70, top + 45],
    [left + 110, top + 15],
    [right - 115, top + 15],
    [right - 75, top + 45],
    [right - 55, top + 90],
    [right - 55, bottom - 85],
    [right - 75, bottom - 40],
    [right - 115, bottom - 10],
    [left + 115, bottom - 10],
    [left + 75, bottom - 40],
    [left + 55, bottom - 85],
    [left + 55, top + 90],
  ];

  drawGlassBody(jar, points);
  drawGlassHighlights(jar, config);
}



function drawWideJar(jar, config) {
  const { bounds } = config;
  const { left, right, top, bottom } = bounds;

  // Ground shadow
  pixel(
    jar,
    left + 35,
    bottom - 3,
    right - left - 70,
    12,
    COLORS.shadowGround,
    0.3
  );

  // Rigid rectangular glass silhouette
  // No rounded corners, no oval top, and no lid.
  const points = [
    [left + 30, top + 15],
    [right - 30, top + 15],

    [right - 30, bottom - 15],
    [left + 30, bottom - 15],
  ];

  // Transparent glass body
  polygonFill(jar, points, COLORS.glass, 0.1);

  // Sharp pixel outline
  pixelPolygon(
    jar,
    points,
    COLORS.outline,
    PIXEL,
    1
  );

  // Top edge highlight
  pixel(
    jar,
    left + 48,
    top + 21,
    right - left - 96,
    4,
    COLORS.highlight,
    0.65
  );

  // Left glass reflection
  pixel(jar, left + 48, top + 75, 6, 72, COLORS.highlight, 0.8);
  pixel(jar, left + 48, top + 160, 6, 42, COLORS.highlight, 0.65);

  pixel(jar, left + 60, top + 68, 6, 18, COLORS.reflection, 0.75);
  pixel(jar, left + 60, top + 100, 6, 30, COLORS.reflection, 0.6);

  // Right glass reflection
  pixel(jar, right - 54, top + 85, 6, 65, COLORS.reflection, 0.65);
  pixel(jar, right - 54, top + 165, 6, 30, COLORS.highlight, 0.55);

  // Small scattered light pixels
  pixel(jar, left + 72, top + 220, 6, 6, COLORS.highlight, 0.55);
  pixel(jar, right - 72, top + 235, 6, 6, COLORS.highlight, 0.45);

  // Bottom reflections
  pixel(jar, left + 85, bottom - 28, 24, 6, COLORS.highlight, 0.45);
  pixel(jar, right - 110, bottom - 28, 24, 6, COLORS.highlight, 0.45);
}


export function createJarLayer(config) {
  const jar = new Container();

  if (config.id === "horizontal") {
    drawHorizontalJar(jar, config);
  } else {
    drawWideJar(jar, config);
  }

  return jar;
}