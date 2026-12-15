
import { Container, Graphics } from "pixi.js";

const DESIGN_WIDTH = 960;
const P = 3;

const C = {
  trunk: 0x2b2a1c,
  trunkLight: 0x4a4528,
  trunkBack: 0x46502f,

  leafShadow: 0x365c1e,
  leafDark: 0x4f7d22,
  leaf: 0x75a62a,
  leafLight: 0x9cc834,
  leafShine: 0xc0df4c,

  mossShadow: 0x203a18,
  mossDark: 0x30551d,
  moss: 0x4b7a24,
  mossLight: 0x76a52f,

  rock: 0x73786f,
  rockLight: 0x9a9e92,
  rockDark: 0x4a4f48,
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
  const trunkCells = new Map();
  const leafCells = new Map();

  const random = createRandom(1357);

  const setTrunk = (x, y, color) => {
    trunkCells.set(`${Math.round(x)},${Math.round(y)}`, color);
  };

  const setLeaf = (x, y, color) => {
    leafCells.set(`${Math.round(x)},${Math.round(y)}`, color);
  };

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

  // Rumpun daun.
  const clump = (cx, cy, rx, ry, colors) => {
    const [shadow, dark, mid, light] = colors;

    for (let x = -rx; x <= rx; x++) {
      const edge = Math.sqrt(1 - (x / (rx + 1)) ** 2);
      const top = Math.round(ry * edge + random() * 2);
      const bottom = -Math.round(ry * 0.6 * edge + random() * 1.5);

      for (let y = bottom; y <= top; y++) {
        const level =
          (y - bottom) / (top - bottom || 1) +
          (random() - 0.5) * 0.4;

        const color =
          level > 0.78
            ? light
            : level > 0.50
              ? mid
              : level > 0.28
                ? dark
                : shadow;

        if (cy + y >= 0) {
          setLeaf(cx + x, cy + y, color);
        }
      }
    }
  };

  const LEAF = [
    C.leafShadow,
    C.leafDark,
    C.leaf,
    C.leafLight,
  ];

  const BRIGHT = [
    C.leafDark,
    C.leaf,
    C.leafLight,
    C.leafShine,
  ];

  const MOSS = [
    C.mossShadow,
    C.mossDark,
    C.moss,
    C.mossLight,
  ];

  // Batang pohon.
  const trunk = (x, height, width, color) => {
    const base = ground(x) - 3;

    for (let y = base; y <= height; y++) {
      const flare =
        y < base + 7
          ? Math.ceil((base + 7 - y) / 3)
          : 0;

      const w = width + flare;

      for (let k = 0; k < w; k++) {
        const light = k === 0 && color === C.trunk;

        setTrunk(
          x - Math.floor(w / 2) + k,
          y,
          light ? C.trunkLight : color
        );
      }
    }
  };

  // Cabang fase 1, tajuk fase 2.
  const crown = (x, tiers, colors) => {
    for (const [dx, y, rx, ry] of tiers) {
      // Cabang.
      for (let i = 0; i <= Math.abs(dx); i++) {
        setTrunk(
          x + Math.sign(dx) * i,
          y - 4 + Math.round(i * 0.25),
          C.trunk
        );
      }

      // Daun.
      clump(x + dx, y, rx, ry, colors);

      clump(
        x + dx - Math.round(rx * 0.4),
        y + 2,
        Math.round(rx * 0.5),
        ry,
        colors
      );

      clump(
        x + dx + Math.round(rx * 0.45),
        y - 1,
        Math.round(rx * 0.5),
        ry,
        colors
      );
    }
  };

  // Bayangan kontak di tanah.
  const drawGroundShadow = (cx, width) => {
    for (let x = -width; x <= width; x++) {
      const edge = Math.max(
        0,
        1 - Math.abs(x) / (width + 1)
      );

      const shadowWidth = Math.round(edge * 2);

      for (let y = 0; y <= shadowWidth; y++) {
        setTrunk(cx + x, y, C.mossShadow);
      }
    }
  };

  drawGroundShadow(-29, 9);
  drawGroundShadow(-11, 11);
  drawGroundShadow(8, 8);
  drawGroundShadow(29, 9);

  // Pohon belakang.
  trunk(-4, 80, 3, C.trunkBack);
  trunk(13, 76, 3, C.trunkBack);

  crown(-4, [[0, 82, 14, 5]], LEAF);
  crown(13, [[2, 77, 12, 4]], LEAF);

  // Batang kecil.
  trunk(-42, 28, 1, C.trunk);
  trunk(-14, 48, 1, C.trunk);

  // Pohon kiri.
  trunk(-29, 72, 4, C.trunk);

  crown(
    -29,
    [
      [-5, 46, 9, 3],
      [8, 56, 11, 3],
      [-6, 68, 15, 5],
      [2, 75, 17, 5],
    ],
    LEAF
  );

  // Pohon tengah.
  trunk(-11, 84, 6, C.trunk);

  crown(
    -11,
    [
      [-10, 80, 16, 5],
      [12, 83, 18, 5],
      [0, 89, 20, 6],
    ],
    BRIGHT
  );

  // Pohon kanan.
  trunk(29, 66, 5, C.trunk);

  crown(
    29,
    [
      [10, 36, 11, 3],
      [-6, 45, 10, 3],
      [7, 52, 15, 4],
      [-3, 61, 16, 4],
      [0, 69, 10, 4],
    ],
    BRIGHT
  );

  // Pohon depan.
  trunk(8, 50, 3, C.trunk);

  crown(
    8,
    [
      [-6, 47, 13, 4],
      [5, 51, 12, 4],
      [0, 55, 9, 3],
    ],
    BRIGHT
  );

  // Batu masuk fase batang.
  for (let x = -6; x <= 6; x++) {
    const top = Math.round(
      5 * Math.sqrt(1 - (x / 7) ** 2)
    );

    for (let y = 0; y <= top; y++) {
      const color =
        y >= top - 1
          ? C.rockLight
          : x > 2
            ? C.rockDark
            : C.rock;

      setTrunk(
        x - 3,
        ground(x - 3) - 2 + y,
        color
      );
    }
  }

  // Helper menggambar pixel.
  function createGraphic(cells) {
    const graphic = new Graphics();

    for (const [key, color] of cells) {
      const [x, y] = key.split(",").map(Number);

      graphic
        .rect(x * P, -(y + 1) * P, P, P)
        .fill(color);
    }

    return graphic;
  }

  const forest = new Container();

  const trunks = createGraphic(trunkCells);
  const leaves = createGraphic(leafCells);

  forest.addChild(trunks);
  forest.addChild(leaves);

  // Controller progression.
  function setPhase(phase) {
    const currentPhase = Math.max(
      0,
      Math.min(2, Math.floor(phase))
    );

    trunks.visible = currentPhase >= 1;
    leaves.visible = currentPhase >= 2;
  }

  setPhase(0);

  return {
    container: forest,
    trunks,
    leaves,
    setPhase,
  };
}

// Tree Layer.
export function createTreeLayer(config, groups = DEFAULT_TREE_GROUPS) {
  const layer = new Container();
  updateTreeLayer(layer, config, groups);
  return layer;
}

export function updateTreeLayer(
  layer,
  config,
  groups = [
    { offsetX: -342, offsetY: -15, scale: 1 },
  ]
) {
  layer.removeChildren().forEach((child) => child.destroy());

  if (!config) {
    layer.setPhase = () => {};
    return layer;
  }

  const { left, soilY } = config.interior;

  layer.position.set(left, soilY);

  const forests = [];

  for (const {
    offsetX = -342,
    offsetY = 0,
    scale = 1,
    tint = 0xffffff,
    alpha = 1,
  } of groups) {
    const forest = drawForest();

    forest.container.position.set(
      DESIGN_WIDTH / 2 + offsetX,
      offsetY
    );

    forest.container.scale.set(scale);
    forest.container.tint = tint;
    forest.container.alpha = alpha;

    layer.addChild(forest.container);
    forests.push(forest);
  }

  layer.scale.set(1);

  // Satu controller untuk seluruh grup pohon.
  layer.setPhase = (phase = 0) => {
    const current = Math.max(0, Math.min(2, Math.floor(phase)));

    for (const forest of forests) {
      forest.trunks.visible = current >= 1;
      forest.leaves.visible = current >= 2;
    }
  };

  layer.setPhase(0);

  return layer;
}
