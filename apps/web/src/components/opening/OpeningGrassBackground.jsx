
"use client";

import { useEffect, useRef } from "react";
import { Application, Container } from "pixi.js";
import { createGrassLayer } from "./OpeningGrassLayer";

const WORLD_WIDTH = 960;
const WORLD_HEIGHT = 540;

export default function OpeningGrassBackground() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let app = null;
    let resizeObserver = null;
    let grass = null;
    let world = null;
    let scale = 1;
    let offsetX = 0;
    let offsetY = 0;
    let disposed = false;

    async function initialize() {
      const pixi = new Application();

      await pixi.init({
        backgroundAlpha: 0,
        antialias: false,
        autoDensity: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        resizeTo: host,
      });

      if (disposed) {
        pixi.destroy(true);
        return;
      }

      app = pixi;

      app.canvas.style.width = "100%";
      app.canvas.style.height = "100%";
      app.canvas.style.display = "block";
      app.canvas.style.imageRendering = "pixelated";

      host.appendChild(app.canvas);

      world = new Container();
      app.stage.addChild(world);

      grass = createGrassLayer();

      world.addChild(grass.container);

      function resizeWorld() {
        if (!app || !world) return;

        const width = host.clientWidth;
        const height = host.clientHeight;

        // Memenuhi layar tanpa mengubah rasio sprite.
        scale = Math.max(
          width / WORLD_WIDTH,
          height / WORLD_HEIGHT
        );

        offsetX = (width - WORLD_WIDTH * scale) / 2;
        offsetY = (height - WORLD_HEIGHT * scale) / 2;

        world.scale.set(scale);
        world.position.set(offsetX, offsetY);
      }

      resizeWorld();

      resizeObserver = new ResizeObserver(resizeWorld);
      resizeObserver.observe(host);

      function handlePointerMove(event) {
        if (!grass) return;

        const rect = host.getBoundingClientRect();

        const screenX = event.clientX - rect.left;
        const screenY = event.clientY - rect.top;

        const x = (screenX - offsetX) / scale;
        const y = (screenY - offsetY) / scale;

        if (
          x < 0 ||
          x > WORLD_WIDTH ||
          y < 0 ||
          y > WORLD_HEIGHT
        ) {
          grass.setPointer(null);
          return;
        }

        grass.setPointer({ x, y });
      }

      function handlePointerLeave() {
        grass?.setPointer(null);
      }

      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("blur", handlePointerLeave);

      app.ticker.add((ticker) => {
        grass?.update(ticker.lastTime / 1000);
      });

      // Simpan cleanup listener untuk saat komponen dilepas.
      app.__openingCleanup = () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("blur", handlePointerLeave);
      };
    }

    initialize();

    return () => {
      disposed = true;

      resizeObserver?.disconnect();
      app?.__openingCleanup?.();
      app?.destroy(true);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="opening-grass-background"
    />
  );
}
