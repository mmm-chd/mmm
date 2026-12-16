import { Container, Graphics } from "pixi.js";

const DESIGN_WIDTH = 960;
const P = 3; // ukuran 1 "pixel"

const C = {
  wall: 0xeee8da, wallShade: 0xd8d0bf, speck: 0xfaf6ec,
  tile: 0xd07a4a, tileLight: 0xe39a63, tileDark: 0xa85a35,
  wood: 0x9a5c32, woodDark: 0x6e3f23, glass: 0x3d3430,
  frame: 0xf4ecda, stone: 0xbcb09a, stoneDark: 0x8f8571,
  moss: 0x6f8f35, mossDark: 0x4b6b2c, mossLight: 0x9bb445,
  bush: 0x3f6b2f, bushDark: 0x2c4f27, bushLight: 0x628c38,
  grass: 0x93a54a, grassDark: 0x748a3a, lamp: 0xf3d47c,
};

function createRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

// (0,0) = pojok kiri bawah rumah, y positif ke atas.
function drawHouse() {
  const cells = new Map();
  const random = createRandom(2468);

  const set = (x, y, color) =>
    cells.set(`${Math.round(x)},${Math.round(y)}`, color);

  const rect = (x, y, w, h, color) => {
    for (let i = 0; i < w; i++) {
      for (let j = 0; j < h; j++) set(x + i, y + j, color);
    }
  };

  const blob = (cx, cy, r, color) => {
    for (let x = -r; x <= r; x++) {
      for (let y = -r; y <= r; y++) {
        if (x * x + y * y <= r * r + 1) set(cx + x, cy + y, color);
      }
    }
  };

  // Genteng bersusun selang-seling.
  const tileColor = (x, y) => {
    const row = Math.floor(y / 3);
    if (y % 3 === 0) return C.tileDark;
    if ((x + (row % 2) * 2) % 4 === 0) return C.tileDark;
    return y % 3 === 2 ? C.tileLight : C.tile;
  };

  rect(0, 0, 28, 28, C.wallShade);
  for (let y = 28; y < 49; y++) {
    const half = Math.round(14 * (1 - (y - 27) / 22));
    rect(14 - half, y, half * 2, 1, C.wallShade);
  }
  rect(28, 0, 39, 28, C.wall);
  for (let i = 0; i < 70; i++) {
    set(29 + Math.floor(random() * 37), Math.floor(random() * 26), C.speck);
  }

  // Cerobong.
  const chimney = () => {
    rect(29, 45, 7, 14, C.wall);
    rect(29, 45, 2, 14, C.wallShade);
    rect(28, 59, 9, 3, C.speck);
  };

  // Atap utama.
  for (let y = 27; y <= 50; y++) {
    const t = (y - 27) / 23;
    const left = Math.round(28 - 14 * t);
    const right = Math.round(70 - 12 * t);
    for (let x = left; x <= right; x++) set(x, y, tileColor(x, y));
    rect(left - 2, y, 2, 1, C.woodDark);
  }
  rect(14, 50, 45, 2, C.tileDark);

  // Lis atap sisi kiri.
  for (let i = 0; i <= 24; i++) {
    rect(Math.round(-3 + i * 0.7), 26 + i, 3, 2, C.wood);
  }
  chimney();

  // Jendela atap (dormer).
  rect(41, 32, 13, 11, C.wood);
  rect(44, 34, 7, 7, C.frame);
  rect(45, 35, 2, 5, C.glass);
  rect(48, 35, 2, 5, C.glass);
  for (let i = 0; i < 6; i++) {
    for (let x = 39 + i; x <= 55 - i; x++) {
      set(x, 42 + i, tileColor(x, 42 + i));
    }
    set(39 + i, 42 + i, C.woodDark);
    set(55 - i, 42 + i, C.woodDark);
  }

  // Jendela dengan daun jendela kayu.
  const windowAt = (x, y) => {
    for (const sx of [x, x + 10]) {
      rect(sx, y, 3, 9, C.wood);
      for (let j = 1; j < 9; j += 2) rect(sx, y + j, 3, 1, C.woodDark);
    }
    rect(x + 3, y, 7, 9, C.frame);
    for (const gx of [x + 4, x + 7]) {
      rect(gx, y + 1, 2, 3, C.glass);
      rect(gx, y + 5, 2, 3, C.glass);
    }
    rect(x + 2, y - 1, 9, 1, C.stoneDark);
    rect(x + 2, y + 9, 9, 1, C.stone);
  };

  windowAt(1, 7);
  windowAt(14, 7);
  windowAt(7, 27);
  windowAt(51, 8);

  // Pintu, lampu, dan tangga.
  rect(35, 3, 12, 19, C.stone);
  rect(37, 3, 8, 17, C.wood);
  for (const x of [38, 41]) {
    rect(x, 12, 2, 3, C.glass);
    rect(x, 16, 2, 3, C.glass);
    rect(x, 4, 1, 6, C.woodDark);
  }
  set(43, 10, C.lamp);
  for (const x of [32, 48]) {
    rect(x, 13, 2, 3, C.lamp);
    rect(x, 16, 2, 1, C.woodDark);
  }
  rect(34, 1, 14, 2, C.stone);
  rect(33, -1, 16, 2, C.stoneDark);

  // Jalan batu.
  for (const [x, y] of [[39, -3], [35, -4], [30, -4], [24, -5]]) {
    rect(x, y, 3, 1, C.stone);
  }

  // Lumut: lebih tebal di tepi bawah atap.
  const mossPatch = (x, y, r) => {
    blob(x, y, r, C.moss);
    set(x - 1, y + r, C.mossLight);
    set(x, y + r - 1, C.mossLight);
    set(x + 1, y - r, C.mossDark);
    set(x - r, y - 1, C.mossDark);
  };

  [[31, 28, 3], [36, 27, 2], [58, 28, 2], [66, 28, 3], [25, 34, 2],
   [62, 37, 2], [20, 43, 2], [47, 49, 2], [53, 50, 1], [43, 45, 1],
   [36, 46, 1]].forEach(([x, y, r]) => mossPatch(x, y, r));

  // Lumut menjuntai dan bintik-bintik.
  for (const [x, length] of [[30, 3], [33, 2], [65, 4], [68, 2]]) {
    rect(x, 27 - length, 1, length, C.mossDark);
  }
  for (let i = 0; i < 35; i++) {
    const t = random() * 0.8;
    const x = 28 - 14 * t + random() * (42 + 2 * t);
    set(x, 27 + t * 23, random() > 0.5 ? C.moss : C.mossLight);
  }

  // Semak di sekeliling rumah.
  // const bushes = [
  //   [-5, 3, 4], [1, 2, 3], [7, 2, 4], [14, 1, 3], [21, 1, 4], [28, 2, 4],
  //   [51, 1, 3], [57, 0, 2], [63, 1, 3], [69, 3, 4], [69, 9, 3],
  // ];
  // for (const [x, y, r] of bushes) {
  //   blob(x, y, r, C.bushDark);
  //   blob(x - 1, y + 1, r - 1, C.bush);
  //   set(x - 2, y + r - 1, C.bushLight);
  //   set(x, y + r - 2, C.bushLight);
  // }

  const graphic = new Graphics();
  for (const [key, color] of cells) {
    const [x, y] = key.split(",").map(Number);
    graphic.rect(x * P, -(y + 1) * P, P, P).fill(color);
  }
  return graphic;
}


function createHouseDust() {
  const dust = new Container();
  const particles = [];

  for (let i = 0; i < 16; i++) {
    const graphic = new Graphics();
    const size = i % 3 === 0 ? 4 : 3;

    graphic
      .rect(0, 0, size, size)
      .fill(i % 2 === 0 ? C.wallShade : C.stone);

    graphic.visible = false;
    dust.addChild(graphic);

    particles.push({
      graphic,
      direction: i < 8 ? -1 : 1,
      speed: 0.65 + (i % 5) * 0.22,
      rise: 7 + (i % 4) * 4,
      delay: (i % 8) * 14,
    });
  }

  return { dust, particles };
}

function stopHouseAnimation(layer) {
  if (layer._ticker && layer._animate) {
    layer._ticker.remove(layer._animate);
  }

  layer._ticker = null;
  layer._animate = null;
}

function playHouseEntrance(layer, ticker) {
  stopHouseAnimation(layer);

  const house = layer._house;
  const particles = layer._dustParticles;

  if (!house) return;

  house.visible = true;
  house.position.y = -480;
  house.scale.set(1, 1);
  house.rotation = 0;

  for (const particle of particles) {
    particle.graphic.visible = false;
    particle.graphic.alpha = 0;
  }

  if (!ticker) {
    house.position.y = 0;
    return;
  }

  let elapsed = 0;
  let impactStarted = false;

  const DROP_DURATION = 680;
  const BOUNCE_DURATION = 240;
  const SETTLE_DURATION = 280;

  const TOTAL_DURATION =
    DROP_DURATION + BOUNCE_DURATION + SETTLE_DURATION;

  const animate = (delta) => {
    elapsed += delta.deltaMS;

    if (elapsed < DROP_DURATION) {
      const t = elapsed / DROP_DURATION;
      const eased = t * t;

      house.position.y = -480 + eased * 492;
      house.scale.set(1, 1);
    } else {
      if (!impactStarted) {
        impactStarted = true;

        // Benturan pertama.
        house.position.y = 12;
        house.scale.set(1.06, 0.88);

        for (const particle of particles) {
          particle.graphic.visible = true;
        }
      }

      const bounceElapsed = elapsed - DROP_DURATION;

      if (bounceElapsed < BOUNCE_DURATION) {
        const t = bounceElapsed / BOUNCE_DURATION;
        const eased = 1 - Math.pow(1 - t, 3);

        house.position.y = 12 - eased * 17;
        house.scale.x = 1.06 - eased * 0.06;
        house.scale.y = 0.88 + eased * 0.12;

        // Getaran kecil ketika mendarat.
        house.rotation = Math.sin(t * Math.PI * 3) * 0.008 * (1 - t);
      } else {
        const t = Math.min(
          1,
          (bounceElapsed - BOUNCE_DURATION) / SETTLE_DURATION
        );

        const settle = 1 - t;

        house.position.y = -5 * settle;
        house.scale.x = 1 + 0.06 * settle;
        house.scale.y = 1 - 0.12 * settle;
        house.rotation = 0;
      }
    }

    // Debu menyebar dari fondasi rumah.
    const dustElapsed = Math.max(0, elapsed - DROP_DURATION);

    for (const particle of particles) {
      const p = particle.graphic;
      const localTime = Math.max(
        0,
        dustElapsed - particle.delay
      );

      if (!impactStarted || localTime <= 0) {
        p.visible = false;
        continue;
      }

      const t = Math.min(1, localTime / 480);

      p.visible = t < 1;
      p.alpha = 1 - t;

      p.position.set(
        particle.direction * particle.speed * localTime,
        -particle.rise * t + Math.sin(t * Math.PI) * 4
      );
    }

    if (elapsed >= TOTAL_DURATION) {
      house.position.y = 0;
      house.scale.set(1, 1);
      house.rotation = 0;

      for (const particle of particles) {
        particle.graphic.visible = false;
      }

      stopHouseAnimation(layer);
    }
  };

  layer._ticker = ticker;
  layer._animate = animate;

  ticker.add(animate);
}



export function createHouseLayer(config) {
  const layer = new Container();
  updateHouseLayer(layer, config);
  return layer;
}

// offsetX: geser rumah ke kiri (-) atau kanan (+).
export function updateHouseLayer(layer, config, offsetX = 220) {
  stopHouseAnimation(layer);

  layer.removeChildren().forEach((child) => {
    child.destroy({ children: true });
  });

  layer._house = null;
  layer._dustParticles = null;

  if (!config) return;

  const { left, right, soilY } = config.interior;
  const scale = (right - left) / DESIGN_WIDTH;

  const houseGraphic = drawHouse();
  const house = new Container();

  // Posisi rumah tetap sama seperti desain sebelumnya.
  houseGraphic.position.set(
    DESIGN_WIDTH / 2 - 33 * P + offsetX,
    -9 * P
  );

  house.addChild(houseGraphic);

  const { dust, particles } = createHouseDust();

  // Posisi debu di sekitar fondasi.
  dust.position.set(
    DESIGN_WIDTH / 2 - 33 * P + offsetX,
    -9 * P
  );

  // Debu berada di belakang rumah.
  layer.addChild(dust);
  layer.addChild(house);

  layer.scale.set(scale);
  layer.position.set(left, soilY);

  layer._house = house;
  layer._dustParticles = particles;

  layer.setPhase = (phase, ticker) => {
    const current = Math.max(0, Math.min(1, phase));

    if (current === 0) {
      stopHouseAnimation(layer);

      house.visible = false;
      dust.visible = false;

      return;
    }

    house.visible = true;
    dust.visible = true;

    playHouseEntrance(layer, ticker);
  };

  // Default: rumah belum muncul.
  layer.setPhase(0);
}

