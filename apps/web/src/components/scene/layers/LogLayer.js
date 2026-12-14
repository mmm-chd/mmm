
import { Container, Graphics } from "pixi.js";

const DESIGN_WIDTH = 960;
const P = 3;

const DIM = {
  bark: 0.68,
  moss: 0.58,
  leaf: 0.55,
};

const C = {
  bark: [0x38291c, 0x574029, 0x77593a, 0x9a7a52, 0xbb9d70],
  wood: 0xb08b5c,
  ring: 0x7a5a3a,
  mossDark: 0x34601c,
  moss: 0x5a9424,
  mossLight: 0x8cc431,
  shine: 0xb4de45,
  leaf: 0x4f8f45,
  leafLight: 0x8abf6a,
  dust: 0xc6b99a,
};

function shade(color, factor = DIM.bark) {
  const r = Math.round(((color >> 16) & 255) * factor);
  const g = Math.round(((color >> 8) & 255) * factor);
  const b = Math.round((color & 255) * factor);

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
    if (y >= 0) {
      cells.set(`${Math.round(x)},${Math.round(y)}`, color);
    }
  };

  const log = ([ax, ay], [bx, by], r1, r2) => {
    const length = Math.hypot(bx - ax, by - ay);
    const ux = (bx - ax) / length;
    const uy = (by - ay) / length;
    const grain = Array.from({ length: 600 }, random);

    for (
      let x = Math.min(ax, bx) - r2;
      x <= Math.max(ax, bx) + r2;
      x++
    ) {
      for (
        let y = Math.min(ay, by) - r2;
        y <= Math.max(ay, by) + r2;
        y++
      ) {
        const along = (x - ax) * ux + (y - ay) * uy;

        if (along < 0 || along > length) continue;

        const across = -(x - ax) * uy + (y - ay) * ux;

        const radius =
          r1 +
          (r2 - r1) * (along / length) +
          Math.sin(along * 0.23) * 1.6;

        if (Math.abs(across) > radius) continue;

        const lane = Math.floor((across + 30) / 3);
        const piece = Math.floor((along + lane * 5) / 9);
        const noise = grain[(lane * 31 + piece) % grain.length];

        let tone = Math.floor(
          ((across / radius + 1) / 2) * 3 + noise * 2
        );

        if (noise < 0.12 || Math.abs(across) > radius - 1) {
          tone = 0;
        }

        set(x, y, C.bark[Math.max(0, Math.min(4, tone))]);
      }
    }
  };

  const cut = (cx, cy, r) => {
    for (let x = -r; x <= r; x++) {
      for (let y = -r; y <= r; y++) {
        const d = Math.hypot(x * 1.5, y);

        if (d > r) continue;

        const color =
          d > r - 2
            ? C.bark[1]
            : Math.floor(d) % 4 === 0
              ? C.ring
              : C.wood;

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
        const level =
          (y - bottom) / (top - bottom || 1) + random() * 0.4;

        const color =
          level > 1.05
            ? C.shine
            : level > 0.75
              ? C.mossLight
              : level > 0.35
                ? C.moss
                : C.mossDark;

        set(cx + x, cy + y, color);
      }
    }
  };

  // Batang belakang dan batang utama.
  log([20, 32], [66, 66], 11, 8);
  cut(66, 66, 8);

  log([-70, 68], [76, 14], 15, 18);
  cut(-70, 68, 15);

  // Lumut di punggung kayu.
  [
    [-52, 75, 16, 5],
    [-33, 69, 11, 5],
    [-6, 58, 13, 4],
    [48, 62, 10, 4],
    [58, 33, 6, 2],
  ].forEach(([x, y, rx, ry]) => mossPatch(x, y, rx, ry));

  // Sulur daun.
  for (const [x, y, length] of [
    [-56, 70, 26],
    [-38, 62, 18],
    [-12, 52, 32],
    [0, 48, 22],
    [52, 56, 15],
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

  // Rumpun daun runcing.
  for (const [tx, ty] of [
    [-15, 12],
    [-10, 22],
    [-3, 27],
    [6, 21],
    [13, 16],
    [17, 7],
  ]) {
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const x = 14 + tx * t;
      const y = 44 + ty * Math.sin(t * 1.9);

      set(x, y, C.leafLight);

      if (t < 0.7) {
        set(x + 1, y, C.leaf);
      }
    }
  }

  const graphic = new Graphics();

  for (const [key, color] of cells) {
    const [x, y] = key.split(",").map(Number);

    const isMoss = [
      C.mossDark,
      C.moss,
      C.mossLight,
      C.shine,
    ].includes(color);

    const isLeaf = [
      C.leaf,
      C.leafLight,
    ].includes(color);

    const factor = isMoss
      ? DIM.moss
      : isLeaf
        ? DIM.leaf
        : DIM.bark;

    graphic
      .rect(x * P, -(y + 1) * P, P, P)
      .fill(shade(color, factor));
  }

  return graphic;
}

// Debu saat log menghantam tanah.
function createImpactDust() {
  const dust = new Container();
  const particles = [];

  for (let i = 0; i < 14; i++) {
    const graphic = new Graphics();
    const size = i % 3 === 0 ? 4 : 3;

    graphic
      .rect(0, 0, size, size)
      .fill(i % 2 === 0 ? C.dust : C.bark[2]);

    graphic.visible = false;
    dust.addChild(graphic);

    particles.push({
      graphic,
      direction: i < 7 ? -1 : 1,
      speed: 0.65 + (i % 5) * 0.25,
      rise: 7 + (i % 4) * 4,
      delay: (i % 7) * 15,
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

  const holder = layer._logHolder;
  const particles = layer._impactDust.particles;

  if (!holder) return;

  holder.visible = true;
  holder.position.y = -460;
  holder.rotation = 0;
  holder.scale.set(1, 1);

  for (const particle of particles) {
    particle.graphic.visible = false;
    particle.graphic.alpha = 0;
  }

  if (!ticker) {
    holder.position.y = 0;
    return;
  }

  let elapsed = 0;
  let impactStarted = false;

  const DROP_DURATION = 600;
  const BOUNCE_DURATION = 220;
  const SETTLE_DURATION = 260;
  const TOTAL_DURATION =
    DROP_DURATION + BOUNCE_DURATION + SETTLE_DURATION;

  const initialRotation = -0.12;

  const animate = (delta) => {
    elapsed += delta.deltaMS;

    if (elapsed < DROP_DURATION) {
      const t = elapsed / DROP_DURATION;
      const eased = t * t;

      holder.position.y = -460 + eased * 472;
      holder.rotation = initialRotation * (1 - eased);
      holder.scale.set(1, 1);
    } else {
      if (!impactStarted) {
        impactStarted = true;

        // Sedikit gepeng saat menghantam tanah.
        holder.position.y = 12;
        holder.rotation = 0.035;
        holder.scale.set(1.08, 0.82);

        for (const particle of particles) {
          particle.graphic.visible = true;
        }
      }

      const bounceElapsed = elapsed - DROP_DURATION;

      if (bounceElapsed < BOUNCE_DURATION) {
        const t = bounceElapsed / BOUNCE_DURATION;
        const eased = 1 - Math.pow(1 - t, 3);

        holder.position.y = 12 - eased * 17;
        holder.rotation = 0.035 * (1 - eased);
        holder.scale.x = 1.08 - eased * 0.08;
        holder.scale.y = 0.82 + eased * 0.18;
      } else {
        const t = Math.min(
          1,
          (bounceElapsed - BOUNCE_DURATION) / SETTLE_DURATION
        );

        const settle = 1 - t;

        holder.position.y = -5 * settle;
        holder.rotation = -0.015 * settle;
        holder.scale.x = 1 + 0.08 * settle;
        holder.scale.y = 1 - 0.18 * settle;
      }
    }

    // Debu menyebar dari titik benturan.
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

      const t = Math.min(1, localTime / 440);

      p.visible = t < 1;
      p.alpha = 1 - t;

      p.position.set(
        particle.direction * particle.speed * localTime,
        -particle.rise * t + Math.sin(t * Math.PI) * 4
      );
    }

    if (elapsed >= TOTAL_DURATION) {
      holder.position.y = 0;
      holder.rotation = 0;
      holder.scale.set(1, 1);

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

export function createLogLayer(config, options = {}) {
  const layer = new Container();
  updateLogLayer(layer, config, options);
  return layer;
}

export function updateLogLayer(
  layer,
  config,
  {
    offsetX = 400,
    offsetY = -5,
    tilt = -15,
  } = {}
) {
  stopAnimation(layer);

  layer.removeChildren().forEach((child) => {
    child.destroy({ children: true });
  });

  layer._logHolder = null;
  layer._impactDust = null;

  if (!config) return;

  const { left, right, soilY } = config.interior;
  const centerX = (right - left) / 2;

  const logGraphic = drawLog();
  const holder = new Container();

  logGraphic.position.set(centerX + offsetX, 0);
  logGraphic.rotation = (tilt * Math.PI) / 180;

  holder.addChild(logGraphic);

  const { dust, particles } = createImpactDust();

  dust.position.set(centerX + offsetX, 0);

  // Debu berada di belakang log.
  layer.addChild(dust);
  layer.addChild(holder);

  layer.scale.set(0.6);
  layer.position.set(left, soilY + offsetY);

  layer._logHolder = holder;
  layer._impactDust = { dust, particles };

  layer.setPhase = (phase, ticker) => {
    const current = Math.max(0, Math.min(1, phase));

    if (current === 0) {
      stopAnimation(layer);

      holder.visible = false;
      dust.visible = false;

      return;
    }

    dust.visible = true;
    holder.visible = true;

    playEntrance(layer, ticker);
  };

  layer.setPhase(0);
}
