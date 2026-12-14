
import { Container, Graphics } from "pixi.js";

const DESIGN_WIDTH = 960;
const P = 3;

// Per kedalaman: 0 = belakang (redup), 2 = depan (terang).
const CULM = [
  [0x7a5230, 0x93622f],
  [0x9a6532, 0xb77a38],
  [0xb97a35, 0xd49243],
];

const NODE = 0x6a4527;

const LEAF = [
  [0x4f8630, 0x6a9f35, 0x86b941],
  [0x669c33, 0x86bb3c, 0xa6cf4f],
  [0x7fb339, 0xa8d24f, 0xc9e56d],
];

const DEFAULT_GROUPS = [
  { offsetX: -120, offsetY: -20, scale: 0.9 },
];

function createRandom(seed) {
  let value = seed;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function adjustColor(color, factor = 0.8) {
  const r = Math.round(((color >> 16) & 0xff) * factor);
  const g = Math.round(((color >> 8) & 0xff) * factor);
  const b = Math.round((color & 0xff) * factor);

  return (r << 16) | (g << 8) | b;
}

// (0,0) = tengah bawah, y positif ke atas.
function drawBamboo() {
  const culmCells = new Map();
  const leafCells = new Map();

  const random = createRandom(4321);

  const setCulm = (x, y, color) => {
    if (y >= 0) {
      culmCells.set(
        `${Math.round(x)},${Math.round(y)}`,
        adjustColor(color, 0.78)
      );
    }
  };

  const setLeaf = (x, y, color) => {
    if (y >= 0) {
      leafCells.set(
        `${Math.round(x)},${Math.round(y)}`,
        adjustColor(color, 0.78)
      );
    }
  };

  const HALF = 58;

  const leaf = (cx, cy, length, angle, colors) => {
    const rad = (angle * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const flat = Math.abs(cos) > Math.abs(sin);

    for (let i = 0; i <= length; i++) {
      const droop = (i * i) / (length * 9);

      const x = cx + cos * i;
      const y = cy + sin * i - droop;

      const color = i > length * 0.7
        ? colors[2]
        : colors[1];

      setLeaf(x, y, color);

      if (i > 0 && i < length - 1) {
        if (flat) {
          setLeaf(x, y + 1, colors[0]);
        } else {
          setLeaf(x + 1, y, colors[0]);
        }
      }
    }
  };

  const sprig = (x, y, side, depth) => {
    const colors = LEAF[depth];
    const base = side > 0 ? 20 : 160;

    const length = 4 + Math.floor(random() * 4);

    // Cabang kecil.
    for (let i = 0; i < length; i++) {
      setLeaf(
        x + side * i,
        y + Math.floor(i * 0.4),
        colors[0]
      );
    }

    const tx = x + side * length;
    const ty = y + Math.floor(length * 0.4);

    // Tiga daun pada ujung cabang.
    for (let k = 0; k < 3; k++) {
      const angle =
        base + (random() - 0.5) * 80 - side * k * 12;

      leaf(
        tx,
        ty,
        5 + Math.floor(random() * 4),
        angle,
        colors
      );
    }
  };

  // Membuat buluh dengan variasi tinggi dan kedalaman.
  const culms = [];

  for (let i = 0; i < 80; i++) {
    const x =
      (random() + random() + random() - 1.5) *
      (HALF * 0.9);

    const dome = 1 - (x / (HALF + 4)) ** 2;

    culms.push({
      x,
      height: Math.round(
        48 + dome * 52 + random() * 12
      ),
      lean: 3,
      depth: Math.floor(random() * 3),
    });
  }

  // Batang digambar berdasarkan kedalaman.
  for (let depth = 0; depth < 3; depth++) {
    const group = culms.filter(
      (culm) => culm.depth === depth
    );

    for (const culm of group) {
      const base = Math.max(
        0,
        Math.round(
          8 * Math.sqrt(
            Math.max(
              0,
              1 - (culm.x / (HALF + 4)) ** 2
            )
          )
        ) - 2
      );

      for (let y = base; y <= culm.height; y++) {
        const x =
          culm.x + (culm.lean * y) / culm.height;

        const colors = CULM[depth];
        const isNode = y % 11 === 0;

        setCulm(
          x,
          y,
          isNode ? NODE : colors[1]
        );

        if (depth > 0) {
          setCulm(
            x + 1,
            y,
            isNode ? NODE : colors[0]
          );
        }
      }
    }

    // Daun dan ranting masuk tahap kedua.
    for (const culm of group) {
      const start = depth === 2 ? 0.82 : 0.68;

      for (
        let y = culm.height * start;
        y <= culm.height;
        y += 6 + random() * 5
      ) {
        const x =
          culm.x + (culm.lean * y) / culm.height;

        sprig(
          x,
          y,
          random() > 0.5 ? 1 : -1,
          depth
        );
      }

      // Pucuk bambu.
      const topX = culm.x + culm.lean;

      for (let k = 0; k < 2; k++) {
        leaf(
          topX,
          culm.height,
          5 + Math.floor(random() * 4),
          55 + k * 50 + random() * 20,
          LEAF[depth]
        );
      }
    }
  }

  // Mengubah pixel map menjadi Graphics.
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

  const container = new Container();

  const culmGraphic = createGraphic(culmCells);
  const leafGraphic = createGraphic(leafCells);

  container.addChild(culmGraphic);
  container.addChild(leafGraphic);

  return {
    container,
    culms: culmGraphic,
    leaves: leafGraphic,
  };
}

// Membuat layer utama bambu.
export function createBambooLayer(
  config,
  groups = DEFAULT_GROUPS
) {
  const layer = new Container();

  updateBambooLayer(layer, config, groups);

  return layer;
}

// offsetX: negatif = kiri, positif = kanan.
// offsetY: negatif = atas, positif = bawah.
// scale: ukuran masing-masing rumpun.
export function updateBambooLayer(
  layer,
  config,
  groups = DEFAULT_GROUPS
) {
  layer.removeChildren().forEach((child) => {
    child.destroy({ children: true });
  });

  layer._bambooGroups = [];

  if (!config) return layer;

  const { left, soilY } = config.interior;

  layer.position.set(left, soilY);

  for (const {
    offsetX = -120,
    offsetY = -20,
    scale = 0.9,
    tint = 0xffffff,
    alpha = 1,
  } of groups) {
    const bamboo = drawBamboo();

    bamboo.container.position.set(
      DESIGN_WIDTH / 2 + offsetX,
      offsetY
    );

    bamboo.container.scale.set(scale);
    bamboo.container.alpha = alpha;

    bamboo.culms.tint = tint;
    bamboo.leaves.tint = tint;

    layer.addChild(bamboo.container);

    layer._bambooGroups.push(bamboo);
  }

  // Controller progres bambu.
  layer.setPhase = (phase = 0) => {
    const current = Math.max(
      0,
      Math.min(2, Math.floor(phase))
    );

    for (const bamboo of layer._bambooGroups) {
      bamboo.culms.visible = current >= 1;
      bamboo.leaves.visible = current >= 2;
    }
  };

  // Default: bambu belum muncul.
  layer.setPhase(0);

  return layer;
}
