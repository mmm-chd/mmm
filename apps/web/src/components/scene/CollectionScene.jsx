
"use client";

import { useEffect, useRef } from "react";
import { Application, Container, Graphics } from "pixi.js";

const WORLD_WIDTH = 1280;
const WORLD_HEIGHT = 720;

function rect(parent, x, y, width, height, color, alpha = 1) {
  const graphic = new Graphics();

  graphic
    .rect(x, y, width, height)
    .fill({ color, alpha });

  parent.addChild(graphic);
  return graphic;
}

/* ---------- Mini terrarium placeholder ---------- */

function createMiniJar(parent, x, y, scale = 1, biomeColor = 0x718b48) {
  const jar = new Container();
  jar.position.set(x, y);
  jar.scale.set(scale);

  // Shadow
  rect(jar, 4, 86, 74, 7, 0x291b14, 0.35);

  // Lid
  rect(jar, 25, 0, 32, 7, 0x59402c);
  rect(jar, 21, 7, 40, 6, 0x8c6541);
  rect(jar, 25, 7, 32, 3, 0xb18455);

  // Glass body
  rect(jar, 19, 13, 44, 5, 0xc9d8bd, 0.75);
  rect(jar, 13, 18, 56, 55, 0xd7e5c9, 0.3);
  rect(jar, 17, 73, 48, 8, 0xc9d8bd, 0.65);

  // Biome contents
  rect(jar, 19, 57, 44, 15, 0x59402c);
  rect(jar, 19, 53, 44, 5, 0x8b633b);
  rect(jar, 24, 39, 10, 14, biomeColor);
  rect(jar, 39, 31, 12, 22, biomeColor);
  rect(jar, 53, 42, 7, 11, biomeColor);

  // Foliage highlights
  rect(jar, 26, 36, 5, 4, 0xa9c66a);
  rect(jar, 42, 27, 5, 5, 0xb6ce76);
  rect(jar, 54, 39, 4, 4, 0xa9c66a);

  // Glass highlights
  rect(jar, 16, 24, 3, 25, 0xffffff, 0.55);
  rect(jar, 62, 28, 2, 18, 0xffffff, 0.3);

  parent.addChild(jar);
  return jar;
}

/* ---------- Wooden shelf ---------- */

function createWoodenShelf(parent) {
  const shelf = new Container();

  // Shadow behind the shelf
  rect(shelf, 160, 125, 960, 485, 0x35402f, 0.25);

  // Back board
  rect(shelf, 180, 105, 920, 500, 0x543923);
  rect(shelf, 194, 119, 892, 472, 0x765033);

  // Back board wooden texture
  rect(shelf, 210, 140, 4, 420, 0x98704a, 0.45);
  rect(shelf, 1060, 135, 4, 430, 0x4c3221, 0.45);
  rect(shelf, 450, 130, 3, 450, 0x4c3221, 0.2);
  rect(shelf, 790, 130, 3, 450, 0x4c3221, 0.2);

  // Left and right frame
  rect(shelf, 165, 95, 30, 525, 0x4a3020);
  rect(shelf, 165, 95, 8, 525, 0x966b43);
  rect(shelf, 1085, 95, 30, 525, 0x4a3020);
  rect(shelf, 1107, 95, 8, 525, 0x966b43);

  // Top board
  rect(shelf, 150, 90, 960, 28, 0x4a3020);
  rect(shelf, 150, 90, 960, 8, 0xa77a4d);
  rect(shelf, 150, 110, 960, 8, 0x67452c);

  // Shelf levels
  const levels = [270, 425, 580];

  levels.forEach((y) => {
    // Shelf shadow
    rect(shelf, 190, y + 8, 900, 12, 0x352216);

    // Main plank
    rect(shelf, 180, y, 920, 20, 0x69462c);
    rect(shelf, 180, y, 920, 6, 0xb18455);
    rect(shelf, 180, y + 16, 920, 7, 0x49301f);

    // Pixel wood grain
    rect(shelf, 260, y + 9, 80, 3, 0x8c6541, 0.65);
    rect(shelf, 620, y + 10, 110, 3, 0x4e3321, 0.5);
    rect(shelf, 900, y + 8, 65, 3, 0x98704a, 0.5);
  });

  // Small wooden supports
  [270, 425, 580].forEach((y) => {
    rect(shelf, 205, y - 14, 18, 14, 0x50331f);
    rect(shelf, 1040, y - 14, 18, 14, 0x50331f);
  });

  // Mini terrariums - temporary placeholders
  createMiniJar(shelf, 280, 178, 0.85, 0x718b48);
  createMiniJar(shelf, 490, 178, 0.85, 0x718b48);
  createMiniJar(shelf, 700, 178, 0.85, 0x718b48);
  createMiniJar(shelf, 910, 178, 0.85, 0x718b48);

  createMiniJar(shelf, 350, 333, 0.85, 0x9bc8df);
  createMiniJar(shelf, 560, 333, 0.85, 0x9bc8df);
  createMiniJar(shelf, 770, 333, 0.85, 0x9bc8df);

  createMiniJar(shelf, 460, 488, 0.85, 0xc99a50);
  createMiniJar(shelf, 670, 488, 0.85, 0xc99a50);
  createMiniJar(shelf, 880, 488, 0.85, 0xc99a50);

  parent.addChild(shelf);
  return shelf;
}

/* ---------- Collection room ---------- */

function createCollectionRoom() {
  const scene = new Container();

  // Wall
  rect(scene, 0, 0, WORLD_WIDTH, WORLD_HEIGHT, 0xa8b5a0);

  // Wall details
  rect(scene, 0, 0, WORLD_WIDTH, 18, 0xb6ae94, 0.45);
  rect(scene, 0, 605, WORLD_WIDTH, 15, 0x8a7558);

  // Floor
  rect(scene, 0, 620, WORLD_WIDTH, 100, 0x76563d);
  rect(scene, 0, 620, WORLD_WIDTH, 10, 0x96704e);
  rect(scene, 0, 630, WORLD_WIDTH, 5, 0x59432f);

  // Floor texture
  rect(scene, 100, 675, 180, 4, 0x59432f, 0.35);
  rect(scene, 600, 660, 140, 4, 0x89694a, 0.4);
  rect(scene, 1000, 690, 150, 4, 0x59432f, 0.35);

  createWoodenShelf(scene);

  return scene;
}

export function CollectionScene() {
  const hostRef = useRef(null);
  const appRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let observer = null;

    const app = new Application();

    async function initialize() {
      try {
        await app.init({
          backgroundColor: 0xa8b5a0,
          antialias: false,
          autoDensity: true,
          resolution: Math.min(window.devicePixelRatio || 1, 2),
          roundPixels: true,
        });

        if (disposed) {
          app.destroy();
          return;
        }

        appRef.current = app;

        const canvas = app.canvas;
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.style.display = "block";
        canvas.style.imageRendering = "pixelated";

        host.appendChild(canvas);

        const scene = createCollectionRoom();
        sceneRef.current = scene;
        app.stage.addChild(scene);

        function resizeScene() {
          if (disposed) return;

          const width = host.clientWidth;
          const height = host.clientHeight;

          if (!width || !height) return;

          app.renderer.resize(width, height);

          const scale = Math.max(
            width / WORLD_WIDTH,
            height / WORLD_HEIGHT
          );

          scene.scale.set(scale);
          scene.position.set(
            (width - WORLD_WIDTH * scale) / 2,
            (height - WORLD_HEIGHT * scale) / 2
          );
        }

        resizeScene();

        observer = new ResizeObserver(resizeScene);
        observer.observe(host);
      } catch (error) {
        console.error("Collection scene initialization failed:", error);
      }
    }

    initialize();

    return () => {
      disposed = true;
      observer?.disconnect();

      sceneRef.current = null;
      appRef.current = null;

      if (app.renderer) {
        app.destroy(true, {
          children: true,
          texture: false,
          textureSource: false,
        });
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 h-full w-full overflow-hidden"
    />
  );
}
