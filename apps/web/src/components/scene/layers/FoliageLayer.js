
import { Container, Graphics } from "pixi.js";
import { stageForPoints } from "@/domain/growth";

const SLOT_X = [365, 410, 455, 500, 545, 590];
const SOIL_Y = 365;

const PALETTE = {
  fern: {
    outline: 0x344c35,
    stem: 0x456b42,
    dark: 0x527e49,
    light: 0x80a45c,
  },
  flower: {
    outline: 0x59434a,
    stem: 0x456b42,
    dark: 0x527e49,
    light: 0xe5b5a0,
  },
  moss: {
    outline: 0x40513a,
    stem: 0x526b3e,
    dark: 0x718b4d,
    light: 0x9cae69,
  },
  mushroom: {
    outline: 0x554035,
    stem: 0xd9c39b,
    dark: 0xa95e49,
    light: 0xd98a65,
  },
  cactus: {
    outline: 0x365642,
    stem: 0x477b52,
    dark: 0x659b61,
    light: 0x9bc17b,
  },
  succulent: {
    outline: 0x536c57,
    stem: 0x668b69,
    dark: 0x86a77b,
    light: 0xb2c59a,
  },
  "broad-leaf": {
    outline: 0x36513c,
    stem: 0x3f7049,
    dark: 0x548e55,
    light: 0x86b46d,
  },
};

function pixel(parent, x, y, width, height, color) {
  const graphic = new Graphics();

  graphic
    .rect(x, y, width, height)
    .fill(color);

  parent.addChild(graphic);
  return graphic;
}

function outlinedPixel(parent, x, y, width, height, color, outline) {
  pixel(parent, x - 2, y - 2, width + 4, height + 4, outline);
  pixel(parent, x, y, width, height, color);
}

function drawFern(parent, x, y, stage, colors) {
  const height = stage === 1 ? 22 : stage === 2 ? 40 : 58;

  pixel(parent, x - 2, y - height, 4, height, colors.stem);

  const levels = stage === 1 ? 1 : stage === 2 ? 3 : 4;

  for (let i = 0; i < levels; i++) {
    const leafY = y - 10 - i * 12;
    const spread = 9 + i * 2;

    outlinedPixel(
      parent, x - spread - 9, leafY,
      10, 5, colors.dark, colors.outline,
    );

    pixel(
      parent, x - spread - 9, leafY - 4,
      5, 4, colors.light,
    );

    outlinedPixel(
      parent, x + spread, leafY - 7,
      10, 5, colors.dark, colors.outline,
    );

    pixel(
      parent, x + spread + 5, leafY - 11,
      5, 4, colors.light,
    );
  }

  if (stage >= 2) {
    pixel(parent, x - 3, y - height - 7, 6, 9, colors.light);
  }
}

function drawFlower(parent, x, y, stage, colors) {
  const height = stage === 1 ? 20 : stage === 2 ? 38 : 48;

  pixel(parent, x - 2, y - height, 4, height, colors.stem);

  if (stage >= 2) {
    outlinedPixel(
      parent, x - 15, y - 25,
      12, 6, colors.dark, colors.outline,
    );
    outlinedPixel(
      parent, x + 3, y - 34,
      12, 6, colors.dark, colors.outline,
    );
  }

  if (stage >= 3) {
    const flowerY = y - height - 7;

    outlinedPixel(
      parent, x - 5, flowerY - 5,
      10, 10, colors.light, colors.outline,
    );

    pixel(parent, x - 2, flowerY - 2, 5, 5, 0xf3d47c);
    pixel(parent, x - 10, flowerY, 5, 5, colors.light);
    pixel(parent, x + 5, flowerY, 5, 5, colors.light);
  }
}

function drawMoss(parent, x, y, stage, colors) {
  const width = stage === 1 ? 12 : stage === 2 ? 28 : 42;
  const height = stage === 1 ? 7 : stage === 2 ? 14 : 19;

  outlinedPixel(
    parent,
    x - width / 2,
    y - height,
    width,
    height,
    colors.dark,
    colors.outline,
  );

  pixel(parent, x - width / 2 + 4, y - height - 5, 8, 5, colors.light);

  if (stage >= 2) {
    pixel(parent, x + 5, y - height - 7, 9, 7, colors.light);
    pixel(parent, x - 13, y - height - 4, 8, 4, colors.light);
  }
}

function drawMushroom(parent, x, y, stage, colors) {
  const count = stage === 1 ? 1 : stage === 2 ? 2 : 3;

  pixel(parent, x - 3, y - 19, 6, 18, colors.stem);

  if (count >= 1) {
    outlinedPixel(
      parent, x - 11, y - 24,
      22, 8, colors.dark, colors.outline,
    );
    pixel(parent, x - 5, y - 28, 10, 4, colors.light);
  }

  if (count >= 2) {
    pixel(parent, x - 20, y - 14, 5, 10, colors.stem);
    outlinedPixel(
      parent, x - 26, y - 18,
      17, 6, colors.dark, colors.outline,
    );
  }

  if (count >= 3) {
    pixel(parent, x + 15, y - 12, 5, 10, colors.stem);
    outlinedPixel(
      parent, x + 8, y - 17,
      18, 6, colors.light, colors.outline,
    );
  }
}

function drawCactus(parent, x, y, stage, colors) {
  const height = stage === 1 ? 20 : stage === 2 ? 39 : 55;

  outlinedPixel(
    parent, x - 5, y - height,
    10, height, colors.dark, colors.outline,
  );

  if (stage >= 2) {
    outlinedPixel(
      parent, x - 18, y - 29,
      9, 20, colors.dark, colors.outline,
    );
    pixel(parent, x - 14, y - 33, 5, 8, colors.light);
  }

  if (stage >= 3) {
    outlinedPixel(
      parent, x + 9, y - 43,
      9, 18, colors.dark, colors.outline,
    );
    pixel(parent, x + 12, y - 47, 5, 8, colors.light);
  }
}

function drawSucculent(parent, x, y, stage, colors) {
  const size = stage === 1 ? 12 : stage === 2 ? 22 : 32;

  pixel(parent, x - 3, y - size, 6, size, colors.stem);

  for (let i = 0; i < 4; i++) {
    const spread = 5 + i * 3;
    const leafY = y - size + i * 5;

    outlinedPixel(
      parent, x - spread - 8, leafY,
      9, 7, colors.dark, colors.outline,
    );

    outlinedPixel(
      parent, x + spread, leafY - 4,
      9, 7, colors.light, colors.outline,
    );
  }
}

function drawBroadLeaf(parent, x, y, stage, colors) {
  const height = stage === 1 ? 20 : stage === 2 ? 39 : 55;

  pixel(parent, x - 3, y - height, 6, height, colors.stem);

  outlinedPixel(
    parent, x - 22, y - height + 9,
    20, 12, colors.dark, colors.outline,
  );

  pixel(
    parent, x - 17, y - height + 12,
    10, 4, colors.light,
  );

  if (stage >= 2) {
    outlinedPixel(
      parent, x + 3, y - height + 2,
      21, 13, colors.light, colors.outline,
    );
    pixel(parent, x + 9, y - height + 5, 10, 4, colors.dark);
  }

  if (stage >= 3) {
    outlinedPixel(
      parent, x - 12, y - height - 15,
      22, 12, colors.dark, colors.outline,
    );
    pixel(parent, x - 7, y - height - 12, 10, 4, colors.light);
  }
}

function drawPlant(parent, plant) {
  const slot = Math.max(0, Math.min(5, plant.slot ?? 0));
  const x = SLOT_X[slot];

  const stage = Math.max(
    0,
    Math.min(
      3,
      typeof plant.stage === "number"
        ? plant.stage
        : stageForPoints(plant.points ?? 0),
    ),
  );

  const colors = PALETTE[plant.species] ?? PALETTE.fern;

  // Seed
  if (stage === 0) {
    outlinedPixel(
      parent, x - 5, SOIL_Y - 6,
      10, 6, colors.light, colors.outline,
    );
    return;
  }

  switch (plant.species) {
    case "flower":
      drawFlower(parent, x, SOIL_Y, stage, colors);
      break;
    case "moss":
      drawMoss(parent, x, SOIL_Y, stage, colors);
      break;
    case "mushroom":
      drawMushroom(parent, x, SOIL_Y, stage, colors);
      break;
    case "cactus":
      drawCactus(parent, x, SOIL_Y, stage, colors);
      break;
    case "succulent":
      drawSucculent(parent, x, SOIL_Y, stage, colors);
      break;
    case "broad-leaf":
      drawBroadLeaf(parent, x, SOIL_Y, stage, colors);
      break;
    case "fern":
    default:
      drawFern(parent, x, SOIL_Y, stage, colors);
      break;
  }
}

export function createFoliageLayer(plants = []) {
  const foliage = new Container();

  updateFoliageLayer(foliage, plants);

  return foliage;
}

export function updateFoliageLayer(foliage, plants = []) {
  foliage.removeChildren().forEach((child) => {
    child.destroy();
  });

  plants.forEach((plant) => {
    drawPlant(foliage, plant);
  });
}
