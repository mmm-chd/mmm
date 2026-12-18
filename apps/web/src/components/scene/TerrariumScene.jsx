"use client";

import { useCallback, useEffect, useRef } from "react";
import { Application, Container, Graphics } from "pixi.js";

import { createGlassFogLayer } from "./layers/GlassFogLayer";
import { createTreeLayer } from "./layers/TreeLayer";
import { createHouseLayer } from "./layers/HouseLayer";
import { createGrassLayer } from "./layers/GrassLayer";
import { createFirefliesLayer } from "./layers/FirefliesLayer";
import { createParticlesLayer } from "./layers/ParticlesLayer";
import { createJarLayer } from "./layers/JarLayer";
import { createLanternLayer } from "./layers/LanternLayer";
import { createLeafLayer } from "./layers/LeafLayer";
import { createLogLayer } from "./layers/LogLayer";
import { createBambooLayer } from "./layers/BambooLayer";
import { createFlowerLayer } from "./layers/FlowerLayer";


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
  rect(room, 0, 0, WORLD_WIDTH, WORLD_HEIGHT, 0xA8B5A0);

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


// Membuat seluruh scene terrarium.


function createScene(config, props = {}, ticker) {
  const {
    plants = [],
    foundationStep = 0,
    grassStep = 0,
    fireflyStep = 0,
    treeStep = 0,
    bambooStep = 0,
    lanternStep = 0,
    logStep = 0,
    houseStep = 0,
    leafStep = 0,
    flowerStep = 0,
    glassStep = 0,
    onGlassCleared = null,
  } = props;
  const scene = new Container();

  scene.addChild(createRoomLayer());

  const { left, right, top, bottom } = config.interior;

  const surfaceY = bottom - 80;
  const areaWidth = right - left;
  const areaHeight = surfaceY - top;

  const glassFog = createGlassFogLayer(config, {
    onCleared: onGlassCleared,
  });

  // Foundation
  const foundation = createFoundationLayer(
    foundationStep,
    config
  );
  const log = createLogLayer(config, {
    offsetX: 400,
    offsetY: -5,
    tilt: -15,
  });
  log.setPhase(logStep, ticker);
  const bamboo = createBambooLayer(config, [
    // Rumpun kiri
    { offsetX: -345, offsetY: -20, scale: 0.90 },

    // Rumpun kanan
    { offsetX: -200, offsetY: -20, scale: 0.75 },

    // Rumpun tengah belakang
    { offsetX: 0, offsetY: -35, scale: 0.65 },
    { offsetX: 125, offsetY: -35, scale: 0.75 },
  ]);
  bamboo.setPhase(bambooStep);

  // House
  const house = createHouseLayer(config);
  house.setPhase(houseStep, ticker);
  const trees = createTreeLayer(config, [
    // Forest belakang
    {
      offsetX: -350,
      offsetY: 5,
      scale: 0.85,
      // tint: 0xb3c18b,
      alpha: 0.9,
    },

    // Forest tengah
    // {
    //   offsetX: -150,
    //   offsetY: 0,
    //   scale: 1,
    // },

    // Forest depan
    {
      offsetX: 80,
      offsetY: 5,
      scale: 1,
    },
  ]);
  trees.setPhase(treeStep);
  const lantern = createLanternLayer(config, {
    offsetX: -450,
    offsetY: -25,
    tilt: -7,
  });
  lantern.setPhase(lanternStep, ticker);
  // Foliage
  const foliage = createFoliageLayer(plants, config);
  const leaf = createLeafLayer(config, {
    offsetX: 1700,
    offsetY: -10,
  });
  leaf.setPhase(leafStep, ticker);
  // Mask foliage
  const foliageMask = new Graphics();

  foliageMask
    .rect(
      left + 4,
      top + 4,
      areaWidth - 8,
      bottom - top - 8
    )
    .fill(0xffffff);

  scene.addChild(foliageMask);
  foliage.mask = foliageMask;

  // Grass
  const grass = createGrassLayer({
    width: areaWidth,
    height: areaHeight,
    groundY: areaHeight,
    seed: config.seed + 10,
    grassFrontOffsetY: 100,
  });

  // Particles
  const particles = createParticlesLayer({
    width: areaWidth,
    height: areaHeight,
    seed: config.seed + 20,
  });

  // Fireflies
  const fireflies = createFirefliesLayer({
    width: areaWidth,
    height: areaHeight,
    seed: config.seed + 30,
  });
  const flowers = createFlowerLayer({
    width: 960,
    height: 540,
    groundY: 540,
    seed: config.seed + 40,
    offsetX: 400,
    offsetY: 250,
    autoBloom: false,
  });
  flowers.setPhase(flowerStep);
  glassFog.setPhase(glassStep, ticker);

  // Posisi kedua layer rumput harus sama.
  grass.grassBack.position.set(left, top + 15);
  grass.grassFront.position.set(left, top + 15);

  particles.container.position.set(left, top);
  fireflies.container.position.set(left, top);

  // Foundation harus selesai 4/4 sebelum grass muncul.
  const foundationComplete = foundationStep >= 4;

  const effectiveGrassStep = foundationComplete
    ? grassStep
    : 0;

  grass.setPhase(effectiveGrassStep);

  // Particles mengikuti grass tahap 2.
  particles.container.visible = effectiveGrassStep >= 2;

  // Fireflies tetap independen.
  fireflies.container.visible = fireflyStep > 0;

  // Jar
  const jar = createJarLayer(config);

  // Urutan render:
  // 1. Foundation
  // 2. Semak fase 2
  // 3. Rumah
  // 4. Rumput fase 1
  // 5. Foliage dan efek
  // 6. Jar
  scene.addChild(foundation);
  scene.addChild(bamboo);
  scene.addChild(log);
  scene.addChild(grass.grassBack);
  scene.addChild(trees);
  scene.addChild(house);
  scene.addChild(lantern);
  scene.addChild(grass.grassFront);
  scene.addChild(flowers.container);
  scene.addChild(leaf);
  scene.addChild(particles.container);
  scene.addChild(fireflies.container);
  scene.addChild(glassFog);
  scene.addChild(jar);

  return {
    scene,
    foundation,
    foliage,

    animatedLayers: {
      grass,
      particles,
      fireflies,
      flowers,
      trees,
      bamboo,
      lantern,
      log,
      house,
      leaf,
      glassFog
    },
  };
}


export function TerrariumScene({
  plants = [],
  foundationStep = 0,
  foliageStep = 0,
  grassStep = 0,
  fireflyStep = 0,
  treeStep = 0,
  bambooStep= 0,
  lanternStep= 0,
  jarShape = "wide",
  logStep=0,
  houseStep=0,
  leafStep=0,
  flowerStep=0,
  glassStep=0,
  onGlassCleared,
  jarSeed = 20261208,
}) {
  const hostRef = useRef(null);
  const animationRef = useRef(null);
  const appRef = useRef(null);

  const sceneRef = useRef(null);
  const foundationRef = useRef(null);
  const foliageRef = useRef(null);
  const resizeRef = useRef(null);

  // Simpan props terbaru agar proses rebuild selalu memakai nilai terbaru
  const propsRef = useRef({});
  const glassCallbackRef = useRef(onGlassCleared);

  glassCallbackRef.current = onGlassCleared;

  const handleGlassCleared = useCallback(() => {
    glassCallbackRef.current?.();
  }, []);

  propsRef.current = {
    plants,
    foundationStep,
    grassStep,
    fireflyStep,
    treeStep,
    bambooStep,
    lanternStep,
    logStep,
    houseStep,
    leafStep,
    flowerStep,
    glassStep,
    onGlassCleared: handleGlassCleared,
    jarShape,
    jarSeed,
  };

  // Initialize PixiJS satu kali
  useEffect(() => {
    const host = hostRef.current;

    if (!host) return;

    let disposed = false;
    let observer = null;

    const pixiApp = new Application();

    function rebuildScene() {
      if (disposed || !appRef.current) return;

      try {
        const config = createJarConfig({
          shapeId: propsRef.current.jarShape,
          seed: propsRef.current.jarSeed,
        });

        const built = createScene(config, propsRef.current, pixiApp.ticker);

        animationRef.current = built.animatedLayers;

        // Hapus scene sebelumnya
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

    function updateAnimations() {
      const layers = animationRef.current;

      if (!layers) return;

      const time = pixiApp.ticker.lastTime / 1000;

      layers.grass.update(time);
      layers.particles.update(time);
      layers.fireflies.update(time);
      layers.flowers.update(time); 
    }

    async function initialize() {
      try {
        await pixiApp.init({
          backgroundColor: 0xA8B5A0,
          antialias: false,
          autoDensity: true,
          resolution: Math.min(window.devicePixelRatio || 1, 2),
          roundPixels: true,
        });

        if (disposed) {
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

          const zoom = 1.65;

          const scale =
            Math.max(
              width / WORLD_WIDTH,
              height / WORLD_HEIGHT
            ) * zoom;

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

        pixiApp.ticker.add(updateAnimations);

        resizeRef.current = resizeScene;

        observer = new ResizeObserver(resizeScene);
        observer.observe(host);

        // Buat scene menggunakan props terbaru
        rebuildScene();
      } catch (error) {
        console.error(
          "Terrarium initialization failed:",
          error
        );
      }
    }

    initialize();

    return () => {
      disposed = true;

      observer?.disconnect();

      resizeRef.current = null;
      animationRef.current = null;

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

  // Rebuild scene ketika bentuk atau seed jar berubah
  useEffect(() => {
    if (!appRef.current) return;

    const current = propsRef.current;

    const config = createJarConfig({
      shapeId: current.jarShape,
      seed: current.jarSeed,
    });

    try {
      const built = createScene(config, current, appRef.current.ticker);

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

  // Update foundation secara independen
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

  // Update Grass, Particles, dan Fireflies secara independen
  useEffect(() => {
    const layers = animationRef.current;

    if (!layers) return;

    const foundationComplete = foundationStep >= 4;
    const effectiveGrassStep = foundationComplete
      ? grassStep
      : 0;

    layers.grass.setPhase(effectiveGrassStep);

    layers.particles.container.visible =
      effectiveGrassStep >= 2;

    layers.fireflies.container.visible =
      fireflyStep > 0;
  }, [foundationStep, grassStep, fireflyStep]);


  // Update foliage
  useEffect(() => {
    if (!foliageRef.current) return;

    const config = createJarConfig({
      shapeId: jarShape,
      seed: jarSeed,
    });

    updateFoliageLayer(
      foliageRef.current,
      plants,
      config
    );
  }, [plants, jarShape, jarSeed]);

  // Update tree secara independen
  useEffect(() => {
    const layers = animationRef.current;
    if (!layers?.trees) return;
    layers.trees.setPhase(treeStep);
  }, [treeStep]);

  useEffect(() => {
    const layers = animationRef.current;
    if (!layers?.bamboo) return;
    layers.bamboo.setPhase(bambooStep);
  }, [bambooStep]);

  useEffect(() => {
    const lantern = animationRef.current?.lantern;
    const ticker = appRef.current?.ticker;

    if (!lantern) return;

    lantern.setPhase(lanternStep, ticker);
  }, [lanternStep]);

  useEffect(() => {
    const log = animationRef.current?.log;
    const ticker = appRef.current?.ticker;

    if (!log) return;

    log.setPhase(logStep, ticker);
  }, [logStep]);

  useEffect(() => {
    const house = animationRef.current?.house;
    const ticker = appRef.current?.ticker;

    if (!house) return;

    house.setPhase(houseStep, ticker);
  }, [houseStep]);

  useEffect(() => {
    const layers = animationRef.current;

    if (!layers?.leaf) return;

    layers.leaf.setPhase(
      leafStep,
      appRef.current?.ticker
    );
  }, [leafStep]);

  useEffect(() => {
    const layers = animationRef.current;

    if (!layers?.flowers) return;

    layers.flowers.setPhase(flowerStep);
  }, [flowerStep]);

  useEffect(() => {
    const layers = animationRef.current;

    if (!layers?.glassFog) return;

    layers.glassFog.setPhase(
      glassStep,
      appRef.current?.ticker
    );
  }, [glassStep]);

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 h-full w-full overflow-hidden"
    />
  );
}
