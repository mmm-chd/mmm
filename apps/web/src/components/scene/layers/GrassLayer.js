import { Container, Graphics } from "pixi.js";

// Warna semak sesuai referensi.
const BUSH_FRONT = {
  deep: 0x1f4a2c, dark: 0x37703f, mid: 0x69a33a,
  light: 0xa3c83a, shine: 0xd6ea62,
};
// Baris belakang sedikit lebih gelap supaya ada kedalaman.
const BUSH_BACK = {
  deep: 0x183a26, dark: 0x2a5533, mid: 0x457836,
  light: 0x6c9c38, shine: 0x92bb45,
};

const PIXEL = 3; // ukuran 1 "pixel" semak

// Bentuk daun, digambar pixel demi pixel.
const LEAF_BIG = [".XXX.", "XXXXX", "XXXXX", "XXXX.", ".XX.."];
const LEAF_SMALL = [".XX", "XXX", "XX."];

function createRandom(seed = 54321) {
  let value = Math.abs(Math.floor(seed)) % 2147483647;
  if (!value) value = 1;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

// PHASE 1: rumpun kecil bergaya sama dengan phase 2, diberi jarak.
function createFullGrass(random, width, groundY, tufts) {
  const layer = new Container();
  let x = 24;

  while (x < width - 24) {
    const halfW = 4 + Math.floor(random() * 4); // 4-7 pixel
    const height = halfW + 3 + Math.floor(random() * 4);
    const tuft = createBush(random, halfW, height, BUSH_FRONT);

    tuft.position.set(Math.round(x), Math.round(groundY));
    layer.addChild(tuft);

    tufts.push({
      sprite: tuft,
      centerY: groundY - (height * PIXEL) / 2,
      phase: random() * Math.PI * 2,
      bend: 0,
    });

    // Jarak antar rumpun: ubah angka ini untuk celah lebih lebar/rapat.
    x += halfW * PIXEL * 2 + 20 + random() * 45;
  }

  return layer;
}

// Satu semak pixel. Titik (0,0) ada di tengah bawah.
function createBush(random, halfW, height, colors) {
  const cells = new Map();

  function set(x, y, color) {
    if (y < 0) cells.set(`${x},${-y}`, color); // dasar selalu rata
  }

  function stamp(shape, cx, cy, color, flip) {
    const size = shape.length;
    const half = Math.floor(size / 2);

    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        if (shape[row][flip ? size - 1 - col : col] !== "X") continue;
        set(cx + col - half, cy + row - half, color);
      }
    }
  }

  function leaf(x, y, color, shape = LEAF_BIG) {
    stamp(shape, Math.round(x), Math.round(y), color, random() > 0.5);
  }

  const domeH = height * 0.65;

  // 1. Isi dasar gelap berbentuk kubah.
  for (let x = -halfW; x <= halfW; x++) {
    const top = Math.round(
      domeH * 0.8 * Math.sqrt(1 - (x / halfW) ** 2)
    );
    for (let y = 1; y <= top; y++) set(x, -y, colors.dark);
  }

  // 2. Daun di tepi kubah supaya siluetnya bergerigi.
  const edgeCount = Math.round((halfW + domeH) / 3);
  for (let i = 0; i <= edgeCount; i++) {
    const angle = (i / edgeCount) * Math.PI;
    leaf(
      Math.cos(angle) * halfW * 0.9,
      -Math.sin(angle) * domeH * 0.9,
      random() > 0.5 ? colors.mid : colors.dark
    );
  }

  // 3. Tangkai dengan daun kecil yang mencuat ke atas.
  const sprigCount = halfW > 12 ? 3 : 2;
  for (let s = 0; s < sprigCount; s++) {
    const startX = ((s + 0.5) / sprigCount - 0.5) * halfW * 1.4;
    const lean = (random() - 0.5) * 6;
    const top = height * (0.8 + random() * 0.2);
    const color = random() > 0.5 ? colors.mid : colors.dark;

    for (let y = domeH * 0.5; y <= top; y++) {
      const x = Math.round(startX + (lean * y) / height);
      set(x, -Math.round(y), colors.dark);
    }

    for (let y = domeH * 0.8; y < top; y += 4) {
      const x = startX + (lean * y) / height;
      leaf(x - 3, -y, color, LEAF_SMALL);
      leaf(x + 3, -y - 2, color, LEAF_SMALL);
    }
    leaf(startX + (lean * top) / height, -top, color, LEAF_SMALL);
  }

  // 4. Daun tengah, lalu daun terang di depan.
  function fillLeaves(count, color, shadow, reachY) {
    for (let i = 0; i < count; i++) {
      const x = (random() * 2 - 1) * halfW * 0.8;
      const limit = Math.sqrt(1 - (x / halfW) ** 2) * domeH * reachY;
      const y = -random() * limit;
      if (shadow) leaf(x + 1, y + 1, shadow);
      leaf(x, y, color);
    }
  }

  const area = halfW * domeH;
  fillLeaves(Math.round(area / 14), colors.mid, colors.dark, 0.9);
  fillLeaves(Math.round(area / 24), colors.light, colors.mid, 0.65);

  // 5. Shading: cahaya dari kiri atas, bayangan di kanan bawah.
  const tones = [
    colors.deep, colors.dark, colors.mid, colors.light, colors.shine,
  ];
  const original = new Map(cells);

  // Tingkat terang pixel; -1 berarti kosong.
  const toneAt = (x, y) => tones.indexOf(original.get(`${x},${y}`));

  for (const [key, color] of original) {
    const [x, y] = key.split(",").map(Number);
    const own = tones.indexOf(color);
    let tone = own;

    const below = toneAt(x, y - 1);
    const right = toneAt(x + 1, y);
    const above = toneAt(x, y + 1);
    const left = toneAt(x - 1, y);

    if ((below >= 0 && below < own) || (right >= 0 && right < own)) {
      tone -= 1; // tepi bawah/kanan daun
    } else if (above < own || left < own) {
      tone += 1; // tepi atas/kiri daun
    }

    if (y <= height * 0.22) tone -= 1; // pangkal lebih gelap
    if (x > halfW * 0.45) tone -= 1; // sisi kanan teduh

    cells.set(key, tones[Math.max(0, Math.min(4, tone))]);
  }

  // Gabungkan pixel sebaris yang sewarna menjadi satu rect.
  const graphics = new Graphics();
  const rows = new Map();

  for (const [key, color] of cells) {
    const [x, y] = key.split(",").map(Number);
    if (!rows.has(y)) rows.set(y, []);
    rows.get(y).push({ x, color });
  }

  for (const [y, row] of rows) {
    row.sort((a, b) => a.x - b.x);
    let start = 0;

    for (let i = 1; i <= row.length; i++) {
      const prev = row[i - 1];
      const next = row[i];
      if (next && next.x === prev.x + 1 && next.color === prev.color) {
        continue;
      }

      graphics
        .rect(
          row[start].x * PIXEL,
          -y * PIXEL,
          (prev.x - row[start].x + 1) * PIXEL,
          PIXEL
        )
        .fill(prev.color);
      start = i;
    }
  }

  return graphics;
}

// PHASE 2: gerombolan semak dari ujung kiri sampai ujung kanan.
function createBushLayer(random, width, groundY, bushes) {
  const layer = new Container();

  function addRow(sizes, colors, baseY) {
    let edge = 0;
    let index = 0;

    while (edge < width) {
      const [halfW, height] = sizes[index % sizes.length];
      const bush = createBush(random, halfW, height, colors);

      // Dijepit agar semak tetap berada di dalam area.
      const reach = halfW * PIXEL;
      const x = Math.max(reach, Math.min(edge + reach, width - reach));

      bush.position.set(Math.round(x), Math.round(baseY));
      layer.addChild(bush);

      bushes.push({
        sprite: bush,
        centerY: baseY - (height * PIXEL) / 2,
        phase: random() * Math.PI * 2,
        bend: 0,
      });

      edge += halfW * PIXEL * 1.15;
      index++;
    }
  }

  // [setengah lebar, tinggi] dalam satuan pixel semak.
  addRow([[14, 24], [19, 31], [12, 21], [16, 27]], BUSH_BACK, groundY - 12);
  addRow([[11, 15], [16, 21], [9, 12], [13, 18]], BUSH_FRONT, groundY - 6);

  return layer;
}

export function createGrassLayer({
  width = 960,
  height = 540,
  groundY = height,
  seed = 54321,
  grassFrontOffsetY = 0,
} = {}) {
  const random = createRandom(seed);
  const tufts = [];
  const bushes = [];

  const grassBack = createBushLayer(random, width, groundY, bushes);
  const grassFront = createFullGrass(random, width, groundY, tufts);
  grassFront.position.y = grassFrontOffsetY;
  let currentPhase = 0;
  let pointer = null;

  function setPhase(phase) {
    currentPhase = Math.max(0, Math.min(2, phase));
    grassFront.visible = currentPhase >= 1;
    grassBack.visible = currentPhase >= 2;
  }

  function setPointer(position) {
    pointer = position;
  }

  // Seberapa jauh tanaman terdorong oleh pointer.
  function getPush(x, y) {
    if (!pointer) return 0;

    const dx = x - pointer.x;
    const distance = Math.hypot(dx, y - pointer.y);
    if (distance >= 85 || distance === 0) return 0;

    return (dx / distance) * (1 - distance / 85) * 0.55;
  }

  function update(time) {
    if (currentPhase === 0) return;

    // Digoyang pakai skew (bukan rotasi) agar dasarnya tetap rata.
    for (const plant of [...tufts, ...bushes]) {
      const wind = Math.sin(time * 1.1 + plant.phase) * 0.012;
      const target = getPush(plant.sprite.x, plant.centerY) * 0.3;
      plant.bend += (target - plant.bend) * 0.08;
      plant.sprite.skew.x = -(wind + plant.bend);
    }
  }

  setPhase(0);

  return {
    container: grassFront,
    grassBack,
    grassFront,
    setPointer,
    setPhase,
    update,
  };
}
