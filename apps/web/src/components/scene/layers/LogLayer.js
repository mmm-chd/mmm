import { Container, Graphics } from "pixi.js";

const DESIGN_WIDTH = 960;
const P = 3; // ukuran 1 "pixel"
const DIM = 0.68; // 1 = terang asli, makin kecil makin gelap

const C = {
  bark: [0x38291c, 0x574029, 0x77593a, 0x9a7a52, 0xbb9d70],
  wood: 0xb08b5c, ring: 0x7a5a3a,
  mossDark: 0x34601c, moss: 0x5a9424, mossLight: 0x8cc431, shine: 0xb4de45,
  leaf: 0x4f8f45, leafLight: 0x8abf6a,
};

// Gelapkan warna supaya terkesan berada di belakang.
function shade(color) {
  const r = Math.round(((color >> 16) & 255) * DIM);
  const g = Math.round(((color >> 8) & 255) * DIM);
  const b = Math.round((color & 255) * DIM);
  return (r << 16) | (g << 8) | b;
}

function createRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

// (0,0) = tengah bawah, y positif ke atas.
function drawLog() {
  const cells = new Map();
  const random = createRandom(9753);

  const set = (x, y, color) => {
    if (y >= 0) cells.set(`${Math.round(x)},${Math.round(y)}`, color);
  };

  // Batang kayu dari titik a ke titik b, dengan serat searah batang.
  const log = ([ax, ay], [bx, by], r1, r2) => {
    const length = Math.hypot(bx - ax, by - ay);
    const ux = (bx - ax) / length;
    const uy = (by - ay) / length;
    const grain = Array.from({ length: 600 }, random);

    for (let x = Math.min(ax, bx) - r2; x <= Math.max(ax, bx) + r2; x++) {
      for (let y = Math.min(ay, by) - r2; y <= Math.max(ay, by) + r2; y++) {
        const along = (x - ax) * ux + (y - ay) * uy;
        if (along < 0 || along > length) continue;

        const across = -(x - ax) * uy + (y - ay) * ux; // + = sisi atas
        const radius =
          r1 + (r2 - r1) * (along / length) + Math.sin(along * 0.23) * 1.6;
        if (Math.abs(across) > radius) continue;

        const lane = Math.floor((across + 30) / 3);
        const piece = Math.floor((along + lane * 5) / 9);
        const noise = grain[(lane * 31 + piece) % grain.length];
        let tone = Math.floor(((across / radius + 1) / 2) * 3 + noise * 2);
        if (noise < 0.12 || Math.abs(across) > radius - 1) tone = 0;

        set(x, y, C.bark[Math.max(0, Math.min(4, tone))]);
      }
    }
  };

  // Penampang ujung kayu.
  const cut = (cx, cy, r) => {
    for (let x = -r; x <= r; x++) {
      for (let y = -r; y <= r; y++) {
        const d = Math.hypot(x * 1.5, y);
        if (d > r) continue;
        const color =
          d > r - 2 ? C.bark[1] : Math.floor(d) % 4 === 0 ? C.ring : C.wood;
        set(cx + x + Math.round(y * 0.35), cy + y, color);
      }
    }
  };

  const mossPatch = (cx, cy, rx, ry) => {
    for (let x = -rx; x <= rx; x++) {
      const edge = Math.sqrt(1 - (x / (rx + 1)) ** 2);
      const top = Math.round(ry * edge + random() * 3);
      const bottom = -Math.round(ry * 0.6 * edge + random() * 2);
      for (let y = bottom; y <= top; y++) {
        const level = (y - bottom) / (top - bottom || 1) + random() * 0.4;
        const color =
          level > 1.05 ? C.shine
            : level > 0.75 ? C.mossLight
              : level > 0.35 ? C.moss : C.mossDark;
        set(cx + x, cy + y, color);
      }
    }
  };

  // Cabang belakang, lalu batang utama yang menyerong.
  log([20, 32], [66, 66], 11, 8);
  cut(66, 66, 8);
  log([-70, 68], [76, 14], 15, 18);
  cut(-70, 68, 15);

  // Lumut di punggung kayu: [x, y, lebar, tebal].
  [
    [-52, 75, 16, 5], [-33, 69, 11, 5], [-6, 58, 13, 4],
    [48, 62, 10, 4], [58, 33, 6, 2],
  ].forEach(([x, y, rx, ry]) => mossPatch(x, y, rx, ry));

  // Sulur daun bulat menjuntai.
  for (const [x, y, length] of [
    [-56, 70, 26], [-38, 62, 18], [-12, 52, 32], [0, 48, 22], [52, 56, 15],
  ]) {
    for (let d = 0; d < length; d++) {
      const vx = x + Math.round(Math.sin(d * 0.3) * 1.5);
      set(vx, y - d, C.mossDark);
      if (d % 5 === 3) {
        const side = d % 10 === 3 ? 1 : -2;
        for (let i = 0; i < 2; i++) {
          set(vx + side + i, y - d, C.leaf);
          set(vx + side + i, y - d + 1, C.leafLight);
        }
      }
    }
  }

  // Rumpun daun runcing yang menempel di kayu.
  for (const [tx, ty] of [[-15, 12], [-10, 22], [-3, 27], [6, 21], [13, 16], [17, 7]]) {
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const x = 14 + tx * t;
      const y = 44 + ty * Math.sin(t * 1.9);
      set(x, y, C.leafLight);
      if (t < 0.7) set(x + 1, y, C.leaf);
    }
  }

  // Lumut di tanah.
  // [[-48, 2, 15, 5], [-20, 1, 14, 4], [44, 2, 13, 5], [74, 1, 12, 4]]
  //   .forEach(([x, y, rx, ry]) => mossPatch(x, y, rx, ry));

  const graphic = new Graphics();
  for (const [key, color] of cells) {
    const [x, y] = key.split(",").map(Number);
    graphic.rect(x * P, -(y + 1) * P, P, P).fill(shade(color));
  }
  return graphic;
}


export function createLogLayer(config, options = {}) {
  const layer = new Container();
  updateLogLayer(layer, config, options);
  return layer;
}
export function updateLogLayer(
  layer,
  config,
  {
    offsetX = 450,
    offsetY = -35,
    tilt = -10,
  } = {}
) {
  layer.removeChildren().forEach((child) => child.destroy());

  if (!config) return;

  const { left, right, soilY } = config.interior;
  const logGraphic = drawLog();

  const centerX = (right - left) / 2;

  logGraphic.position.set(centerX + offsetX, 0);

  // Derajat ke radian
  logGraphic.rotation = (tilt * Math.PI) / 180;

  layer.addChild(logGraphic);

  layer.scale.set(0.60);
  layer.position.set(left, soilY + offsetY);
}
