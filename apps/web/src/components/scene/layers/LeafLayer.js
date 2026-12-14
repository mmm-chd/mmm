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
  const groundCells = new Map();
  const stemCells = new Map();
  const leafCells = new Map();

  const random = createRandom(8642);

  const set = (x, y, color) =>
    groundCells.set(`${Math.round(x)},${Math.round(y)}`, color);

  const setStem = (x, y, color) =>
    stemCells.set(`${Math.round(x)},${Math.round(y)}`, color);

  const setLeaf = (x, y, color) =>
    leafCells.set(`${Math.round(x)},${Math.round(y)}`, color);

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

        setLeaf(cx + x, cy + y, color);
      }
    }
  };

  const stem = (x1, y1, x2, y2) => {
    const steps = Math.ceil(Math.hypot(x2 - x1, y2 - y1)) * 2;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = x1 + (x2 - x1) * t * t; // sedikit melengkung
      const y = y1 + (y2 - y1) * t;
      setStem(x, y, C.stem);
      setStem(x + 1, y, C.stemLight);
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

    const createGraphic = (cells) => {
      const graphic = new Graphics();

      for (const [key, color] of cells) {
        const [x, y] = key.split(",").map(Number);

        graphic
          .rect(x * P, -(y + 1) * P, P, P)
          .fill(color);
      }

      return graphic;
    };

    const plant = new Container();

    const ground = createGraphic(groundCells);
    const stems = createGraphic(stemCells);
    const foliage = createGraphic(leafCells);

    const stemContainer = new Container();
    stemContainer.addChild(stems);

    const foliageContainer = new Container();
    foliageContainer.addChild(foliage);

    plant.addChild(ground);
    plant.addChild(stemContainer);
    plant.addChild(foliageContainer);

    return {
      container: plant,
      ground,
      stems: stemContainer,
      foliage: foliageContainer,
    };
  }


// offsetX: geser ke kiri (-) atau kanan (+) dari tengah jar.
function stopLeafAnimation(layer) {
  if (layer._animation && layer._ticker) {
    layer._ticker.remove(layer._animation);
  }

  layer._animation = null;
  layer._ticker = null;
}

function playLeafGrowth(layer, ticker) {
  if (!ticker) return;

  stopLeafAnimation(layer);

  const { stems, foliage } = layer._plant;

  layer.visible = true;

  // Reset kondisi awal.
  stems.scale.y = 0;
  stems.alpha = 1;

  foliage.scale.set(0.15);
  foliage.alpha = 0;
  foliage.rotation = 0;

  const STEM_DURATION = 950;
  const LEAF_DURATION = 850;
  const SWAY_DURATION = 2600;

  const TOTAL_DURATION =
    STEM_DURATION + LEAF_DURATION + SWAY_DURATION;

  let elapsed = 0;

  const animate = (ticker) => {
    elapsed += ticker.elapsedMS;

    // 1. Tangkai tumbuh dari bawah.
    const stemProgress = Math.min(
      elapsed / STEM_DURATION,
      1
    );

    const stemEase =
      1 - Math.pow(1 - stemProgress, 3);

    stems.scale.y = stemEase;

    // 2. Daun mulai membuka setelah tangkai terbentuk.
    const leafElapsed = elapsed - STEM_DURATION;

    const leafProgress = Math.max(
      0,
      Math.min(leafElapsed / LEAF_DURATION, 1)
    );

    const leafEase =
      1 - Math.pow(1 - leafProgress, 3);

    foliage.alpha = leafEase;

    const leafScale = 0.15 + 0.85 * leafEase;
    foliage.scale.set(leafScale);

    // 3. Daun bergerak pelan sebelum kembali diam.
    const swayElapsed = leafElapsed - LEAF_DURATION;

    if (swayElapsed > 0 && swayElapsed < SWAY_DURATION) {
      const progress = swayElapsed / SWAY_DURATION;

      // Gerakan semakin kecil menjelang idle.
      const amplitude = 0.055 * (1 - progress);

      foliage.rotation =
        Math.sin(swayElapsed / 240) * amplitude;
    }

    // 4. Selesai: tanaman menetap.
    if (elapsed >= TOTAL_DURATION) {
      foliage.rotation = 0;
      foliage.scale.set(1);
      foliage.alpha = 1;
      stems.scale.y = 1;

      stopLeafAnimation(layer);
    }
  };

  layer._ticker = ticker;
  layer._animation = animate;

  ticker.add(animate);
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
  stopLeafAnimation(layer);

  layer.removeChildren().forEach((child) => child.destroy());

  if (!config) return;

  const { left, soilY } = config.interior;

  const plant = drawLeaves();

  plant.container.position.set(
    DESIGN_WIDTH / 2 + offsetX,
    0
  );

  layer.addChild(plant.container);

  layer.scale.set(0.30);
  layer.position.set(left, soilY + offsetY);

  layer._plant = plant;
  layer._leafPhase = 0;

  layer.setPhase = (phase, ticker) => {
    const nextPhase = Math.max(0, Math.min(1, phase));

    // Jangan mengulang animasi ketika phase tidak berubah.
    if (nextPhase === layer._leafPhase) return;

    layer._leafPhase = nextPhase;

    if (nextPhase === 0) {
      stopLeafAnimation(layer);

      layer.visible = false;

      plant.stems.scale.y = 0;
      plant.foliage.scale.set(0.15);
      plant.foliage.alpha = 0;
      plant.foliage.rotation = 0;

      return;
    }

    playLeafGrowth(layer, ticker);
  };

  layer.visible = false;
}