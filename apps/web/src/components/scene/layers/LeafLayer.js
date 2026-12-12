import { Container, Graphics } from "pixi.js";

const DESIGN_WIDTH = 960;
const P = 3; // ukuran 1 "pixel"

const C = {
  stem: 0x8e2f58, stemLight: 0xb64a72,
  soil: 0x4a3526, soilLight: 0x6b4c33,
  moss: 0x5f9a22, mossLight: 0x93c832, mossDark: 0x3d6b1c,
};

// [tepi, sisi terang, sisi gelap, garis pucat]
const LEAF = [0x254a2a, 0x4f8a45, 0x3a6e39, 0xb9d3a0];
const BACK = [0x2c4a22, 0x6f8f3a, 0x587730, 0x93ab55];
const PINK = [0x6d3f56, 0xc790a8, 0xa56f8a, 0xe6c2cf];
const MINT = [0x4f7d5e, 0xa6cfa8, 0x85b58d, 0xd0e8cc];

function createRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

// (0,0) = tengah bawah, y positif ke atas.
function drawLeaves() {
  const cells = new Map();
  const random = createRandom(8642);

  const set = (x, y, color) =>
    cells.set(`${Math.round(x)},${Math.round(y)}`, color);

  // Daun bentuk hati bergaris. angle = arah ujung daun (derajat).
  const leaf = (cx, cy, length, width, angle, colors = LEAF) => {
    const [edge, light, dark, stripe] = colors;
    const cos = Math.cos((angle * Math.PI) / 180);
    const sin = Math.sin((angle * Math.PI) / 180);
    const reach = Math.ceil(Math.max(length, width));

    for (let x = -reach; x <= reach; x++) {
      for (let y = -reach; y <= reach; y++) {
        const along = x * cos + y * sin;
        const across = -x * sin + y * cos;
        const u = along / (length / 2);
        if (Math.abs(u) > 1) continue;

        const half = (width / 2) * Math.sqrt(1 - u * u) * (1 - 0.22 * u);
        const side = Math.abs(across);
        if (side > half) continue;
        if (u < -0.72 && side < width * 0.09) continue; // lekukan hati

        let color = across > 0 ? light : dark;
        const wave = (((along - side * 0.8) % 4) + 4) % 4;
        if (wave < 1.3 && side < half - 1.5) color = stripe;
        if (side < 0.7 && u < 0.8) color = stripe; // tulang tengah
        if (side > half - 1 || Math.abs(u) > 0.94) color = edge;

        set(cx + x, cy + y, color);
      }
    }
  };

  const stem = (x1, y1, x2, y2) => {
    const steps = Math.ceil(Math.hypot(x2 - x1, y2 - y1)) * 2;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = x1 + (x2 - x1) * t * t; // sedikit melengkung
      const y = y1 + (y2 - y1) * t;
      set(x, y, C.stem);
      set(x + 1, y, C.stemLight);
    }
  };

  // Gundukan tanah.
  for (let x = -44; x <= 44; x++) {
    const top = Math.round(15 * Math.sqrt(1 - (x / 46) ** 2));
    for (let y = 0; y <= top; y++) {
      set(x, y, random() > 0.8 ? C.soilLight : C.soil);
    }
  }

  // Daun belakang.
  [
    [-28, 36, 16, 11, 160], [-12, 52, 15, 11, 120], [20, 40, 17, 12, 20],
    [32, 28, 17, 11, -20], [8, 62, 14, 10, 70], [-36, 22, 14, 9, 200],
  ].forEach(([x, y, l, w, a]) => leaf(x, y, l, w, a, BACK));

  // Daun depan: [x, y, panjang, lebar, arah].
  const front = [
    [-8, 74, 22, 9, 25], [-17, 66, 26, 10, 200], [10, 65, 23, 15, 150],
    [-31, 47, 32, 20, 235], [24, 56, 24, 17, -30], [-40, 38, 22, 10, 235],
    [9, 46, 23, 16, -10], [36, 40, 22, 11, -45], [2, 36, 27, 23, -65],
    [-9, 23, 26, 24, -100], [-28, 28, 19, 13, 190], [27, 22, 22, 17, -75],
    [-27, 13, 19, 17, 230], [38, 18, 20, 9, -30],
  ];

  for (const [x, y] of front) stem(x * 0.15, 10, x, y);
  for (const [x, y, l, w, a] of front) leaf(x, y, l, w, a);
  leaf(17, 11, 18, 17, -90);

  // Roset ungu muda di depan.
  for (const a of [0, 55, 115, 180, 235, 305]) {
    const rad = (a * Math.PI) / 180;
    leaf(-12 + Math.cos(rad) * 6, 10 + Math.sin(rad) * 4, 11, 8, a, PINK);
  }
  for (const a of [40, 140, 270]) leaf(-12, 12, 8, 5, a, MINT);
  for (const a of [30, 150, 270]) leaf(4, 7, 6, 5, a, MINT);

  // Lumut cerah di sepanjang bawah.
  for (let x = -48; x <= 48; x += 2) {
    const top = 2 + Math.floor(random() * 4);
    for (let y = 0; y <= top; y++) {
      for (let dx = 0; dx < 2; dx++) {
        const roll = random();
        const color =
          y >= top - 1 || roll > 0.8 ? C.mossLight
            : roll > 0.3 ? C.moss : C.mossDark;
        set(x + dx, y, color);
      }
    }
  }

  const graphic = new Graphics();
  for (const [key, color] of cells) {
    const [x, y] = key.split(",").map(Number);
    graphic.rect(x * P, -(y + 1) * P, P, P).fill(color);
  }
  return graphic;
}

// offsetX: geser ke kiri (-) atau kanan (+) dari tengah jar.
export function createLeafLayer(config, options = {}) {
  const layer = new Container();
  updateLeafLayer(layer, config, options);
  return layer;
}
export function updateLeafLayer(
  layer,
  config,
  { offsetX = 1700, offsetY = -10 } = {}
) {
  layer.removeChildren().forEach((child) => child.destroy());

  if (!config) return;

  const { left, soilY } = config.interior;
  const leaves = drawLeaves();

  leaves.position.set(DESIGN_WIDTH / 2 + offsetX, 0);

  layer.addChild(leaves);
  layer.scale.set(0.30);
  layer.position.set(left, soilY + offsetY);
}
