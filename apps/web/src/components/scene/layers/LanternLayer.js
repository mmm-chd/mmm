
import { Container, Graphics } from "pixi.js";

const DESIGN_WIDTH = 960;
const P = 2;

const C = {
  stone: 0xb9bab4,
  light: 0xd8d8d1,
  dark: 0x8d908a,
  line: 0x62665f,
  base: 0x77786f,
  baseLight: 0x999a8f,
  baseDark: 0x53564e,
  hole: 0x3a3c34,
  glow: 0xf0cf78,
  moss: 0x5f8a34,
  mossLight: 0x8db144,
  dust: 0xc6b99a,
};

function buildLantern() {
  const cells = new Map();
  const set = (x, y, color) => cells.set(`${x},${y}`, color);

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

  // Alas batu.
  for (let y = 0; y <= 5; y++) {
    const half =
      y < 3 ? 23 - (y === 0 ? 2 : 0) : 22 - (y - 2) * 2;

    for (let x = -half; x <= half; x++) {
      set(
        x,
        y,
        y >= 4 ? C.baseLight : y <= 1 ? C.baseDark : C.base
      );
    }
  }

  block(5, 10, 15, 13);
  block(11, 16, 11, 7);
  block(17, 21, 11);
  block(22, 28, 6, 10);
  block(29, 37, 17);
  block(38, 40, 14, 12);
  block(41, 53, 12);

  // Ukiran.
  for (const cx of [-8, 8]) {
    for (let x = -5; x <= 5; x++) {
      set(cx + x, Math.abs(x) > 2 ? 34 : 33, C.line);
      set(cx + x, Math.abs(x) > 2 ? 31 : 32, C.line);
    }
  }

  // Jendela dan cahaya.
  for (const start of [-9, 2]) {
    for (let x = start; x < start + 8; x++) {
      for (let y = 43; y <= 50; y++) {
        const warm = y < 46 && x > start + 1 && x < start + 6;
        set(x, y, warm ? C.glow : C.hole);
      }
    }
  }

  // Atap.
  block(54, 57, 23);
  block(58, 64, 20, 8);

  for (const side of [-1, 1]) {
    for (const [x, y] of [
      [23, 58],
      [24, 58],
      [24, 59],
      [25, 59],
      [25, 60],
    ]) {
      set(x * side, y, C.light);
    }
  }

  for (let y = 58; y <= 63; y++) {
    set(0, y, C.line);
  }

  // Leher dan puncak.
  block(65, 68, 8);
  block(69, 75, 6, 8);

  for (let y = 70; y <= 75; y++) {
    set(-3, y, C.line);
    set(3, y, C.line);
  }

  block(76, 78, 5);
  block(79, 80, 4, 2);

  return cells;
}

// Rotasi posisi pixel tanpa memutar bentuk pixelnya.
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

      if (color !== undefined) {
        result.push({ x, y, color });
      }
    }
  }

  return result;
}

function drawLantern(degrees) {
  const pixels = tiltCells(buildLantern(), degrees);
  const lowest = Math.min(...pixels.map((p) => p.y));
  const graphic = new Graphics();

  for (const { x, y, color } of pixels) {
    graphic.rect(
      x * P,
      -(y - lowest - 1) * P,
      P,
      P
    ).fill(color);
  }

  return graphic;
}

// Efek debu saat lentera menyentuh tanah.
function createImpactDust() {
  const dust = new Container();
  const particles = [];

  for (let i = 0; i < 10; i++) {
    const graphic = new Graphics();
    const size = i % 3 === 0 ? 4 : 3;

    graphic
      .rect(0, 0, size, size)
      .fill(i % 2 === 0 ? C.dust : C.light);

    graphic.visible = false;
    dust.addChild(graphic);

    particles.push({
      graphic,
      direction: i < 5 ? -1 : 1,
      speed: 0.7 + (i % 4) * 0.25,
      rise: 8 + (i % 3) * 5,
      delay: (i % 5) * 18,
    });
  }

  return { dust, particles };
}

function stopAnimation(layer) {
  if (layer._ticker && layer._animate) {
    layer._ticker.remove(layer._animate);
  }

  layer._ticker = null;
  layer._animate = null;
}

function playEntrance(layer, ticker) {
  stopAnimation(layer);

  const lantern = layer._lantern;
  const { particles } = layer._impactDust;

  if (!lantern) return;

  // Posisi awal jauh di atas.
  lantern.visible = true;
  lantern.position.y = -460;
  lantern.scale.set(1, 1);

  for (const particle of particles) {
    particle.graphic.visible = false;
    particle.graphic.alpha = 0;
  }

  // Tanpa ticker, tampilkan lentera langsung.
  if (!ticker) {
    lantern.position.y = 0;
    return;
  }

  let elapsed = 0;
  let impactStarted = false;

  const DROP_DURATION = 560;
  const BOUNCE_DURATION = 180;
  const SETTLE_DURATION = 220;
  const TOTAL_DURATION =
    DROP_DURATION + BOUNCE_DURATION + SETTLE_DURATION;

  const animate = (delta) => {
    elapsed += delta.deltaMS;

    if (elapsed < DROP_DURATION) {
      // Jatuh semakin cepat.
      const t = elapsed / DROP_DURATION;
      const eased = t * t;

      lantern.position.y = -460 + eased * 472;
      lantern.scale.set(1, 1);
    } else {
      if (!impactStarted) {
        impactStarted = true;

        // Bentuk sedikit gepeng saat menyentuh tanah.
        lantern.position.y = 12;
        lantern.scale.set(1.13, 0.78);

        for (const particle of particles) {
          particle.graphic.visible = true;
        }
      }

      const bounceElapsed = elapsed - DROP_DURATION;

      if (bounceElapsed < BOUNCE_DURATION) {
        const t = bounceElapsed / BOUNCE_DURATION;
        const eased = 1 - Math.pow(1 - t, 3);

        lantern.position.y = 12 - eased * 17;
        lantern.scale.x = 1.13 - eased * 0.13;
        lantern.scale.y = 0.78 + eased * 0.22;
      } else {
        const t = Math.min(
          1,
          (bounceElapsed - BOUNCE_DURATION) / SETTLE_DURATION
        );

        lantern.position.y = -5 * (1 - t);
        lantern.scale.x = 1 + 0.13 * (1 - t);
        lantern.scale.y = 1 - 0.22 * (1 - t);
      }
    }

    // Debu menyebar ke kedua sisi.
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

      const t = Math.min(1, localTime / 420);

      p.visible = t < 1;
      p.alpha = 1 - t;
      p.position.set(
        particle.direction * particle.speed * localTime,
        -particle.rise * t + Math.sin(t * Math.PI) * 5
      );
    }

    if (elapsed >= TOTAL_DURATION) {
      lantern.position.y = 0;
      lantern.scale.set(1, 1);

      for (const particle of particles) {
        particle.graphic.visible = false;
      }

      stopAnimation(layer);
    }
  };

  layer._ticker = ticker;
  layer._animate = animate;
  ticker.add(animate);
}

export function createLanternLayer(config, options) {
  const layer = new Container();
  updateLanternLayer(layer, config, options);
  return layer;
}

export function updateLanternLayer(
  layer,
  config,
  { offsetX = -450, offsetY = -25, tilt = -7 } = {}
) {
  stopAnimation(layer);

  layer.removeChildren().forEach((child) => {
    child.destroy({ children: true });
  });

  layer._lantern = null;
  layer._impactDust = null;

  if (!config) return;

  const { left, soilY } = config.interior;
  const lantern = drawLantern(tilt);
  const { dust, particles } = createImpactDust();

  lantern.position.set(DESIGN_WIDTH / 2 + offsetX, 0);

  // Debu berada di sekitar kaki lentera.
  dust.position.set(
    DESIGN_WIDTH / 2 + offsetX,
    0
  );

  layer.addChild(dust);
  layer.addChild(lantern);

  layer.scale.set(0.55);
  layer.position.set(left, soilY + offsetY);

  layer._lantern = lantern;
  layer._impactDust = { dust, particles };

  layer.setPhase = (phase, ticker) => {
    const current = Math.max(0, Math.min(1, phase));

    if (current === 0) {
      stopAnimation(layer);
      lantern.visible = false;
      dust.visible = false;
      return;
    }

    dust.visible = true;
    lantern.visible = true;
    playEntrance(layer, ticker);
  };

  // Default: belum muncul.
  layer.setPhase(0);
}
