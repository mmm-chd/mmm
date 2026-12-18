
import { Container, Graphics, Rectangle, BlurFilter } from "pixi.js";

const COLORS = {
  fog: 0xe8eee8,
  condensation: 0xf5f7ef,
};

function createRandom(seed) {
  let value = seed || 1;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function createGlassFogLayer(config, options = {}) {
  const layer = new Container();
  updateGlassFogLayer(layer, config, options);
  return layer;
}

export function updateGlassFogLayer(
  layer,
  config,
  { seed = 20261214, onCleared } = {}
) {
  if (layer._fadeTicker && layer._fadeAnimation) {
    layer._fadeTicker.remove(layer._fadeAnimation);
  }

  layer.removeChildren().forEach((child) => child.destroy());

  if (!config?.interior) return;

  const { left, right, top, soilY } = config.interior;
  const width = right - left;
  const height = soilY - top;

  const random = createRandom(seed);

  const fog = new Container();
  const condensation = new Container();
  const interaction = new Container();

  const fogPatches = [];
  const droplets = [];

  layer.position.set(left, top);

  // 1. ORGANIC FOG
  const fogCount = Math.floor((width * height) / 1100);

  for (let i = 0; i < fogCount; i++) {
    const graphic = new Graphics();

    const radiusX = 35 + random() * 95;
    const radiusY = 20 + random() * 65;

    const x = random() * width;
    const y = random() * height;

    const alpha = 0.12 + random() * 0.17;

    graphic
      .ellipse(0, 0, radiusX, radiusY)
      .fill({ color: COLORS.fog });

    graphic.position.set(x, y);
    graphic.alpha = alpha;

    fog.addChild(graphic);

    fogPatches.push({
      graphic,
      x,
      y,
      radius: Math.max(radiusX, radiusY),
      baseAlpha: alpha,
    });
  }

  fog.filters = [
    new BlurFilter({
      strength: 24,
      quality: 4,
    }),
  ];

  // 2. CONDENSATION DROPLETS
  const dropletCount = Math.floor((width * height) / 1500);

  for (let i = 0; i < dropletCount; i++) {
    const graphic = new Graphics();

    const size = 2 + Math.floor(random() * 4);
    const alpha = 0.16 + random() * 0.22;

    graphic
      .ellipse(0, 0, size * 0.65, size * 1.2)
      .fill({ color: COLORS.condensation });

    graphic.position.set(
      Math.floor(random() * width),
      Math.floor(random() * height)
    );

    graphic.alpha = alpha;
    condensation.addChild(graphic);

    droplets.push({
      graphic,
      baseAlpha: alpha,
    });
  }

  // 3. CURSOR INTERACTION
  interaction.eventMode = "static";
  interaction.cursor = "grab";
  interaction.hitArea = new Rectangle(0, 0, width, height);

  let isWiping = false;
  let wipeCompleted = false;

  function wipeAt(x, y) {
    for (const patch of fogPatches) {
      const { graphic, x: px, y: py, radius } = patch;

      if (graphic.alpha <= 0) continue;

      const distance = Math.hypot(px - x, py - y);
      const wipeRadius = 90 + radius * 0.25;

      if (distance >= wipeRadius) continue;

      const strength = 1 - distance / wipeRadius;

      graphic.alpha = Math.max(
        0,
        graphic.alpha - 0.22 * strength
      );
    }

    for (const droplet of droplets) {
      const graphic = droplet.graphic;

      if (graphic.alpha <= 0) continue;

      const distance = Math.hypot(
        graphic.x - x,
        graphic.y - y
      );

      if (distance >= 75) continue;

      const strength = 1 - distance / 75;

      graphic.alpha = Math.max(
        0,
        graphic.alpha - 0.2 * strength
      );
    }

    const remaining =
      fogPatches.some(({ graphic }) => graphic.alpha > 0.01) ||
      droplets.some(({ graphic }) => graphic.alpha > 0.01);

    if (!remaining && !wipeCompleted) {
      wipeCompleted = true;
      layer._onCleared?.();
    }
  }

  interaction.on("pointerdown", (event) => {
    isWiping = true;
    interaction.cursor = "grabbing";

    const point = event.getLocalPosition(layer);
    wipeAt(point.x, point.y);
  });

  interaction.on("pointermove", (event) => {
    if (!isWiping) return;

    const point = event.getLocalPosition(layer);
    wipeAt(point.x, point.y);
  });

  const stopWiping = () => {
    isWiping = false;
    interaction.cursor = "grab";
  };

  interaction.on("pointerup", stopWiping);
  interaction.on("pointerupoutside", stopWiping);

  // 4. LAYER ORDER
  layer.addChild(fog);
  layer.addChild(condensation);
  layer.addChild(interaction);

  layer._fogPatches = fogPatches;
  layer._droplets = droplets;
  layer._interaction = interaction;

  layer._fadeTicker = null;
  layer._fadeAnimation = null;
  layer._glassPhase = 0;
  layer._onCleared = onCleared;

  function restoreFog() {
    wipeCompleted = false;

    fogPatches.forEach(({ graphic, baseAlpha }) => {
      graphic.alpha = baseAlpha;
    });

    droplets.forEach(({ graphic, baseAlpha }) => {
      graphic.alpha = baseAlpha;
    });
  }

  // 5. PHASE CONTROLLER
  layer.setPhase = (phase, ticker) => {
    const previousPhase = layer._glassPhase;
    const nextPhase = clamp(phase, 0, 2);

    if (nextPhase === layer._glassPhase) return;

    layer._glassPhase = nextPhase;

    if (layer._fadeTicker && layer._fadeAnimation) {
      layer._fadeTicker.remove(layer._fadeAnimation);
    }

    layer._fadeTicker = null;
    layer._fadeAnimation = null;

    isWiping = false;

    // PHASE 0: Kaca berkabut kembali.
    if (nextPhase === 0) {
      layer.visible = true;
      interaction.eventMode = "none";
      restoreFog();
      return;
    }

    // PHASE 1: Bisa dibersihkan dengan cursor.
    if (nextPhase === 1) {
      if (previousPhase === 2) restoreFog();

      layer.visible = true;
      interaction.eventMode = "static";
      interaction.cursor = "grab";
      return;
    }

    // PHASE 2: Sisa embun menghilang.
    interaction.eventMode = "none";

    const targets = [...fogPatches, ...droplets];

    const startingAlphas = targets.map(
      ({ graphic }) => graphic.alpha
    );

    if (!ticker) {
      targets.forEach(({ graphic }) => {
        graphic.alpha = 0;
      });

      return;
    }

    let elapsed = 0;
    const duration = 1100;

    const fade = (ticker) => {
      elapsed += ticker.elapsedMS;

      const progress = clamp(elapsed / duration, 0, 1);
      const remaining = 1 - progress;

      targets.forEach(({ graphic }, index) => {
        graphic.alpha = startingAlphas[index] * remaining;
      });

      if (progress >= 1) {
        targets.forEach(({ graphic }) => {
          graphic.alpha = 0;
        });

        ticker.remove(fade);

        layer._fadeTicker = null;
        layer._fadeAnimation = null;
      }
    };

    layer._fadeTicker = ticker;
    layer._fadeAnimation = fade;

    ticker.add(fade);
  };

  layer.visible = true;
  interaction.eventMode = "none";
}
