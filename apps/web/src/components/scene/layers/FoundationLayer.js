import { Container, Graphics } from "pixi.js";

const PIXEL = 3; // sama dengan layer lain
const ANIMATION_DURATION = 850;
const SIDE_OVERFLOW = 8;

const COLORS = {
  gravel: {
    base: 0x9e8968, dark: 0x685b4c, light: 0xc6ad82, highlight: 0xe0c99c,
  },
  soil: {
    base: 0x79543d, dark: 0x543b30, light: 0x9b704e, highlight: 0xb58a5d,
  },
  richSoil: {
    base: 0x594333, dark: 0x392e28, light: 0x806044, highlight: 0x99734f,
  },
  stone: {
    base: 0x858b79, dark: 0x555e53, light: 0xb1b39a, highlight: 0xc5c5a7,
  },
};

// Lima tingkat warna: gelap pekat -> highlight.
function darken(color, factor) {
  const r = Math.round(((color >> 16) & 255) * factor);
  const g = Math.round(((color >> 8) & 255) * factor);
  const b = Math.round((color & 255) * factor);
  return (r << 16) | (g << 8) | b;
}

function toneList(palette) {
  return [
    darken(palette.dark, 0.72), palette.dark, palette.base,
    palette.light, palette.highlight,
  ];
}

const TONES = {
  gravel: toneList(COLORS.gravel),
  soil: toneList(COLORS.soil),
  richSoil: toneList(COLORS.richSoil),
  stone: toneList(COLORS.stone),
};

function getBounds(config) {
  return {
    left: config.interior.left - SIDE_OVERFLOW,
    right: config.interior.right + SIDE_OVERFLOW,
    bottom: config.interior.bottom,
  };
}

function createRandom(seed) {
  let value = Math.abs(Math.floor(seed)) % 2147483647;
  if (!value) value = 1;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

// Kanvas pixel: x = kolom, r = tinggi dari dasar (dalam pixel).
function createCanvas(config) {
  const { left, right, bottom } = getBounds(config);
  const x0 = Math.floor(left / PIXEL);
  const x1 = Math.ceil(right / PIXEL);
  const yBottom = Math.floor(bottom / PIXEL);
  const cells = new Map();

  const set = (x, r, color) => {
    if (x < x0 || x >= x1 || r < 1) return;
    cells.set(`${x},${yBottom - r}`, color);
  };

  const get = (x, r) => cells.get(`${x},${yBottom - r}`);

  // Gabungkan pixel sebaris yang sewarna jadi satu rect.
  const render = (container) => {
    const graphic = new Graphics();
    const rows = new Map();

    for (const [key, color] of cells) {
      const [x, y] = key.split(",").map(Number);
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y).push({ x, color });
    }

    for (const [y, row] of rows) {
      row.sort((a, b) => a.x - b.x);
      let start = 0;

      for (let i = 1; i <= row.length; i++) {
        const prev = row[i - 1];
        const next = row[i];
        if (next && next.x === prev.x + 1 && next.color === prev.color) {
          continue;
        }

        graphic
          .rect(
            row[start].x * PIXEL,
            y * PIXEL,
            (prev.x - row[start].x + 1) * PIXEL,
            PIXEL
          )
          .fill(prev.color);
        start = i;
      }
    }

    container.addChild(graphic);
  };

  return { x0, x1, set, get, render };
}

// Permukaan bergelombang: tinggi (dalam pixel) di kolom x.
function createSurface(random, base, amplitude) {
  const p1 = random() * 6;
  const p2 = random() * 6;

  const cache = new Map();

  // Hasil disimpan per kolom supaya konsisten di setiap pemanggilan.
  return (x) => {
    if (!cache.has(x)) {
      cache.set(
        x,
        Math.round(
          base +
            Math.sin(x * 0.07 + p1) * amplitude +
            Math.sin(x * 0.19 + p2) * amplitude * 0.45 +
            (random() - 0.5) * 1.4
        )
      );
    }
    return cache.get(x);
  };
}

// Gumpalan dengan cahaya dari kiri atas, bayangan di kanan bawah.
function blob(canvas, cx, r, rx, ry, tones, baseIndex, random) {
  for (let dx = -rx; dx <= rx; dx++) {
    for (let dy = -ry; dy <= ry; dy++) {
      const nx = dx / (rx + 0.5);
      const ny = dy / (ry + 0.5);
      const dist = nx * nx + ny * ny;
      if (dist > 1) continue;

      const light = -nx * 0.5 + ny * 0.8;
      let tone = baseIndex;
      if (light > 0.45) tone += 1;
      else if (light < -0.4) tone -= 1;
      if (dist > 0.7 && ny < 0) tone -= 1; // tepi bawah
      if (random() > 0.93) tone += random() > 0.5 ? 1 : -1;

      canvas.set(cx + dx, r + dy, tones[Math.max(0, Math.min(4, tone))]);
    }
  }
}

// Tanah/kerikil berlapis: tepi atas terang, bawah gelap, bercak acak.
function fillLayer(canvas, random, tones, surface, floor, options) {
  for (let x = canvas.x0; x < canvas.x1; x++) {
    const top = surface(x);

    for (let r = floor; r <= top; r++) {
      let tone = 2;
      const depth = top - r;

      if (depth === 0) tone = 3;
      else if (depth === 1 && random() > 0.4) tone = 3;
      if (r - floor < options.shadowRows) tone = 1;
      if (r - floor < 2) tone = 0;

      canvas.set(x, r, tones[tone]);
    }

    // Titik highlight di permukaan.
    if (random() > 0.82) canvas.set(x, top, tones[4]);
  }
}

function scatter(canvas, random, tones, surface, count, floor) {
  for (let i = 0; i < count; i++) {
    const x = canvas.x0 + Math.floor(random() * (canvas.x1 - canvas.x0));
    const top = surface(x);
    const r = floor + 2 + Math.floor(random() * Math.max(1, top - floor - 3));
    const rx = 1 + Math.floor(random() * 2);
    const ry = Math.max(1, rx - 1);

    blob(canvas, x, r, rx, ry, tones, random() > 0.5 ? 1 : 3, random);
  }
}

// ==========================================
// LAYER
// ==========================================

function drawGravel(container, config) {
  const canvas = createCanvas(config);
  const random = createRandom(config.seed + 1);
  const tones = TONES.gravel;
  const surface = createSurface(random, 13, 2.5);

  // Dasar gelap, lalu kerikil yang menonjol di permukaan.
  for (let x = canvas.x0; x < canvas.x1; x++) {
    for (let r = 1; r <= surface(x); r++) canvas.set(x, r, tones[1]);
  }

  for (let i = 0; i < (canvas.x1 - canvas.x0) * 2.4; i++) {
    const x = canvas.x0 + Math.floor(random() * (canvas.x1 - canvas.x0));
    const rx = 1 + Math.floor(random() * 2) + (random() > 0.7 ? 1 : 0);
    const ry = Math.max(1, rx - 1);
    const r = 1 + ry + Math.floor(random() * (15 - ry * 2));
    const baseIndex = random() > 0.6 ? 3 : random() > 0.4 ? 2 : 1;

    blob(canvas, x, r, rx, ry, tones, baseIndex, random);
  }

  canvas.render(container);
}

function drawSoil(container, config) {
  const canvas = createCanvas(config);
  const random = createRandom(config.seed + 2);
  const tones = TONES.soil;
  const surface = createSurface(random, 25, 3);

  fillLayer(canvas, random, tones, surface, 5, { shadowRows: 4 });
  scatter(canvas, random, tones, surface, 70, 5);
  canvas.render(container);
}

function drawRichSoil(container, config) {
  const canvas = createCanvas(config);
  const random = createRandom(config.seed + 3);
  const tones = TONES.richSoil;
  const surface = createSurface(random, 38, 2.5);

  fillLayer(canvas, random, tones, surface, 22, { shadowRows: 5 });
  scatter(canvas, random, tones, surface, 55, 22);
  canvas.render(container);
}

function drawStones(container, config) {
  const canvas = createCanvas(config);
  const random = createRandom(config.seed + 4);
  const tones = TONES.stone;
  const width = canvas.x1 - canvas.x0;

  for (let i = 0; i < 5; i++) {
    const rx = 5 + Math.floor(random() * 5);
    const ry = 3 + Math.floor(random() * 2);
    const x = canvas.x0 + 12 + Math.floor(random() * (width - 24));
    const r = 37 + Math.floor(random() * 4);

    blob(canvas, x, r, rx, ry, tones, 2, random);

    // Retakan dan pantulan cahaya kecil.
    const crackX = x + Math.floor(rx * 0.3);
    canvas.set(crackX, r + 1, tones[1]);
    canvas.set(crackX + 1, r, tones[1]);
    canvas.set(crackX + 1, r - 1, tones[1]);
    canvas.set(x - Math.floor(rx * 0.5), r + ry - 1, tones[4]);
  }

  canvas.render(container);
}

const DRAW_STEPS = [
  drawGravel,
  drawSoil,
  drawRichSoil,
  drawStones,
];

// Area reveal tiap layer: mulai dari bawah, bergerak ke atas.
function getRevealRange(step, config) {
  const bottom = config.interior.bottom;

  const ranges = [
    { top: bottom - 48, bottom },
    { top: bottom - 100, bottom: bottom - 20 },
    { top: bottom - 137, bottom: bottom - 82 },
    { top: bottom - 145, bottom: bottom - 100 },
  ];

  return ranges[step];
}

function clearFoundation(foundation) {
  if (foundation._animationFrame) {
    cancelAnimationFrame(foundation._animationFrame);
    foundation._animationFrame = null;
  }

  foundation._animationGeneration =
    (foundation._animationGeneration ?? 0) + 1;

  foundation.removeChildren().forEach((child) => {
    child.destroy({ children: true });
  });
}

function addStaticLayer(foundation, drawLayer, config) {
  const layer = new Container();
  drawLayer(layer, config);
  foundation.addChild(layer);
}

function addAnimatedLayer(foundation, drawLayer, config, step) {
  const layer = new Container();
  drawLayer(layer, config);

  const { left, right } = getBounds(config);
  const range = getRevealRange(step, config);
  const revealHeight = range.bottom - range.top;

  const mask = new Graphics();
  mask.rect(left, range.bottom, right - left, 0).fill(0xffffff);

  foundation.addChild(mask);
  foundation.addChild(layer);

  layer.mask = mask;

  return {
    layer,
    mask,
    left,
    width: right - left,
    bottom: range.bottom,
    top: range.top,
    height: revealHeight,
  };
}

function animateLayersSequentially(foundation, animatedLayers) {
  const generation = foundation._animationGeneration ?? 0;
  let currentIndex = 0;

  function animateNextLayer() {
    if (generation !== foundation._animationGeneration) return;

    if (currentIndex >= animatedLayers.length) {
      foundation._animationFrame = null;
      return;
    }

    const current = animatedLayers[currentIndex];
    const startedAt = performance.now();

    function frame(now) {
      if (
        generation !== foundation._animationGeneration ||
        !current.mask
      ) {
        return;
      }

      const progress = Math.min(
        1,
        (now - startedAt) / ANIMATION_DURATION
      );

      const rawHeight = current.height * progress;

      // Reveal per baris pixel.
      const revealed = progress >= 1
        ? current.height
        : Math.floor(rawHeight / PIXEL) * PIXEL;

      current.mask.clear();
      current.mask
        .rect(
          current.left,
          current.bottom - revealed,
          current.width,
          revealed
        )
        .fill(0xffffff);

      if (progress < 1) {
        foundation._animationFrame = requestAnimationFrame(frame);
        return;
      }

      current.layer.mask = null;
      foundation.removeChild(current.mask);
      current.mask.destroy();
      current.mask = null;

      currentIndex++;
      animateNextLayer();
    }

    foundation._animationFrame = requestAnimationFrame(frame);
  }

  if (animatedLayers.length) {
    animateNextLayer();
  }
}

export function createFoundationLayer(step = 0, config) {
  const foundation = new Container();

  if (!config) return foundation;

  const visibleSteps = Math.max(
    0,
    Math.min(DRAW_STEPS.length, Math.floor(step))
  );

  // Saat pertama kali scene dibuat, tampilkan kondisi yang sudah tersimpan.
  for (let i = 0; i < visibleSteps; i++) {
    addStaticLayer(foundation, DRAW_STEPS[i], config);
  }

  foundation._visibleSteps = visibleSteps;

  return foundation;
}

export function updateFoundationLayer(foundation, step = 0, config) {
  if (!config) return;

  const visibleSteps = Math.max(
    0,
    Math.min(DRAW_STEPS.length, Math.floor(step))
  );

  const previousSteps = foundation._visibleSteps ?? 0;

  if (visibleSteps === previousSteps) return;

  clearFoundation(foundation);

  const animatedLayers = [];

  // Layer lama tetap langsung terlihat.
  for (let i = 0; i < Math.min(previousSteps, visibleSteps); i++) {
    addStaticLayer(foundation, DRAW_STEPS[i], config);
  }

  if (visibleSteps > previousSteps) {
    // Hanya layer baru yang dianimasikan.
    for (let i = previousSteps; i < visibleSteps; i++) {
      animatedLayers.push(
        addAnimatedLayer(foundation, DRAW_STEPS[i], config, i)
      );
    }

    animateLayersSequentially(foundation, animatedLayers);
  }

  foundation._visibleSteps = visibleSteps;
}