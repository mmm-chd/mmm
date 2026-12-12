import { Container, Graphics } from "pixi.js";

const DESIGN_WIDTH = 960;
const P = 3; // ukuran 1 "pixel"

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

const MOSS = {
  deep: 0x2a4a1b, dark: 0x3d6a22, base: 0x579033,
  light: 0x7fb340, shine: 0xa6d155,
};

function createRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

// (0,0) = tengah bawah, y positif ke atas.
function drawBamboo() {
  const cells = new Map();
  const random = createRandom(4321);

  const set = (x, y, color) => {
    if (y >= 0) cells.set(`${Math.round(x)},${Math.round(y)}`, color);
  };

  const HALF = 58; // setengah lebar hamparan

  // Tinggi lumut di bawah rumpun.
  const mossHeight = (x) =>
    Math.max(
      2,
      Math.round(8 * Math.sqrt(Math.max(0, 1 - (x / (HALF + 6)) ** 2)))
    );

  // Daun ramping runcing, melengkung sedikit ke bawah.
  const leaf = (cx, cy, length, angle, colors) => {
    const rad = (angle * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const flat = Math.abs(cos) > Math.abs(sin);

    for (let i = 0; i <= length; i++) {
      const droop = (i * i) / (length * 9);
      const x = cx + cos * i;
      const y = cy + sin * i - droop;
      const color = i > length * 0.7 ? colors[2] : colors[1];

      set(x, y, color);
      if (i > 0 && i < length - 1) {
        if (flat) set(x, y + 1, colors[0]);
        else set(x + 1, y, colors[0]);
      }
    }
  };

  const sprig = (x, y, side, depth) => {
    const colors = LEAF[depth];
    const base = side > 0 ? 20 : 160;

    // Cabang pendek, lalu tiga daun di ujungnya.
    const length = 4 + Math.floor(random() * 4);
    for (let i = 0; i < length; i++) {
      set(x + side * i, y + Math.floor(i * 0.4), colors[0]);
    }

    const tx = x + side * length;
    const ty = y + Math.floor(length * 0.4);

    for (let k = 0; k < 3; k++) {
      const angle = base + (random() - 0.5) * 80 - side * k * 12;
      leaf(tx, ty, 5 + Math.floor(random() * 4), angle, colors);
    }
  };

  // Buluh dikelompokkan per kedalaman: belakang digambar duluan.
  const culms = [];
  for (let i = 0; i < 80; i++) {
    const x = (random() + random() + random() - 1.5) * (HALF * 0.9);
    const dome = 1 - (x / (HALF + 4)) ** 2;
    culms.push({
        x,
        height: Math.round(48 + dome * 52 + random() * 12),
        lean: 3,
        depth: Math.floor(random() * 3),
    });
  }

  for (let depth = 0; depth < 3; depth++) {
    const group = culms.filter((c) => c.depth === depth);

    for (const culm of group) {
      const base = mossHeight(culm.x) - 2;

      for (let y = base; y <= culm.height; y++) {
        const x = culm.x + (culm.lean * y) / culm.height;
        const colors = CULM[depth];
        const isNode = y % 11 === 0;

        set(x, y, isNode ? NODE : colors[1]); // sisi terang
        if (depth > 0) set(x + 1, y, isNode ? NODE : colors[0]); // sisi gelap
        }
    }

    for (const culm of group) {
        // Daun mulai lebih tinggi dan lebih jarang. Buluh depan paling bersih.
        const start = depth === 2 ? 0.82 : 0.68;

        for (
            let y = culm.height * start;
            y <= culm.height;
            y += 6 + random() * 5
        ) {
            const x = culm.x + (culm.lean * y) / culm.height;
            sprig(x, y, random() > 0.5 ? 1 : -1, depth);
        }

        // Pucuk.
        const topX = culm.x + culm.lean;
            const tipLeaves = depth === 2 ? 2 : 3;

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

  // Lumut di depan pangkal buluh.
//   for (let x = -HALF - 6; x <= HALF + 6; x++) {
//     const top = mossHeight(x) + (random() > 0.6 ? 1 : 0);

//     for (let y = 1; y <= top; y++) {
//       const depth = top - y;
//       let color = MOSS.base;
//       if (depth === 0) color = random() > 0.5 ? MOSS.light : MOSS.shine;
//       else if (depth === 1) color = MOSS.light;
//       else if (y < 3) color = MOSS.deep;
//       else if (random() > 0.75) color = MOSS.dark;

//       set(x, y, color);
//     }
//   }

  // Pakis kecil di sisi kiri, seperti di referensi.
//   for (let i = 0; i < 12; i++) {
//     const stemX = -HALF - 2 + i;
//     const stemY = mossHeight(-HALF) + Math.round(i * 0.55);
//     set(stemX, stemY, MOSS.dark);

//     if (i > 1) {
//       for (let k = 1; k <= 3; k++) {
//         const len = Math.max(1, 4 - Math.abs(i - 6) / 2);
//         set(stemX, stemY + k, LEAF[2][1 + (k % 2)]);
//         set(stemX - 1, stemY + k - 1, LEAF[1][1]);
//         if (k <= len) set(stemX + 1, stemY - k + 2, LEAF[2][2]);
//       }
//     }
//   }

  const graphic = new Graphics();
  for (const [key, color] of cells) {
    const [x, y] = key.split(",").map(Number);
    graphic.rect(x * P, -(y + 1) * P, P, P).fill(color);
  }
  return graphic;
}


export function createBambooLayer(config, groups = []) {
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
  groups = [
    { offsetX: -120, offsetY: -20, scale: 0.90 },
  ]
) {
  layer.removeChildren().forEach((child) => child.destroy());

  if (!config) return;

  const { left, soilY } = config.interior;

  layer.position.set(left, soilY);

  for (const {
    offsetX = -120,
    offsetY = -20,
    scale = 0.90,
  } of groups) {
    const bamboo = drawBamboo();

    bamboo.position.set(
      DESIGN_WIDTH / 2 + offsetX,
      offsetY
    );

    bamboo.scale.set(scale);
    layer.addChild(bamboo);
  }
}
