import { Container, Graphics } from "pixi.js";

const DESIGN_WIDTH = 960;
const P = 2; // ukuran 1 "pixel" (dekorasi kecil)

const C = {
  stone: 0xb9bab4, light: 0xd8d8d1, dark: 0x8d908a, line: 0x62665f,
  base: 0x77786f, baseLight: 0x999a8f, baseDark: 0x53564e,
  hole: 0x3a3c34, glow: 0xf0cf78, moss: 0x5f8a34, mossLight: 0x8db144,
};

// Gambar lentera tegak. (0,0) = tengah bawah, y positif ke atas.
function buildLantern() {
  const cells = new Map();
  const set = (x, y, color) => cells.set(`${x},${y}`, color);

  // Balok batu: lebar bisa berubah dari bawah (h1) ke atas (h2).
  const block = (y1, y2, h1, h2 = h1) => {
    for (let y = y1; y <= y2; y++) {
      const t = y2 === y1 ? 0 : (y - y1) / (y2 - y1);
      const half = Math.round(h1 + (h2 - h1) * t);
      for (let x = -half; x <= half; x++) {
        let color = C.stone;
        if (x < -half + 3 || y === y2) color = C.light;
        if (x > half * 0.45) color = C.dark;
        if (y === y1 || Math.abs(x) === half) color = C.line;
        set(x, y, color);
      }
    }
  };

  // Batu alas pipih.
  for (let y = 0; y <= 5; y++) {
    const half = y < 3 ? 23 - (y === 0 ? 2 : 0) : 22 - (y - 2) * 2;
    for (let x = -half; x <= half; x++) {
      set(x, y, y >= 4 ? C.baseLight : y <= 1 ? C.baseDark : C.base);
    }
  }

  block(5, 10, 15, 13); // dudukan
  block(11, 16, 11, 7);
  block(17, 21, 11);
  block(22, 28, 6, 10);
  block(29, 37, 17); // kotak berukir
  block(38, 40, 14, 12);
  block(41, 53, 12); // ruang lampu

  // Ukiran.
  for (const cx of [-8, 8]) {
    for (let x = -5; x <= 5; x++) {
      set(cx + x, Math.abs(x) > 2 ? 34 : 33, C.line);
      set(cx + x, Math.abs(x) > 2 ? 31 : 32, C.line);
    }
  }

  // Dua jendela dengan cahaya hangat.
  for (const start of [-9, 2]) {
    for (let x = start; x < start + 8; x++) {
      for (let y = 43; y <= 50; y++) {
        const warm = y < 46 && x > start + 1 && x < start + 6;
        set(x, y, warm ? C.glow : C.hole);
      }
    }
  }

  // Atap dengan ujung melengkung ke atas.
  block(54, 57, 23);
  block(58, 64, 20, 8);
  for (const side of [-1, 1]) {
    for (const [x, y] of [[23, 58], [24, 58], [24, 59], [25, 59], [25, 60]]) {
      set(x * side, y, C.light);
    }
  }
  for (let y = 58; y <= 63; y++) set(0, y, C.line);

  block(65, 68, 8); // leher
  block(69, 75, 6, 8); // kelopak
  for (let y = 70; y <= 75; y++) {
    set(-3, y, C.line);
    set(3, y, C.line);
  }
  block(76, 78, 5);
  block(79, 80, 4, 2);

  // Lumut.
  // for (const [x, y] of [
  //   [-20, 4], [-19, 4], [-18, 5], [-17, 4], [14, 3], [15, 4], [16, 3],
  //   [-14, 6], [-13, 6], [-18, 57], [-17, 58], [-16, 58], [10, 36],
  // ]) {
  //   set(x, y, C.moss);
  //   set(x, y + 1, C.mossLight);
  // }

  return cells;
}

// Miringkan tanpa membuat pixel ikut berputar (tetap kotak tegas).
function tiltCells(cells, degrees) {
  const angle = (degrees * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const result = [];

  for (let x = -60; x <= 80; x++) {
    for (let y = -20; y <= 90; y++) {
      const sx = Math.round(x * cos - y * sin);
      const sy = Math.round(x * sin + y * cos);
      const color = cells.get(`${sx},${sy}`);
      if (color !== undefined) result.push({ x, y, color });
    }
  }

  return result;
}

function drawLantern(degrees) {
  const pixels = tiltCells(buildLantern(), degrees);
  const lowest = Math.min(...pixels.map((p) => p.y));
  const graphic = new Graphics();

  for (const { x, y, color } of pixels) {
    // Sedikit tertanam ke tanah supaya tidak terlihat melayang.
    graphic.rect(x * P, -(y - lowest - 1) * P, P, P).fill(color);
  }

  return graphic;
}

export function createLanternLayer(config, options) {
  const layer = new Container();
  updateLanternLayer(layer, config, options);
  return layer;
}

// offsetX: posisi dari tengah jar. tilt: derajat (+ kanan, - kiri).
export function updateLanternLayer(
  layer,
  config,
  { offsetX = -450, offsetY = -25, tilt = -7 } = {}
) {
  layer.removeChildren().forEach((child) => child.destroy());

  if (!config) return;

  const { left, right, soilY } = config.interior;
  const lantern = drawLantern(tilt);

  lantern.position.set(DESIGN_WIDTH / 2 + offsetX, 0);

  layer.addChild(lantern);
  layer.scale.set(0.55);
  layer.position.set(left, soilY + offsetY);
}
