"use client";

import { useEffect, useRef } from "react";
import { Application, Container, Graphics } from "pixi.js";
import { createGrassLayer } from "./layers/GrassLayer";
import { createFirefliesLayer } from "./layers/FirefliesLayer";
import { createParticlesLayer } from "./layers/ParticlesLayer";
import { createJarLayer } from "./layers/JarLayer";

import {
  createFoundationLayer,
  updateFoundationLayer,
} from "./layers/FoundationLayer";

import {
  createFoliageLayer,
  updateFoliageLayer,
} from "./layers/FoliageLayer";

import { createJarConfig } from "./config/JarConfig";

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

function createRoomLayer() {
  const room = new Container();

  // Background
  rect(room, 0, 0, WORLD_WIDTH, WORLD_HEIGHT, 0xc9c2a8);

  // Wall shading
  rect(room, 0, 0, WORLD_WIDTH, 20, 0xb6ae94, 0.45);

  // Table
  rect(room, 0, 620, WORLD_WIDTH, 100, 0x76563d);
  rect(room, 0, 620, WORLD_WIDTH, 10, 0x96704e);
  rect(room, 0, 630, WORLD_WIDTH, 5, 0x59432f);

  // Table texture
  rect(room, 340, 675, 170, 4, 0x89694a, 0.4);
  rect(room, 800, 660, 130, 4, 0x59432f, 0.35);

  return room;
}

function positionFoliage(foliage, config) {
  const slots = config.plantSlots;

  if (!slots || slots.length < 2) {
    return;
  }

  const firstSlot = slots[0];
  const lastSlot = slots[slots.length - 1];

  // Original foliage coordinate system
  const originalFirstX = 365;
  const originalLastX = 590;
  const originalSoilY = 365;

  const scaleX =
    (lastSlot.x - firstSlot.x) /
    (originalLastX - originalFirstX);

  const scaleY = scaleX;

  foliage.scale.set(scaleX, scaleY);

  foliage.position.set(
    firstSlot.x - originalFirstX * scaleX,
    config.interior.soilY - originalSoilY * scaleY
  );
}

function createScene(config, plants, foundationStep) {
  const scene = new Container();

  scene.addChild(createRoomLayer());

  const foundation = createFoundationLayer(
    foundationStep,
    config
  );

  const foliage = createFoliageLayer(plants);
  positionFoliage(foliage, config);

  // Area hidup di dalam jar.
  const { left, right, top, bottom } = config.interior;

  const surfaceY = bottom - 80;
  const areaWidth = right - left;
  const areaHeight = surfaceY - top;

  const grass = createGrassLayer({
    width: areaWidth,
    height: areaHeight,
    groundY: areaHeight,
    seed: config.seed + 10,
    density: 1,
  });

  const particles = createParticlesLayer({
    width: areaWidth,
    height: areaHeight,
    seed: config.seed + 20,
  });

  const fireflies = createFirefliesLayer({
    width: areaWidth,
    height: areaHeight,
    seed: config.seed + 30,
  });

  // Pindahkan layer ke koordinat interior jar.
  grass.container.position.set(left, top);
  particles.container.position.set(left, top);
  fireflies.container.position.set(left, top);

  // Tampilkan setelah foundation selesai.
  const lifeVisible = foundationStep >= 4;

  grass.container.visible = lifeVisible;
  particles.container.visible = lifeVisible;
  fireflies.container.visible = lifeVisible;

  const jar = createJarLayer(config);

  // Urutan render.
  scene.addChild(foundation);
  scene.addChild(grass.container);
  scene.addChild(foliage);
  scene.addChild(particles.container);
  scene.addChild(fireflies.container);
  scene.addChild(jar);

  return {
    scene,
    foundation,
    foliage,

    animatedLayers: {
      grass,
      particles,
      fireflies,
    },
  };
}


export function TerrariumScene({
  plants = [],
  foundationStep = 0,
  jarShape = "round",
  jarSeed = 20261208,
}) {
  const hostRef = useRef(null);
  const animationRef = useRef(null);
  const appRef = useRef(null);
  const sceneRef = useRef(null);
  const foundationRef = useRef(null);
  const foliageRef = useRef(null);
  const resizeRef = useRef(null);

  const propsRef = useRef({ plants, foundationStep, jarShape, jarSeed });

  // Selalu simpan props terbaru.
  propsRef.current = { plants, foundationStep, jarShape, jarSeed };

  // Initialize PixiJS satu kali.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let observer = null;

    const pixiApp = new Application();

    async function initialize() {
      try {
        await pixiApp.init({
          backgroundColor: 0xc9c2a8,
          antialias: false,
          autoDensity: true,
          resolution: Math.min(window.devicePixelRatio || 1, 2),
          roundPixels: true,
        });

        if (disposed) {
          pixiApp.ticker.remove(updateAnimations);
          animationRef.current = null;
          pixiApp.destroy();
          return;
        }

        appRef.current = pixiApp;

        const canvas = pixiApp.canvas;
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.style.display = "block";
        canvas.style.imageRendering = "pixelated";

        host.appendChild(canvas);

        function resizeScene() {
          if (disposed) return;

          const width = host.clientWidth;
          const height = host.clientHeight;

          if (!width || !height) return;

          pixiApp.renderer.resize(width, height);

          const scene = sceneRef.current;
          if (!scene) return;

          const config = createJarConfig({
            shapeId: propsRef.current.jarShape,
            seed: propsRef.current.jarSeed,
          });

          const zoom = 1.60;

          const scale =
            Math.max(width / WORLD_WIDTH, height / WORLD_HEIGHT) * zoom;

          scene.scale.set(scale);

          const jarCenterX =
            (config.bounds.left + config.bounds.right) / 2;

          const jarCenterY =
            (config.bounds.top + config.bounds.bottom) / 2;

          scene.position.set(
            width / 2 - jarCenterX * scale,
            height / 2 - jarCenterY * scale
          );
        }

        function updateAnimations() {
          const layers = animationRef.current;
          if (!layers) return;

          const time = pixiApp.ticker.lastTime / 1000;

          layers.grass.update(time);
          layers.particles.update(time);
          layers.fireflies.update(time);
        }

        pixiApp.ticker.add(updateAnimations);

        resizeRef.current = resizeScene;

        observer = new ResizeObserver(resizeScene);
        observer.observe(host);

        // Buat scene menggunakan pilihan terbaru.
        rebuildScene();
      } catch (error) {
        console.error("Terrarium initialization failed:", error);
      }
    }

    function rebuildScene() {
      if (disposed || !appRef.current) return;

      try {
        const { plants, foundationStep, jarShape, jarSeed } =
          propsRef.current;

        const config = createJarConfig({
          shapeId: jarShape,
          seed: jarSeed,
        });

        const built = createScene(config, plants, foundationStep);
        animationRef.current = built.animatedLayers;
        // Hapus scene sebelumnya tanpa membuat ulang Application.
        if (sceneRef.current) {
          pixiApp.stage.removeChild(sceneRef.current);
          sceneRef.current.destroy({ children: true });
        }

        sceneRef.current = built.scene;
        foundationRef.current = built.foundation;
        foliageRef.current = built.foliage;

        pixiApp.stage.addChild(built.scene);

        resizeRef.current?.();
      } catch (error) {
        console.error("Terrarium scene rebuild failed:", error);
      }
    }

    initialize();

    return () => {
      disposed = true;

      observer?.disconnect();

      resizeRef.current = null;
      sceneRef.current = null;
      foundationRef.current = null;
      foliageRef.current = null;
      appRef.current = null;

      if (pixiApp.renderer) {
        pixiApp.destroy(true, {
          children: true,
          texture: false,
          textureSource: false,
        });
      }
    };
  }, []);

  // Ganti scene ketika bentuk jar berubah.
  useEffect(() => {
    if (!appRef.current) return;

    const config = createJarConfig({
      shapeId: jarShape,
      seed: jarSeed,
    });

    try {
      const built = createScene(config, plants, foundationStep);
      animationRef.current = built.animatedLayers;
      if (sceneRef.current) {
        appRef.current.stage.removeChild(sceneRef.current);
        sceneRef.current.destroy({ children: true });
      }

      sceneRef.current = built.scene;
      foundationRef.current = built.foundation;
      foliageRef.current = built.foliage;

      appRef.current.stage.addChild(built.scene);
      resizeRef.current?.();
    } catch (error) {
      console.error("Jar shape change failed:", error);
    }
  }, [jarShape, jarSeed]);

  // Update foundation.
  useEffect(() => {
    if (!foundationRef.current) return;

    const config = createJarConfig({
      shapeId: jarShape,
      seed: jarSeed,
    });

    updateFoundationLayer(
      foundationRef.current,
      foundationStep,
      config
    );
  }, [foundationStep, jarShape, jarSeed]);

  // Tampilkan layer kehidupan saat foundation selesai.
  useEffect(() => {
    const layers = animationRef.current;
    if (!layers) return;

    const visible = foundationStep >= 4;

    layers.grass.container.visible = visible;
    layers.particles.container.visible = visible;
    layers.fireflies.container.visible = visible;
  }, [foundationStep]);

  // Update foliage.
  useEffect(() => {
    if (!foliageRef.current) return;

    updateFoliageLayer(foliageRef.current, plants);
  }, [plants]);

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 h-full w-full overflow-hidden"
    />
  );
}

