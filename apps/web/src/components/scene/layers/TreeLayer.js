import { Container, Graphics } from "pixi.js";

const DESIGN_WIDTH = 960;
const P = 3; // ukuran 1 "pixel"

const C = {
  trunk: 0x2b2a1c, trunkLight: 0x4a4528, trunkBack: 0x46502f,
  leafShadow: 0x365c1e, leafDark: 0x4f7d22, leaf: 0x75a62a,
  leafLight: 0x9cc834, leafShine: 0xc0df4c,
  mossShadow: 0x203a18, mossDark: 0x30551d, moss: 0x4b7a24,
  mossLight: 0x76a52f,
  rock: 0x73786f, rockLight: 0x9a9e92, rockDark: 0x4a4f48,
};

function createRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

// (0,0) = tengah bawah gundukan, y positif ke atas.
function drawForest() {
  const cells = new Map();
  const random = createRandom(1357);

  const set = (x, y, color) =>
    cells.set(`${Math.round(x)},${Math.round(y)}`, color);

  // Tinggi permukaan gundukan di posisi x.
  const bump = (x, center, height, spread) =>
    height * Math.exp(-(((x - center) / spread) ** 2));

  const ground = (x) =>
    Math.round(
      Math.max(
        bump(x, -22, 20, 22),
        bump(x, 4, 17, 20),
        bump(x, 30, 12, 18),
        4
      )
    );

  // Rumpun daun/lumut padat: terang di atas, gelap di bawah.
  const clump = (cx, cy, rx, ry, colors) => {
    const [shadow, dark, mid, light] = colors;

    for (let x = -rx; x <= rx; x++) {
      const edge = Math.sqrt(1 - (x / (rx + 1)) ** 2);
      const top = Math.round(ry * edge + random() * 2);
      const bottom = -Math.round(ry * 0.6 * edge + random() * 1.5);

      for (let y = bottom; y <= top; y++) {
        const level = (y - bottom) / (top - bottom || 1) + (random() - 0.5) * 0.4;
        const color =
          level > 0.75 ? light
            : level > 0.45 ? mid
              : level > 0.18 ? dark : shadow;
        if (cy + y >= 0) set(cx + x, cy + y, color);
      }
    }
  };

  const LEAF = [C.leafShadow, C.leafDark, C.leaf, C.leafLight];
  const BRIGHT = [C.leafDark, C.leaf, C.leafLight, C.leafShine];
  const MOSS = [C.mossShadow, C.mossDark, C.moss, C.mossLight];

  // Gundukan tanah berlumut.
  // for (let x = -50; x <= 50; x++) {
  //   for (let y = 0; y <= ground(x); y++) {
  //     set(x, y, random() > 0.5 ? C.mossShadow : C.mossDark);
  //   }
  // }

  const trunk = (x, height, width, color) => {
    const base = ground(x) - 3;
    for (let y = base; y <= height; y++) {
      const flare = y < base + 7 ? Math.ceil((base + 7 - y) / 3) : 0;
      const w = width + flare;
      for (let k = 0; k < w; k++) {
        const light = k === 0 && color === C.trunk;
        set(x - Math.floor(w / 2) + k, y, light ? C.trunkLight : color);
      }
    }
  };

  // Tajuk bertingkat: cabang tipis lalu daun rimbun.
  const crown = (x, tiers, colors) => {
    for (const [dx, y, rx, ry] of tiers) {
      for (let i = 0; i <= Math.abs(dx); i++) {
        set(x + Math.sign(dx) * i, y - 4 + Math.round(i * 0.25), C.trunk);
      }
      clump(x + dx, y, rx, ry, colors);
      clump(x + dx - Math.round(rx * 0.4), y + 2, Math.round(rx * 0.5), ry, colors);
      clump(x + dx + Math.round(rx * 0.45), y - 1, Math.round(rx * 0.5), ry, colors);
    }
  };

  // Pohon belakang.
  trunk(-4, 80, 3, C.trunkBack);
  trunk(13, 76, 3, C.trunkBack);
  crown(-4, [[0, 82, 14, 5]], LEAF);
  crown(13, [[2, 77, 12, 4]], LEAF);

  // Batang kecil tanpa daun.
  trunk(-42, 28, 1, C.trunk);
  trunk(-14, 48, 1, C.trunk);

  // Pohon kiri tinggi.
  trunk(-29, 72, 4, C.trunk);
  crown(-29, [[-5, 46, 9, 3], [8, 56, 11, 3], [-6, 68, 15, 5], [2, 75, 17, 5]], LEAF);

  // Pohon tengah, paling tinggi.
  trunk(-11, 84, 6, C.trunk);
  crown(-11, [[-10, 80, 16, 5], [12, 83, 18, 5], [0, 89, 20, 6]], BRIGHT);

  // Pohon kanan.
  trunk(29, 66, 5, C.trunk);
  crown(29, [[10, 36, 11, 3], [-6, 45, 10, 3], [7, 52, 15, 4], [-3, 61, 16, 4], [0, 69, 10, 4]], BRIGHT);

  // Pohon depan, paling pendek.
  trunk(8, 50, 3, C.trunk);
  crown(8, [[-6, 47, 13, 4], [5, 51, 12, 4], [0, 55, 9, 3]], BRIGHT);

  // Batu.
  for (let x = -6; x <= 6; x++) {
    const top = Math.round(5 * Math.sqrt(1 - (x / 7) ** 2));
    for (let y = 0; y <= top; y++) {
      const color = y >= top - 1 ? C.rockLight : x > 2 ? C.rockDark : C.rock;
      set(x - 3, ground(x - 3) - 2 + y, color);
    }
  }

  // Semak dan lumut menutupi gundukan.
  // [
  //   [-38, 11, 9, 5], [-23, 18, 10, 5], [14, 14, 9, 5], [2, 11, 8, 4],
  //   [40, 7, 10, 5], [-44, 3, 7, 4], [-27, 6, 13, 5], [-6, 4, 12, 5],
  //   [16, 3, 12, 4], [32, 3, 13, 4], [47, 2, 6, 3],
  // ].forEach(([x, y, rx, ry]) => clump(x, y, rx, ry, MOSS));

  // Daun kecil di sela lumut.
  // for (let i = 0; i < 55; i++) {
  //   const x = Math.round(random() * 90 - 45);
  //   const y = Math.round(random() * ground(x)) + 2;
  //   set(x, y, C.leafLight);
  //   set(x + 1, y + 1, C.leafLight);
  //   set(x - 1, y + 1, C.leaf);
  // }

  const graphic = new Graphics();
  for (const [key, color] of cells) {
    const [x, y] = key.split(",").map(Number);
    graphic.rect(x * P, -(y + 1) * P, P, P).fill(color);
  }
  return graphic;
}

export function createTreeLayer(config, groups = []) {
  const layer = new Container();
  updateTreeLayer(layer, config, groups);
  return layer;
}

export function updateTreeLayer(
  layer,
  config,
  groups = [{ offsetX: -342, offsetY: 0, scale: 1 }]
) {
  layer.removeChildren().forEach((child) => child.destroy());

  if (!config) return;

  const { left, soilY } = config.interior;

  layer.position.set(left, soilY);

  for (const {
    offsetX = -342,
    offsetY = 0,
    scale = 1,
  } of groups) {
    const forest = drawForest();

    forest.position.set(
      DESIGN_WIDTH / 2 + offsetX,
      offsetY
    );

    forest.scale.set(scale);
    layer.addChild(forest);
  }

  layer.scale.set(1);
}

