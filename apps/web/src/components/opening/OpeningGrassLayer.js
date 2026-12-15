import { Container, Graphics, GraphicsContext } from "pixi.js";

const WORLD_WIDTH = 960;
const WORLD_HEIGHT = 540;
const P = 3; // ukuran 1 "pixel"

const COLS = WORLD_WIDTH / P;
const ROWS = WORLD_HEIGHT / P;

// Tujuh tingkat warna rumput: bayangan pekat -> terkena matahari.
const RAMP = [
  0x1d3216, 0x294a1f, 0x3a6226, 0x517f30, 0x6f9d3a, 0x93bf48, 0xb9dc68,
];

// Rumpun yang menonjol: [gelap, tengah, terang] untuk tiap kondisi cahaya.
const TUFT_TONES = [
  [0x24401b, 0x35592a, 0x4c7c35], // teduh
  [0x3a6428, 0x578a3b, 0x7aae47], // sedang
  [0x5f9335, 0x8fbf48, 0xc4e276], // terkena cahaya
];

const BLOOM = { shade: 0xc99510, base: 0xf2c91f, shine: 0xfff07a };
const STEM = 0x4a7a34;

function createRandom(seed = 54321) {
  let value = seed;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

// Noise halus untuk bercak cahaya dan bayangan.
function createNoise(random) {
  const size = 64;
  const table = Float32Array.from({ length: size * size }, () => random());
  const at = (x, y) => table[(y & (size - 1)) * size + (x & (size - 1))];

  const smooth = (x, y) => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const top = at(ix, iy) + (at(ix + 1, iy) - at(ix, iy)) * sx;
    const bottom = at(ix, iy + 1) + (at(ix + 1, iy + 1) - at(ix, iy + 1)) * sx;
    return top + (bottom - top) * sy;
  };

  return (x, y, frequency) =>
    smooth(x * frequency, y * frequency) * 0.6 +
    smooth(x * frequency * 2.1 + 17, y * frequency * 2.1 + 9) * 0.4;
}

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// ==========================================
// RUMPUN YANG MENONJOL
// ==========================================

const tuftContexts = new Map();

// size: 0 kecil (jauh), 1 sedang, 2 besar (dekat).
function tuftContext(tone, size, variant) {
  const key = `${tone}-${size}-${variant}`;
  if (tuftContexts.has(key)) return tuftContexts.get(key);

  const random = createRandom(tone * 1000 + size * 100 + variant * 7 + 3);
  const [dark, mid, light] = TUFT_TONES[tone];
  const context = new GraphicsContext();

  const lengthMin = [4, 6, 9][size];
  const lengthRange = [4, 5, 7][size];
  const spread = [2, 3, 4][size];
  const bladeCount = 5 + size * 2 + Math.floor(random() * 3);

  // Pangkal gelap supaya rumpun menempel ke tanah.
  for (let x = -spread; x <= spread; x++) {
    context.rect(x * P, -P, P, P).fill(dark);
  }

  for (let b = 0; b < bladeCount; b++) {
    const base = Math.round((random() * 2 - 1) * spread);
    const length = lengthMin + Math.floor(random() * lengthRange);
    const lean = Math.round((random() * 2 - 1) * (length * 0.45));

    for (let i = 0; i < length; i++) {
      const t = i / length;
      const x = base + Math.round(lean * t * t);
      const color = t < 0.3 ? dark : t < 0.7 ? mid : light;

      context.rect(x * P, -(i + 1) * P, P, P).fill(color);
    }
  }

  tuftContexts.set(key, context);
  return context;
}

// ==========================================
// LAYER
// ==========================================

export function createGrassLayer() {
  const container = new Container();
  const random = createRandom();
  const noise = createNoise(random);

  // Terang-gelapnya padang: bayangan di atas, bercak cahaya di bawah.
  function lightAt(cx, cy) {
    const u = cx / COLS;
    const v = cy / ROWS;

    const base = 0.2 + v * 0.38;
    const sunA = Math.exp(-(((u - 0.62) / 0.3) ** 2 + ((v - 0.8) / 0.22) ** 2)) * 0.5;
    const sunB = Math.exp(-(((u - 0.18) / 0.2) ** 2 + ((v - 0.5) / 0.2) ** 2)) * 0.25;
    const dapple =
      (noise(cx, cy, 0.04) - 0.5) * 0.65 + (noise(cx, cy, 0.18) - 0.5) * 0.25;

    return clamp(base + sunA + sunB + dapple, 0, 1);
  }

  // 1. Karpet rumput: satu gambar statis dengan tekstur pixel.
  const grid = new Int32Array(COLS * ROWS);
  const tones = new Uint8Array(COLS * ROWS);

  const paint = (x, y, color) => {
    if (x >= 0 && x < COLS && y >= 0 && y < ROWS) grid[y * COLS + x] = color;
  };

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const roll = random();
      const jitter = roll < 0.14 ? -1 : roll > 0.86 ? 1 : 0;
      const tone = clamp(Math.floor(lightAt(x, y) * 6.99) + jitter, 0, 6);

      tones[y * COLS + x] = tone;
      grid[y * COLS + x] = RAMP[tone];
    }
  }

  // Goresan helai rumput kecil: terang di ujung, gelap di pangkal.
  for (let i = 0; i < 5200; i++) {
    const x = Math.floor(random() * COLS);
    const y = Math.floor(random() * ROWS);
    const tone = tones[y * COLS + x];
    const length = 2 + Math.floor(random() * 3);
    const lean = random() < 0.3 ? (random() < 0.5 ? -1 : 1) : 0;

    for (let k = 0; k < length; k++) {
      const shift = k >= length - 2 ? lean : 0;
      const step =
        k === 0 ? tone - 1 : k === length - 1 ? tone + 2 : tone + 1;
      paint(x + shift, y - k, RAMP[clamp(step, 0, 6)]);
    }
  }

  // Bunga kecil putih (semanggi) di area yang terang.
  for (let i = 0; i < 260; i++) {
    const x = Math.floor(random() * COLS);
    const y = Math.floor(random() * ROWS);
    if (lightAt(x, y) > 0.45) paint(x, y, 0xe9f1d9);
  }

  // Bunga dandelion kuning, bergerombol di area yang terang.
  function bloom(cx, cy, large) {
    paint(cx, cy + 1, STEM);
    paint(cx, cy + 2, STEM);

    paint(cx, cy - 1, BLOOM.shine);
    paint(cx - 1, cy - 1, BLOOM.base);
    paint(cx + 1, cy - 1, BLOOM.base);
    paint(cx, cy - 2, BLOOM.base);
    paint(cx, cy, BLOOM.shade);

    if (large) {
      paint(cx - 1, cy - 2, BLOOM.shine);
      paint(cx + 1, cy - 2, BLOOM.base);
      paint(cx - 1, cy, BLOOM.shade);
      paint(cx + 1, cy, BLOOM.shade);
    }
  }

  for (let c = 0; c < 46; c++) {
    const centerX = random() * COLS;
    const centerY = ROWS * (0.25 + random() * 0.75);
    if (lightAt(centerX, centerY) < 0.3) continue;

    const count = 3 + Math.floor(random() * 7);
    for (let i = 0; i < count; i++) {
      const x = Math.round(centerX + (random() - 0.5) * 34);
      const y = Math.round(centerY + (random() - 0.5) * 18);
      bloom(x, y, y / ROWS > 0.55 && random() > 0.4);
    }
  }

  for (let i = 0; i < 40; i++) {
    const x = Math.floor(random() * COLS);
    const y = Math.floor(ROWS * (0.25 + random() * 0.75));
    if (lightAt(x, y) > 0.35) bloom(x, y, y / ROWS > 0.6);
  }

  // Gambar karpet: sebaris pixel sewarna digabung jadi satu rect.
  const carpet = new Graphics();

  for (let y = 0; y < ROWS; y++) {
    let start = 0;

    for (let x = 1; x <= COLS; x++) {
      if (x < COLS && grid[y * COLS + x] === grid[y * COLS + start]) continue;

      carpet
        .rect(start * P, y * P, (x - start) * P, P)
        .fill(grid[y * COLS + start]);
      start = x;
    }
  }

  container.addChild(carpet);

  // 2. Rumpun menonjol yang bergoyang, lebih banyak di area terang.
  const tufts = [];
  const spots = [];

  while (spots.length < 280) {
    const x = Math.floor(random() * COLS);
    const y = Math.floor(random() * ROWS);
    const light = lightAt(x, y);

    if (random() > 0.25 + light * 0.75) continue;
    spots.push({ x, y, light });
  }

  // Yang di belakang digambar lebih dulu.
  spots.sort((a, b) => a.y - b.y);

  for (const spot of spots) {
    const depth = spot.y / ROWS;
    const size = clamp(
      Math.floor(depth * 2.6 + (random() - 0.5) * 1.2),
      0,
      2
    );
    const tone = spot.light < 0.33 ? 0 : spot.light < 0.66 ? 1 : 2;

    const tuft = new Graphics(
      tuftContext(tone, size, Math.floor(random() * 6))
    );
    tuft.position.set(spot.x * P, spot.y * P);
    container.addChild(tuft);

    tufts.push({
      sprite: tuft,
      phase: random() * Math.PI * 2,
      amplitude: 0.03 + random() * 0.05,
      bend: 0,
    });
  }

  let pointer = null;

  function setPointer(position) {
    pointer = position;
  }

  function update(time) {
    for (const tuft of tufts) {
      const wind = Math.sin(time * 1.3 + tuft.phase) * tuft.amplitude;
      let target = 0;

      if (pointer) {
        const dx = tuft.sprite.x - pointer.x;
        const distance = Math.hypot(dx, tuft.sprite.y - pointer.y);

        if (distance < 85 && distance > 0) {
          target = (dx / distance) * (1 - distance / 85) * 0.35;
        }
      }

      tuft.bend += (target - tuft.bend) * 0.08;

      // Skew menjaga pangkal tetap menempel ke tanah.
      tuft.sprite.skew.x = -(wind + tuft.bend);
    }
  }

  return { container, setPointer, update };
}
