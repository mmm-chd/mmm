export const LEAF_VARIANTS = [
  ["..1..", ".111.", "11111", ".121.", "..1..", "..1.."],
  ["..11...", ".1111..", "111211.", ".1111..", "..11...", "..1...."],
  ["..1..", ".121.", "11211", ".111.", "..1..", "..1.."],
];
export const LEAF = LEAF_VARIANTS[0];
export const FLOWER = [".11.11.", "1112111", ".11211.", "1112111", ".11.11."];
export const GRASS = ["1.1.1", "11111", ".111.", "..1.."];
export const MUSHROOM = [".111.", "11111", ".121.", "..2..", "..2..", "..2.."];
export const PEBBLE = [".121.", "11111", ".111."];
export const SPARKLE = [".1.", "121", ".1."];
// Ring layout sprite (kept for ringLayout); the foliage cat uses CAT_BODY/CAT_TAIL.
export const CAT = [
  "...##....##...",
  "..####..####..",
  "..#n##..##n#..",
  "..##########..",
  "..##e####e##..",
  "..##########..",
  "..####nn####..",
  "...########...",
  "...########...",
  ".#.########...",
  "###########...",
  "##.########...",
  "#..########...",
  "#..##.##.##...",
  "##.###..###..."
];

const r = (start, s) => ".".repeat(start) + s;

export const CAT_BODY = [
  r(22, "o.....o"),
  r(21, "opo...opo"),
  r(20, "o#p#oo#p#o"),
  r(8, "oooooooooo" + "o#s#####s###o"),
  r(5, "o#s###s###s###s###s###s###o"),
  r(3, "o###s###s###s###s###s###s###o"),
  r(2, "o#s###s###s###s###s###s####o"),
  r(1, "o" + "##s###s###s###s###" + "##kk###kk##" + "o"),
  r(1, "o" + "#s###s###s###s###s#" + "#hhhhhphhhh" + "o"),
  r(1, "o" + "s###s###s###s###s###" + "hhhhhhhhh" + "o"),
  r(2, "o" + "s###s###s###s###s###s" + "ohhhhhho"),
  r(1, "o" + "#ss##ss##ss##ss##ss##ss##ss#" + "o"),
  r(4, "oooooooooooooooooooooooo"),
];

// Ekor menggantung ke bawah (4 x 18 piksel), belang tabby, titik putar di atas.
export const CAT_TAIL = [
  "o##o",
  "o##o",
  "osso",
  "o##o",
  "o##o",
  "osso",
  "o##o",
  "o##o",
  "osso",
  "o##o",
  "o##o",
  "osso",
  "o##o",
  "o##o",
  "osso",
  "oss o".replace(" ", ""),
  "o##o",
  ".oo.",
];

export const CAT_PALETTE = {
  "#": 0xe8a05a, // oranye dasar
  h: 0xf7dcb4, // krem (muzzle, kaki depan)
  s: 0xc27535, // garis tabby
  o: 0x7a4527, // outline
  k: 0x4a2a17, // mata tertutup
  p: 0xe39a9a, // hidung dan telinga dalam
  e: 0x9cc44a,
  n: 0xd8a7a0
};

// Sprite dengan pojok kiri atas di (0, 0), tanpa auto-center.
export const spriteCells = (rows) =>
  patternCells(rows, 0, Math.floor(rows[0].length / 2));

export const LEAF_COLORS = [0x6e956b, 0x9db094, 0x607c5a];
export const LEAF_HIGHLIGHTS = [0xb3c9a8, 0xc9d8bf, 0x8fa987];
export const FLOWER_COLORS = [0xd8c9a8, 0xc9a7a0];
export const FLOWER_CENTER = 0xf5f5ed;
export const VINE_PALETTE = { 1: 0x5f7a59 };
export const ACCENT_PALETTES = {
  grass: { 1: 0x7c9a73 },
  mushroom: { 1: 0xc9a7a0, 2: 0xd8c9a8 },
  pebble: { 1: 0xa7ad9b, 2: 0x8f9685 },
  sparkle: { 1: 0xd8c9a8, 2: 0xf0e2b8 },
};

const ACCENT_SHAPES = {
  grass: GRASS,
  mushroom: MUSHROOM,
  pebble: PEBBLE,
  sparkle: SPARKLE,
};

// One unit of the decoration grid is 1/72 of the circle diameter.
export const SILHOUETTE_SIZE = 72;

// Stepped circle in the same 100-unit space as the decoration: boundary cells
// become the outline, everything inside stays cream.
export function silhouetteCells(cells = SILHOUETTE_SIZE) {
  const step = 100 / cells;
  const inside = (x, y) => {
    const dx = (x + 0.5) * step - 50;
    const dy = (y + 0.5) * step - 50;

    return dx * dx + dy * dy <= 2500;
  };
  const fill = [];
  const outline = [];

  for (let y = 0; y < cells; y += 1) {
    for (let x = 0; x < cells; x += 1) {
      if (!inside(x, y)) continue;

      const edge =
        !inside(x - 1, y) ||
        !inside(x + 1, y) ||
        !inside(x, y - 1) ||
        !inside(x, y + 1);

      (edge ? outline : fill).push({ x: x * step, y: y * step });
    }
  }

  return { fill, outline, step };
}

export function patternCells(rows, offsetY = 0, offsetX = 0) {
  const width = rows[0].length;
  const left = -Math.floor(width / 2) + offsetX;
  const cells = [];

  rows.forEach((row, y) => {
    [...row].forEach((tone, x) => {
      if (tone === ".") return;

      cells.push({ x: left + x, y: offsetY + y, tone });
    });
  });

  return cells;
}

function ringCells(radius, count) {
  const cells = [];

  for (let index = 0; index < count; index += 1) {
    const angle = (index / count) * Math.PI * 2;

    cells.push({
      x: Math.cos(angle) * radius - 0.5,
      y: Math.sin(angle) * radius - 0.5,
      tone: "1",
    });
  }

  return cells;
}

// Full wreath; the gap around 126-150° is reserved for the cat.
const LEAF_ANGLES = Array.from(
  { length: 32 },
  (_, index) => -24 + index * 11.25,
).filter((degrees) => degrees < 126 || degrees > 150);

const ACCENT_SPECS = [
  {
    type: "sparkle",
    degrees: 15.4,
    minDiameter: 200,
    alpha: 0.85,
    twinkle: true,
  },
  { type: "grass", degrees: 37.9, minDiameter: 200, alpha: 0.9 },
  { type: "mushroom", degrees: 60.4, minDiameter: 260, alpha: 1 },
  {
    type: "sparkle",
    degrees: 82.9,
    minDiameter: 200,
    alpha: 0.8,
    twinkle: true,
  },
  { type: "pebble", degrees: 105.4, minDiameter: 260, alpha: 0.8 },
  { type: "grass", degrees: 184.1, minDiameter: 200, alpha: 0.85 },
  {
    type: "sparkle",
    degrees: 206.6,
    minDiameter: 200,
    alpha: 0.8,
    twinkle: true,
  },
  { type: "mushroom", degrees: 229.1, minDiameter: 260, alpha: 1 },
  { type: "grass", degrees: 262.9, minDiameter: 200, alpha: 0.85 },
  { type: "pebble", degrees: 296.6, minDiameter: 260, alpha: 0.8 },
  {
    type: "sparkle",
    degrees: 319.1,
    minDiameter: 200,
    alpha: 0.85,
    twinkle: true,
  },
];

export function ringLayout() {
  return {
    vine: {
      cells: ringCells(43.4, 220),
    },
    leaves: LEAF_ANGLES.map((degrees, index) => ({
      angle: (degrees * Math.PI) / 180,
      alpha: index % 3 === 0 ? 0.95 : 0.72,
      colorIndex: index % 3,
      cells: patternCells(
        LEAF_VARIANTS[(index + Math.floor(index / 4)) % LEAF_VARIANTS.length],
        -49,
      ),
    })),
    flowers: [20, 76, 160, 214, 270, 326].map((angle, index) => ({
      angle: (angle * Math.PI) / 180,
      colorIndex: index % 2,
      cells: patternCells(FLOWER, -48),
    })),
    accents: ACCENT_SPECS.map((spec, index) => ({
      type: spec.type,
      angle: (spec.degrees * Math.PI) / 180,
      alpha: spec.alpha,
      minDiameter: spec.minDiameter,
      twinkle: spec.twinkle === true,
      phase: index * 1.3,
      cells: patternCells(
        ACCENT_SHAPES[spec.type],
        spec.type === "mushroom" ? -49 : -48,
      ),
    })),
    cat: {
      // Coordinates are relative to the ring center (50, 50).
      x: -29,
      y: 18,
      cells: patternCells(CAT),
    },
  };
}

// ---------------------------------------------------------------------------
// Bottom foliage decoration
// ---------------------------------------------------------------------------

export const PIXEL = 100 / SILHOUETTE_SIZE;
export const snap = (value) => Math.round(value / PIXEL) * PIXEL;

function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const edgeY = (x) => Math.sqrt(Math.max(0, 2500 - x * x));

const hash = (i, j) => {
  const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
  return s - Math.floor(s);
};

// Tumpukan daun padat berbentuk bulan sabit di bawah lingkaran.
export function pileCells() {
  const rand = seededRandom(21);
  const limit = Math.ceil(62 / PIXEL);
  const cells = [];

  for (let j = 0; j <= limit; j += 1) {
    for (let i = -limit; i <= limit; i += 1) {
      const x = i * PIXEL;
      const y = j * PIXEL;
      const cx = x + PIXEL / 2;
      const cy = y + PIXEL / 2;
      const r = Math.hypot(cx, cy);

      const phi = Math.atan2(Math.abs(cx), cy);
      const reach = Math.max(0, 1 - (phi / (Math.PI * 0.42)) ** 2);

      if (reach <= 0) continue;

      const rIn = 50 - 15 * reach + (rand() - 0.5) * 3;
      const rOut = 50 + 8 * reach + (rand() - 0.5) * 3;

      if (r < rIn || r > rOut) continue;

      const depth = (rOut - r) / (rOut - rIn);
      const blob = hash(Math.floor(i / 2), Math.floor(j / 2));
      const value = blob * 0.55 + rand() * 0.15 + depth * 0.45;

      let tone = 1;
      if (value > 0.78) tone = 5;
      else if (value > 0.6) tone = 4;
      else if (value > 0.42) tone = 3;
      else if (value > 0.24) tone = 2;

      cells.push({ x, y, tone });
    }
  }

  return cells;
}

export function foliageLayout() {
  const rand = seededRandom(7);

  function leafRow({ from, to, step, dy, colors, alpha = 1 }) {
    const leaves = [];
    let i = 0;

    for (let x = from; x <= to; x += step) {
      const px = x + (rand() - 0.5) * 3;
      const py = edgeY(px) + dy + (rand() - 0.5) * 3;
      const variant = Math.floor(rand() * LEAF_VARIANTS.length);

      leaves.push({
        x: px,
        y: py,
        alpha,
        colorIndex: colors[i % colors.length],
        cells: patternCells(LEAF_VARIANTS[variant]),
      });
      i += 1;
    }

    return leaves;
  }

  const backLeaves = leafRow({
    from: -46,
    to: 46,
    step: 5.5,
    dy: 0,
    colors: [2, 1, 2],
    alpha: 0.9,
  });

  const middleLeaves = leafRow({
    from: -42,
    to: 42,
    step: 6.5,
    dy: -12,
    colors: [1, 0, 1],
  });

  const frontLeaves = leafRow({
    from: -44,
    to: 44,
    step: 6,
    dy: -4,
    colors: [0, 1, 0, 2],
  });

  const flowers = [
    { x: -17, colorIndex: 0 },
    { x: 21, colorIndex: 1 },
  ].map((flower) => ({
    x: flower.x,
    y: edgeY(flower.x) - 11,
    colorIndex: flower.colorIndex,
    cells: patternCells(FLOWER),
  }));

  return {
    pile: pileCells(),
    backLeaves,
    middleLeaves,
    frontLeaves,
    flowers,
    cat: {
      x: -24,
      y: 20,
      body: spriteCells(CAT_BODY),
      tail: spriteCells(CAT_TAIL),
    },
  };
}

// ---------------------------------------------------------------------------
// Sulur atas: daun lebar + bunga mekar
// ---------------------------------------------------------------------------

// Daun semanggi tiga helai, tangkai di bawah (13 x 11 piksel).
export const WIDE_LEAF = [
  "....21.12....",
  "...1111111...",
  "...1113111...",
  "21.1113111.12",
  "1111111311111",
  "1131113111311",
  ".11111311111.",
  "..111131111..",
  "....11311....",
  "......3......",
  "......3......"
];

// Bunga putih lima kelopak, pusat kuning (9 x 7 piksel).
export const BLOSSOM = [
  "..11.11..",
  ".1111111.",
  "111222111",
  ".1122211.",
  "133222331",
  ".3333333.",
  "..33.33.."
];

export const WIDE_LEAF_CELLS = patternCells(WIDE_LEAF);
export const BLOSSOM_CELLS = patternCells(BLOSSOM);

export const WIDE_LEAF_PALETTES = [
  { 1: 0x6e956b, 2: 0x9db094, 3: 0x4f6b4a },
  { 1: 0x7fa878, 2: 0xb3c9a8, 3: 0x5f7a59 },
  { 1: 0x607c5a, 2: 0x8fa987, 3: 0x3f5a3b }
];
export const BLOSSOM_PALETTE = { 1: 0xfffdf6, 2: 0xe8c85a, 3: 0xe6d3cf };
export const VINE_COLORS = { 1: 0x4f6b4a, 2: 0x6e956b, 3: 0x2f3b2c };

const VINE_SPECS = [
  { a0: 150, a1: 262, r: 49, leaves: 11, flowers: [0.25, 0.5, 0.78, 0.96] },
  { a0: 205, a1: 258, r: 49, leaves: 6, flowers: [0.45, 0.9] }
];

function lineCells(x0, y0, x1, y1) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  const out = [];

  for (let i = 0; i <= n; i += 1) {
    out.push([
      Math.round(x0 + ((x1 - x0) * i) / n),
      Math.round(y0 + ((y1 - y0) * i) / n)
    ]);
  }

  return out;
}
const LEAF_SIZES = [0.38, 0.58, 0.85];

export function vineLayout() {
  const rand = seededRandom(33);
  const result = [];

  for (const mirror of [false, true]) {
    VINE_SPECS.forEach((spec, vineIndex) => {
      const angleAt = (t) => {
        const deg = spec.a0 + (spec.a1 - spec.a0) * t;
        return ((mirror ? 180 - deg : deg) * Math.PI) / 180;
      };
      const at = (t) => {
        const a = angleAt(t);
        return [Math.cos(a) * spec.r, Math.sin(a) * spec.r];
      };
      const px = (p) => [p[0] / PIXEL, p[1] / PIXEL];

      const cells = new Map();
      const put = (x, y, tone) => cells.set(`${x},${y}`, { x, y, tone });

      // Batang mengikuti busur.
      for (let i = 0; i <= 260; i += 1) {
        const [x, y] = px(at(i / 260));
        put(Math.round(x), Math.round(y), "3");
      }

      // Daun menghadap ke dalam, miring bergantian.
      const leaves = [];
      let lastSize = -1;
      const sizeFor = (k) => {
        let pick = Math.floor(rand() * LEAF_SIZES.length);
        if (pick === lastSize) pick = (pick + 1 + Math.floor(rand() * 2)) % LEAF_SIZES.length;
        lastSize = pick;
        return LEAF_SIZES[pick] * (0.92 + rand() * 0.16);
      };
      for (let k = 0; k < spec.leaves; k += 1) {
        const t = 0.06 + (0.94 * k) / (spec.leaves - 1);
        const inward = angleAt(t) + Math.PI;
        const tilt =
          k === spec.leaves - 1
            ? 0
            : (k % 2 === 0 ? 1 : -1) * (0.55 + rand() * 0.3);
        const [x, y] = px(at(t));

        leaves.push({
          x,
          y,
          rotation: inward + tilt + Math.PI / 2,
          scale: sizeFor(k),
          colorIndex: (k + vineIndex) % 3,
          phase: rand() * Math.PI * 2,
          speed: 0.7 + rand() * 0.5
        });
      }

      // Bunga di ujung tangkai pendek yang mengarah ke dalam.
      const flowers = spec.flowers.map((t) => {
        const dir = angleAt(t) + Math.PI + (rand() > 0.5 ? 0.5 : -0.5);
        const length = 6 + rand() * 2;
        const base = at(t);
        const [bx, by] = px(base);
        const [fx, fy] = px([
          base[0] + Math.cos(dir) * length,
          base[1] + Math.sin(dir) * length
        ]);

        for (const [x, y] of lineCells(
          Math.round(bx),
          Math.round(by),
          Math.round(fx),
          Math.round(fy)
        )) {
          put(x, y, "1");
        }

        return { x: fx, y: fy, phase: rand() * Math.PI * 2 };
      });

      result.push({
        x: 0,
        y: 0,
        phase: rand() * Math.PI * 2,
        stalk: [...cells.values()],
        leaves,
        flowers
      });
    });
  }

  return result;
}
