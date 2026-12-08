
import { Container, Graphics } from "pixi.js";

const PALETTE = {
  shadow: [0x465b2d, 0x526632, 0x5b7134],
  base: [0x657b37, 0x74883c, 0x829443],
  light: [0x94a64b, 0xa4b653, 0xb4c25f],
};

function createRandom(seed = 54321) {
  let value = Math.abs(Math.floor(seed)) % 2147483647;
  if (!value) value = 1;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function pick(random, colors) {
  return colors[Math.floor(random() * colors.length)];
}

function snap(value) {
  return Math.round(value / 2) * 2;
}

function createBlade(graphics, x, y, length, lean, width, color) {
  const baseX = snap(x);
  const baseY = snap(y);

  const tipX = snap(baseX + lean);
  const tipY = snap(baseY - length);

  const middleX = snap((baseX + tipX) / 2);
  const middleY = snap(baseY - length * 0.55);

  const halfWidth = Math.max(2, snap(width / 2));

  graphics
    .poly([
      baseX - halfWidth, baseY,
      middleX - halfWidth, middleY,
      tipX, tipY,
      middleX + halfWidth, middleY,
    ])
    .fill(color);
}

function createGrassTuft(random, variant = "normal") {
  const container = new Container();
  const graphics = new Graphics();

  const width = variant === "accent"
    ? 13 + random() * 13
    : 8 + random() * 12;

  const bladeCount = variant === "accent"
    ? 10 + Math.floor(random() * 8)
    : 5 + Math.floor(random() * 9);

  for (let i = 0; i < bladeCount; i++) {
    const angle = random() * Math.PI * 2;
    const distance = random() * width * 0.5;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance * 0.15;

    const length = variant === "accent"
      ? 12 + random() * 19
      : 7 + random() * 17;

    const lean =
      Math.cos(angle) * length * 0.65 +
      (random() - 0.5) * 7;

    const bladeWidth = random() > 0.8 ? 5 : 3;

    const color =
      random() > 0.78
        ? pick(random, PALETTE.light)
        : random() > 0.45
          ? pick(random, PALETTE.base)
          : pick(random, PALETTE.shadow);

    createBlade(
      graphics,
      x,
      y,
      length,
      lean,
      bladeWidth,
      color
    );
  }

  container.addChild(graphics);
  return container;
}

export function createGrassLayer({
  width = 960,
  height = 540,
  groundY = height,
  seed = 54321,
  density = 1,
} = {}) {
  const container = new Container();
  const random = createRandom(seed);
  const tufts = [];

  function addTuft(x, variant = "normal") {
    const tuft = createGrassTuft(random, variant);

    tuft.position.set(
      snap(Math.max(0, Math.min(width, x))),
      snap(groundY - random() * 5)
    );

    const scale = variant === "accent"
      ? 0.8 + random() * 0.5
      : 0.55 + random() * 0.65;

    tuft.scale.set(scale);

    container.addChild(tuft);

    tufts.push({
      sprite: tuft,
      phase: random() * Math.PI * 2,
      amplitude: 0.015 + random() * 0.025,
      bend: 0,
      targetBend: 0,
    });
  }

  // Rumpun utama: tersebar dalam kelompok, bukan garis rata.
  const clusterCount = Math.max(
    3,
    Math.round((width / 110) * density)
  );

  const spacing = width / clusterCount;

  for (let i = 0; i < clusterCount; i++) {
    const center = spacing * (i + 0.5) + (random() - 0.5) * spacing * 0.5;

    // Beberapa kelompok sengaja dibuat lebih renggang.
    const clusterDensity = random();

    const tuftCount = clusterDensity > 0.7
      ? 3 + Math.floor(random() * 3)
      : 5 + Math.floor(random() * 4);

    const clusterWidth = spacing * (0.35 + random() * 0.5);

    for (let j = 0; j < tuftCount; j++) {
      if (random() > 0.88) continue;

      const offset = (random() - 0.5) * clusterWidth;

      addTuft(center + offset);
    }

    // Rumpun tinggi sebagai aksen.
    if (random() > 0.35) {
      addTuft(
        center + (random() - 0.5) * clusterWidth,
        "accent"
      );
    }
  }

  // Rumput kecil yang mengisi beberapa celah.
  const scatteredCount = Math.round(width / 45 * density);

  for (let i = 0; i < scatteredCount; i++) {
    if (random() > 0.55) {
      addTuft(random() * width);
    }
  }

  let pointer = null;

  function setPointer(position) {
    pointer = position;
  }

  function update(time) {
    for (const tuft of tufts) {
      const wind =
        Math.sin(time * 1.3 + tuft.phase) *
        tuft.amplitude;

      if (pointer) {
        const dx = tuft.sprite.x - pointer.x;
        const dy = tuft.sprite.y - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const radius = 85;

        if (distance < radius && distance > 0) {
          const influence = 1 - distance / radius;
          tuft.targetBend = (dx / distance) * influence * 0.55;
        } else {
          tuft.targetBend = 0;
        }
      } else {
        tuft.targetBend = 0;
      }

      tuft.bend +=
        (tuft.targetBend - tuft.bend) * 0.08;

      tuft.sprite.rotation = wind + tuft.bend;
    }
  }

  return {
    container,
    setPointer,
    update,
  };
}
