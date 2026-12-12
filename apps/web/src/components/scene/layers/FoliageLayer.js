import { Container, Graphics } from "pixi.js";
import { stageForPoints } from "@/domain/growth";

const SOIL_Y = 365;
const DESIGN_WIDTH = 960;
const P = 3; // ukuran 1 "pixel"

const C = {
  dark: 0x3f6b35,
  mid: 0x5c9134,
  light: 0x7aab39,
  shine: 0x9cc44a,
};

// Bentuk dasar daun (baris pertama = atas).
const SMALL = ["XXX.", "XXXX", ".XXX"];
const POINT = ["...XX", ".XXXX", "XXXX.", "XXX.."];
const ROUND = [".XXX.", "XXXXX", "XXXXX", ".XXX."];
const BIG = ["...XXX", ".XXXXX", "XXXXXX", "XXXXX.", ".XXX.."];

function createRandom(seed) {
  let value = (Math.abs(Math.floor(seed)) % 2147483646) + 1;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

// Kanvas pixel: (0,0) = pangkal tanaman, y positif ke atas.
function createSprite() {
  const cells = new Map();

  function set(x, y, color) {
    cells.set(`${Math.round(x)},${Math.round(y)}`, color);
  }

  function rect(x, y, w, h, color) {
    for (let i = 0; i < w; i++) {
      for (let j = 0; j < h; j++) set(x + i, y + j, color);
    }
  }

  function stamp(shape, x, y, color, flip = false) {
    const w = shape[0].length;
    shape.forEach((line, row) => {
      for (let col = 0; col < w; col++) {
        if (line[flip ? w - 1 - col : col] !== "X") continue;
        set(
          Math.round(x) + col - Math.floor(w / 2),
          Math.round(y) + Math.floor(shape.length / 2) - row,
          color
        );
      }
    });
  }

  function line(x1, y1, x2, y2, color) {
    const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      set(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, color);
    }
  }

  function render(parent, originX, originY) {
    const graphic = new Graphics();
    for (const [key, color] of cells) {
      const [x, y] = key.split(",").map(Number);
      graphic
        .rect(originX + x * P, originY - (y + 1) * P, P, P)
        .fill(color);
    }
    parent.addChild(graphic);
  }

  return { set, rect, stamp, line, render };
}

// Gundukan daun bulat bertumpuk.
function mound(s, random, cx, rx, ry) {
  for (let x = -rx; x <= rx; x++) {
    const top = Math.round(ry * Math.sqrt(1 - (x / (rx + 1)) ** 2));
    s.rect(cx + x, 0, 1, top, C.dark);
  }

  // Daun runcing di tepi atas.
  for (let a = 0.5; a < 2.8; a += 0.55) {
    s.stamp(
      POINT,
      cx + Math.cos(a) * rx,
      Math.sin(a) * ry + 1,
      random() > 0.5 ? C.dark : C.mid,
      a > 1.57
    );
  }

  // Daun bulat disusun selang-seling, ada celah gelap.
  let row = 0;
  for (let y = ry - 3; y >= 2; y -= 4, row++) {
    const half = rx * Math.sqrt(1 - (y / (ry + 1)) ** 2) - 2;
    for (let x = -half + (row % 2) * 3; x <= half; x += 6) {
      const color = random() > 0.65 ? C.light : C.mid;
      s.stamp(ROUND, cx + x, y, color);
      if (color === C.light) s.set(cx + x - 1, y + 1, C.shine);
    }
  }
}

// Tangkai tegak dengan daun berpasangan (mirip pakis).
function sprig(s, x, height, lean = 0, color = C.dark) {
  s.line(x, 0, x + lean, height, color);
  for (let y = 3; y < height - 1; y += 4) {
    const sx = x + (lean * y) / height;
    s.stamp(SMALL, sx - 3, y + 1, color);
    s.stamp(SMALL, sx + 3, y + 2, color, true);
  }
  s.stamp(SMALL, x + lean + 1, height + 1, C.mid, true);
}

// Tunas dengan dua daun besar.
function sprout(s, x, height, shape = BIG) {
  s.line(x, 0, x, height, C.dark);
  s.stamp(shape, x - 4, height * 0.6, C.dark, true);
  s.stamp(shape, x + 4, height, C.light);
}

// Rumput runcing.
function blades(s, x, height) {
  s.line(x, 0, x - 4, height * 0.7, C.dark);
  s.line(x, 0, x - 1, height, C.mid);
  s.line(x + 1, 0, x + 3, height * 0.85, C.dark);
  s.line(x + 1, 0, x + 6, height * 0.5, C.mid);
}

// ==========================================
// TANAMAN UTAMA
// ==========================================

const PLANTS = {
  fern(s, r, stage) {
    sprig(s, 0, 7 + stage * 6, 1);
    if (stage >= 2) sprig(s, -6, stage * 5, -3, C.mid);
    mound(s, r, 1, 3 + stage * 2, 2 + stage);
  },
  flower(s, r, stage) {
    const h = 5 + stage * 5;
    sprout(s, 0, h, SMALL);
    if (stage >= 3) {
      s.stamp(ROUND, 0, h + 3, 0xe5b5a0);
      s.rect(-1, h + 2, 2, 2, 0xf3d47c);
    }
    mound(s, r, 0, 2 + stage * 2, 1 + stage);
  },
  moss(s, r, stage) {
    mound(s, r, 0, 3 + stage * 3, 3 + stage * 2);
    if (stage >= 2) sprout(s, 4, 5 + stage * 3, SMALL);
  },
  mushroom(s, r, stage) {
    mound(s, r, 0, 4 + stage * 2, 2 + stage);
    [[0, 11], [-7, 8], [7, 7]].slice(0, stage).forEach(([x, h]) => {
      s.rect(x - 1, 0, 2, h, 0xd9c39b);
      s.rect(x - 4, h, 8, 2, 0xa95e49);
      s.rect(x - 2, h + 2, 4, 1, 0xd98a65);
    });
  },
  cactus(s, r, stage) {
    const h = 6 + stage * 4;
    s.rect(-2, 0, 4, h, C.mid);
    s.rect(-1, h, 2, 1, C.light);
    if (stage >= 2) {
      s.rect(-6, 6, 4, 2, C.mid);
      s.rect(-6, 8, 2, 4, C.light);
    }
    if (stage >= 3) {
      s.rect(2, 9, 4, 2, C.mid);
      s.rect(4, 11, 2, 5, C.light);
    }
    mound(s, r, 0, 3 + stage, 3);
  },
  succulent(s, r, stage) {
    const k = stage + 1;
    s.stamp(POINT, -k * 2, k, C.dark, true);
    s.stamp(POINT, k * 2, k, C.dark);
    s.stamp(BIG, -k, k * 2, C.mid, true);
    s.stamp(BIG, k, k * 2, C.mid);
    s.stamp(ROUND, 0, k + 1, C.light);
  },
  "broad-leaf"(s, r, stage) {
    sprout(s, 0, 7 + stage * 5);
    if (stage >= 2) s.stamp(BIG, -3, 9 + stage * 5, C.mid, true);
    if (stage >= 3) sprout(s, 7, 11);
    mound(s, r, 0, 3 + stage * 2, 2 + stage);
  },
};

function drawPlant(parent, plant, config, scale) {
  const slot = Math.max(0, Math.min(5, plant.slot ?? 0));
  const plantSlot = config.plantSlots[slot];
  if (!plantSlot) return;

  const x = (plantSlot.x - config.interior.left) / scale;
  const stage = Math.max(
    0,
    Math.min(
      3,
      typeof plant.stage === "number"
        ? plant.stage
        : stageForPoints(plant.points ?? 0)
    )
  );

  const s = createSprite();

  if (stage === 0) {
    sprout(s, 0, 3, SMALL);
  } else {
    const draw = PLANTS[plant.species] ?? PLANTS.fern;
    draw(s, createRandom(slot * 97 + 11), stage);
  }

  s.render(parent, x, SOIL_Y);
}

// ==========================================
// VEGETASI PINGGIR
// ==========================================

// Rambatan menjuntai di sisi dalam jar.
function drawVine(parent, x, topY, length, direction) {
  const s = createSprite();
  const cells = Math.floor(length / P);
  let prevX = 0;

  for (let d = 1; d <= cells; d++) {
    const vx = Math.round(Math.sin(d * 0.18) * 3);
    s.line(prevX, -d + 1, vx, -d, C.dark);
    prevX = vx;

    if (d % 7 === 0) {
      const side = d % 14 === 0 ? -1 : 1;
      const shape = d % 21 === 0 ? POINT : SMALL;
      const color = side === direction ? C.mid : C.dark;
      s.stamp(shape, vx + side * 3, -d, color, side < 0);
    }
  }

  s.render(parent, x, topY);
}

function drawEdgeFoliage(parent, config, scale) {
  const { soilY, top } = config.interior;
  const height = (soilY - top) / scale; // tinggi jar dalam skala desain
  const topY = SOIL_Y - height + 12;

  drawVine(parent, 28, topY, height * 0.8, 1);
  drawVine(parent, DESIGN_WIDTH - 28, topY, height * 0.65, -1);

  // Kiri dan kanan sengaja dibuat beda susunan.
  const groups = [
    [62, (s, r) => { sprig(s, -4, 24, -2); mound(s, r, 2, 14, 11); }],
    [160, (s, r) => { sprout(s, 0, 11); mound(s, r, -4, 8, 6); }],
    [245, (s) => blades(s, 0, 11)],
    [715, (s, r) => { blades(s, 7, 10); mound(s, r, -2, 7, 5); }],
    [805, (s, r) => { sprig(s, 3, 17, 3, C.mid); mound(s, r, -3, 9, 7); }],
    [898, (s, r) => { sprout(s, -8, 18); mound(s, r, 1, 13, 12); }],
  ];

  groups.forEach(([x, build], i) => {
    const s = createSprite();
    build(s, createRandom(i * 131 + 7));
    s.render(parent, x, SOIL_Y);
  });
}

// ==========================================
// EXPORTED LAYER
// ==========================================

export function createFoliageLayer(plants = [], config) {
  const foliage = new Container();
  updateFoliageLayer(foliage, plants, config);
  return foliage;
}

export function updateFoliageLayer(foliage, plants = [], config) {
  foliage.removeChildren().forEach((child) => child.destroy());

  if (!config) return;

  const { left, right, soilY } = config.interior;
  const scale = (right - left) / DESIGN_WIDTH;

  foliage.scale.set(scale);
  foliage.position.set(left, soilY - SOIL_Y * scale);

  drawEdgeFoliage(foliage, config, scale);
  plants.forEach((plant) => drawPlant(foliage, plant, config, scale));
}
