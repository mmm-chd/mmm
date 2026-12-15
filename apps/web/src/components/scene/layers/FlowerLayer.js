import { Container, Graphics, GraphicsContext } from "pixi.js";

const P = 3; // ukuran 1 "pixel", sama dengan layer rumput

// Huruf: P = kelopak terang, p = kelopak dasar, s = bayangan,
// c = putik oranye, C = putik gelap, g = daun hijau.
const HEAD_STAGES = [
  // 0: kuncup
  [
    "..P..",
    ".pPp.",
    ".pPs.",
    ".psp.",
    "..s..",
  ],
  // 1: mulai terbuka
  [
    "P.....P",
    "pP.c.Pp",
    "pPpcpPs",
    ".pppps.",
    "..sps..",
  ],
  // 2: setengah mekar
  [
    "P.......P",
    "pP.ccc.Pp",
    ".pPpcpPs.",
    "..ppppps.",
    "...sss...",
  ],
  // 3: mekar penuh
  [
    "P....c....P",
    "pP.ccccc.Pp",
    ".pPpcCcpPs.",
    "..pppppps..",
    "....sss....",
  ],
];

const PETALS = [
  { P: 0xfffbe8, p: 0xf4e7b4, s: 0xcdb97c }, // krem
  { P: 0xfff2a0, p: 0xf0cf5a, s: 0xc89a2c }, // kuning
  { P: 0xffffff, p: 0xeef0f4, s: 0xb8bdd0 }, // putih
  { P: 0xdcd4f7, p: 0xb0a0e0, s: 0x7e6cb8 }, // ungu muda
];

// Bobot kemunculan tiap warna.
const PETAL_WEIGHTS = [0.4, 0.3, 0.15, 0.15];

const CENTER = { c: 0xf0902c, C: 0xc2601a };
const GREEN = { dark: 0x2f5a27, base: 0x47792f, light: 0x6aa23b };

function createRandom(seed) {
  let value = Math.abs(Math.floor(seed)) % 2147483647;
  if (!value) value = 1;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

// Konteks gambar dipakai ulang supaya ratusan bunga tetap ringan.
const contextCache = new Map();

function cached(key, build) {
  if (!contextCache.has(key)) {
    const context = new GraphicsContext();
    build(context);
    contextCache.set(key, context);
  }
  return contextCache.get(key);
}

// Pangkal kepala bunga ada di y = 0, sel tengah di x = 0..P.
function headContext(stage, petalIndex) {
  return cached(`head-${stage}-${petalIndex}`, (context) => {
    const rows = HEAD_STAGES[stage];
    const petal = PETALS[petalIndex];
    const left = -Math.floor(rows[0].length / 2) * P;

    rows.forEach((row, y) => {
      [...row].forEach((char, x) => {
        if (char === ".") return;
        const color = petal[char] ?? CENTER[char];
        context
          .rect(left + x * P, (y - rows.length) * P, P, P)
          .fill(color);
      });
    });
  });
}

function stemContext(height) {
  return cached(`stem-${height}`, (context) => {
    for (let y = 0; y < height; y++) {
      const color = Math.floor(y / 2) % 2 ? GREEN.base : GREEN.light;
      context.rect(0, -(y + 1) * P, P, P).fill(color);
    }
  });
}

// Dua helai daun kecil di pangkal batang.
function leavesContext() {
  return cached("leaves", (context) => {
    [[-1, 1], [-2, 2], [-2, 3], [-3, 3], [1, 1], [2, 2], [2, 3], [3, 3]]
      .forEach(([x, y], i) => {
        context
          .rect(x * P, -y * P, P, P)
          .fill(i % 4 === 3 ? GREEN.light : GREEN.dark);
      });
  });
}

function choosePetal(random) {
  let roll = random();
  for (let i = 0; i < PETAL_WEIGHTS.length; i++) {
    roll -= PETAL_WEIGHTS[i];
    if (roll <= 0) return i;
  }
  return 0;
}

function smooth(t) {
  return t * t * (3 - 2 * t);
}

export function createFlowerLayer({
  width = 960,
  height = 540,
  groundY = height,
  seed = 24680,
  bandHeight = 22, // seberapa tinggi area sebaran di atas permukaan rumput
  bloomDuration = 1.3, // detik per bunga
  autoBloom = false,
  offsetX = 0,
  offsetY = 0
} = {}) {
  const container = new Container();
  container.position.set(offsetX, offsetY);
  container.scale.set(0.5);
  const random = createRandom(seed);
  const flowers = [];

  // Sebar berkelompok ke seluruh lebar, seperti di referensi.
  const placed = [];
  let x = 10;

  while (x < width - 10) {
    const clusterSize = 1 + Math.floor(random() * 2);

    for (let i = 0; i < clusterSize; i++) {
      placed.push({
        x: Math.max(6, Math.min(width - 6, x + (random() - 0.5) * 34)),
        y: groundY - 2 - random() * bandHeight,
      });
    }

    x += 16 + random() * 22;
  }

  // Yang di belakang digambar lebih dulu.
  placed.sort((a, b) => a.y - b.y);

  for (const spot of placed) {
    const flower = new Container();
    const stemHeight = 5 + Math.floor(random() * 6);
    const petal = choosePetal(random);

    const stem = new Graphics(stemContext(stemHeight));
    const leaves = new Graphics(leavesContext());
    const heads = HEAD_STAGES.map((_, stage) => {
      const head = new Graphics(headContext(stage, petal));
      head.visible = false;
      return head;
    });

    flower.addChild(leaves, stem, ...heads);
    flower.position.set(Math.round(spot.x), Math.round(spot.y));
    flower.visible = false;
    container.addChild(flower);

    flowers.push({
      flower,
      stem,
      leaves,
      heads,
      stemHeight,
      // Mekar menyapu dari kiri ke kanan, dengan sedikit acak.
      delay: (spot.x / width) * 1.6 + random() * 1.2,
      phase: random() * Math.PI * 2,
      progress: 0,
    });
  }

  let startTime = null;
  let wantBloom = false;

  function applyProgress(item, progress) {
    item.progress = progress;
    item.flower.visible = progress > 0;
    if (progress <= 0) return;

    const eased = smooth(progress);

    // Batang tumbuh per pixel, kepala naik mengikuti ujungnya.
    const cells = Math.max(1, Math.round(item.stemHeight * eased));
    item.stem.scale.y = cells / item.stemHeight;

    // Kuncup -> terbuka -> mekar penuh.
    const stage = Math.min(3, Math.floor(progress * 4));
    item.heads.forEach((head, i) => {
      head.visible = i === stage;
      head.y = -cells * P;
    });
  }

  // Mulai animasi mekar.
  function bloom() {
    wantBloom = true;
    startTime = null;

    flowers.forEach((item) => {
      applyProgress(item, 0);
      item.flower.skew.x = 0;
    });
  }

  function hide() {
    wantBloom = false;
    startTime = null;

    flowers.forEach((item) => {
      applyProgress(item, 0);
      item.flower.skew.x = 0;
    });
  }

  // time dalam detik, sama seperti update milik grass.
  function update(time) {
    if (!wantBloom) return;

    if (startTime === null) startTime = time;

    const elapsed = time - startTime;

    for (const item of flowers) {
      const progress = Math.max(
        0,
        Math.min(1, (elapsed - item.delay) / bloomDuration)
      );

      if (progress !== item.progress) applyProgress(item, progress);

      // Goyang halus setelah mekar.
      if (item.progress >= 1) {
        item.flower.skew.x = Math.sin(time * 1.2 + item.phase) * 0.03;
      }
    }
  }

  let currentPhase = 0;

  function setPhase(phase) {
    const nextPhase = Math.max(0, Math.min(1, phase));

    if (nextPhase === currentPhase) return;

    currentPhase = nextPhase;

    if (nextPhase === 1) {
      bloom();
    } else {
      hide();
    }
  }

  return {
    container,
    bloom,
    hide,
    update,
    setPhase
  };
}