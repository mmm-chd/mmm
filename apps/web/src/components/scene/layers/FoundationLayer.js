
import { Container, Graphics } from "pixi.js";

const PIXEL = 6;

const COLORS = {
  gravel: {
    base: 0x9e8968,
    dark: 0x685b4c,
    light: 0xc6ad82,
    highlight: 0xe0c99c,
  },
  soil: {
    base: 0x79543d,
    dark: 0x543b30,
    light: 0x9b704e,
    highlight: 0xb58a5d,
  },
  richSoil: {
    base: 0x594333,
    dark: 0x392e28,
    light: 0x806044,
    highlight: 0x99734f,
  },
  stone: {
    base: 0x858b79,
    dark: 0x555e53,
    light: 0xb1b39a,
    highlight: 0xc5c5a7,
  },
};

function pixel(parent, x, y, width, height, color, alpha = 1) {
  const graphic = new Graphics();

  graphic
    .rect(
      Math.round(x),
      Math.round(y),
      Math.max(PIXEL, Math.round(width)),
      Math.max(PIXEL, Math.round(height))
    )
    .fill({ color, alpha });

  parent.addChild(graphic);
  return graphic;
}

function createRandom(seed) {
  let value = Math.abs(Math.floor(seed)) % 2147483647;
  if (!value) value = 1;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function drawTexture(parent, config, options) {
  const random = createRandom(config.seed + options.seed);
  const { left, right } = config.interior;

  for (let i = 0; i < options.count; i++) {
    const x = left + options.padding + random() *
      (right - left - options.padding * 2);

    const y = options.top + random() * options.height;

    const size = PIXEL * (1 + Math.floor(random() * 2));
    const color = options.colors[
      Math.floor(random() * options.colors.length)
    ];

    pixel(
      parent,
      x,
      y,
      size * (1 + Math.floor(random() * 2)),
      Math.max(PIXEL, size * 0.65),
      color
    );
  }
}

function drawGravel(container, config) {
  const { left, right, bottom } = config.interior;
  const random = createRandom(config.seed + 1);
  const width = right - left;

  const top = bottom - 48;

  // Dark foundation underneath the gravel
  pixel(container, left + 18, top + 18, width - 36, 30,
    COLORS.gravel.dark);

  // Uneven gravel silhouette
  for (let x = left + 18; x < right - 18; x += 24) {
    const height = 18 + Math.floor(random() * 18);

    pixel(
      container,
      x,
      bottom - height - 12,
      24 + Math.floor(random() * 12),
      height + 12,
      random() > 0.5
        ? COLORS.gravel.base
        : COLORS.gravel.dark
    );
  }

  // Pebble clusters
  for (let i = 0; i < 75; i++) {
    const x = left + 20 + random() * (width - 40);
    const y = bottom - 45 + random() * 30;

    const size = PIXEL * (1 + Math.floor(random() * 2));

    const color = [
      COLORS.gravel.base,
      COLORS.gravel.light,
      COLORS.gravel.dark,
      COLORS.gravel.highlight,
    ][Math.floor(random() * 4)];

    pixel(
      container,
      x,
      y,
      size * (1 + Math.floor(random() * 2)),
      size,
      color
    );
  }

  // Small bright stone highlights
  for (let i = 0; i < 18; i++) {
    pixel(
      container,
      left + 20 + random() * (width - 40),
      bottom - 42 + random() * 20,
      PIXEL,
      PIXEL,
      COLORS.gravel.highlight
    );
  }
}

function drawSoil(container, config) {
  const { left, right, bottom } = config.interior;
  const random = createRandom(config.seed + 2);
  const width = right - left;

  const top = bottom - 100;

  // Main soil mass
  pixel(
    container,
    left + 18,
    top + 22,
    width - 36,
    55,
    COLORS.soil.base
  );

  // Uneven upper silhouette
  for (let x = left + 18; x < right - 18; x += 30) {
    const height = 8 + Math.floor(random() * 18);

    pixel(
      container,
      x,
      top + 22 - height,
      30 + Math.floor(random() * 12),
      height + 12,
      COLORS.soil.base
    );
  }

  // Dark lower edge
  pixel(
    container,
    left + 26,
    top + 68,
    width - 52,
    12,
    COLORS.soil.dark
  );

  // Irregular soil clumps
  for (let i = 0; i < 45; i++) {
    const x = left + 28 + random() * (width - 56);
    const y = top + 25 + random() * 48;

    const color = random() > 0.55
      ? COLORS.soil.light
      : COLORS.soil.dark;

    pixel(
      container,
      x,
      y,
      PIXEL * (1 + Math.floor(random() * 3)),
      PIXEL,
      color
    );
  }

  // Organic warm highlights
  drawTexture(container, config, {
    seed: 20,
    count: 12,
    top: top + 25,
    height: 35,
    padding: 35,
    colors: [COLORS.soil.highlight, COLORS.soil.light],
  });
}

function drawRichSoil(container, config) {
  const { left, right, bottom } = config.interior;
  const random = createRandom(config.seed + 3);
  const width = right - left;

  const top = bottom - 137;

  // Dark rich-soil mass
  pixel(
    container,
    left + 28,
    top + 20,
    width - 56,
    35,
    COLORS.richSoil.dark
  );

  // Uneven upper layer
  for (let x = left + 28; x < right - 28; x += 30) {
    const height = 8 + Math.floor(random() * 16);

    pixel(
      container,
      x,
      top + 20 - height,
      30 + Math.floor(random() * 12),
      height + 12,
      COLORS.richSoil.base
    );
  }

  // Main rich soil surface
  pixel(
    container,
    left + 32,
    top + 20,
    width - 64,
    28,
    COLORS.richSoil.base
  );

  // Soil grain and organic matter
  for (let i = 0; i < 32; i++) {
    const x = left + 38 + random() * (width - 76);
    const y = top + 18 + random() * 32;

    const color = [
      COLORS.richSoil.light,
      COLORS.richSoil.dark,
      COLORS.richSoil.highlight,
    ][Math.floor(random() * 3)];

    pixel(
      container,
      x,
      y,
      PIXEL * (1 + Math.floor(random() * 2)),
      PIXEL,
      color
    );
  }

  // Small organic fragments
  drawTexture(container, config, {
    seed: 30,
    count: 10,
    top: top + 18,
    height: 25,
    padding: 40,
    colors: [COLORS.soil.light, COLORS.richSoil.light],
  });
}

function drawStoneShape(container, x, y, width, height) {
  const { base, dark, light, highlight } = COLORS.stone;

  // Ground shadow
  pixel(
    container,
    x + 6,
    y + height - 3,
    width - 6,
    PIXEL,
    dark
  );

  // Stone body, built from stepped pixel rows
  const rows = [
    { offset: width * 0.2, width: width * 0.55 },
    { offset: width * 0.08, width: width * 0.84 },
    { offset: 0, width: width },
    { offset: width * 0.05, width: width * 0.9 },
    { offset: width * 0.15, width: width * 0.7 },
  ];

  const rowHeight = height / rows.length;

  rows.forEach((row, index) => {
    pixel(
      container,
      x + row.offset,
      y + index * rowHeight,
      row.width,
      rowHeight + 2,
      index === 0 ? light : base
    );
  });

  // Top highlight
  pixel(
    container,
    x + width * 0.25,
    y,
    width * 0.4,
    PIXEL,
    highlight
  );

  // Side shadow
  pixel(
    container,
    x + width * 0.75,
    y + height * 0.45,
    width * 0.18,
    height * 0.35,
    dark
  );

  // Small light patches
  pixel(
    container,
    x + width * 0.2,
    y + height * 0.45,
    PIXEL,
    PIXEL,
    light
  );
}

function drawStones(container, config) {
  const { left, right, bottom } = config.interior;
  const random = createRandom(config.seed + 4);
  const width = right - left;

  // Place stones partially embedded in the upper soil.
  const stoneY = bottom - 135;

  for (let i = 0; i < 5; i++) {
    const stoneWidth = 24 + random() * 24;
    const stoneHeight = 18 + random() * 10;

    const x = left + 35 + random() * (width - 100);
    const y = stoneY + random() * 12;

    drawStoneShape(
      container,
      x,
      y,
      stoneWidth,
      stoneHeight
    );
  }
}

const DRAW_STEPS = [
  drawGravel,
  drawSoil,
  drawRichSoil,
  drawStones,
];

export function createFoundationLayer(step = 0, config) {
  const foundation = new Container();

  updateFoundationLayer(foundation, step, config);

  return foundation;
}

export function updateFoundationLayer(foundation, step = 0, config) {
  if (!config) return;

  foundation.removeChildren().forEach((child) => {
    child.destroy({ children: true });
  });

  const visibleSteps = Math.max(
    0,
    Math.min(DRAW_STEPS.length, Math.floor(step))
  );

  DRAW_STEPS.slice(0, visibleSteps).forEach((drawLayer) => {
    drawLayer(foundation, config);
  });
}
