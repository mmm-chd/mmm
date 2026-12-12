import { useEffect, useRef } from "react";
import { Application, Container, Graphics } from "pixi.js";

const DESIGN_SIZE = 100;
const LEAF_COLORS = [0x6e956b, 0x9db094, 0x607c5a];
const FLOWER_COLORS = [0xd8c9a8, 0xc9a7a0];
const LEAF = [
  ".111.",
  "11111",
  "11111",
  ".111.",
  "..1.."
];
const FLOWER = [
  ".1.1.",
  "11111",
  ".121.",
  "11111",
  ".1.1."
];
const BUTTERFLY = [
  "1...1",
  ".1.1.",
  "..2..",
  ".1.1.",
  "1...1"
];

function drawPattern(rows, palette, offsetY) {
  const graphic = new Graphics();
  const width = rows[0].length;
  const left = -Math.floor(width / 2);
  const cells = new Map();

  rows.forEach((row, y) => {
    [...row].forEach((cell, x) => {
      const color = palette[cell];

      if (color === undefined) return;
      if (!cells.has(color)) cells.set(color, []);
      cells.get(color).push([left + x, offsetY + y]);
    });
  });

  for (const [color, points] of cells) {
    for (const [x, y] of points) graphic.rect(x, y, 1, 1);
    graphic.fill(color);
  }

  return graphic;
}

function createRing() {
  const ring = new Container();

  for (let index = 0; index < 20; index += 1) {
    const leaf = drawPattern(
      LEAF,
      { 1: LEAF_COLORS[index % LEAF_COLORS.length] },
      -49
    );

    leaf.rotation = (index * Math.PI * 2) / 20;
    leaf.alpha = index % 3 === 0 ? 0.85 : 0.55;
    ring.addChild(leaf);
  }

  [45, 135, 225, 315].forEach((angle, index) => {
    const flower = drawPattern(
      FLOWER,
      { 1: FLOWER_COLORS[index % FLOWER_COLORS.length], 2: 0xf5f5ed },
      -48
    );

    flower.rotation = (angle * Math.PI) / 180;
    ring.addChild(flower);
  });

  return ring;
}

export default function PomodoroDecoration({ active = true }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;

    if (!host || !active) return undefined;

    const scene = new Container();
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let app;
    let ring;
    let butterfly;
    let observer;
    let ready = false;
    let destroyed = false;
    let reduceMotion = motionQuery.matches;
    const butterflyBaseRotation = (300 * Math.PI) / 180;

    function handleMotion(event) {
      reduceMotion = event.matches;

      if (reduceMotion && ring) {
        ring.rotation = 0;

        if (butterfly) {
          butterfly.rotation = butterflyBaseRotation;
          butterfly.position.y = 0;
        }
      }
    }

    function layout() {
      if (!app || destroyed) return;

      const width = app.screen.width;
      const height = app.screen.height;
      const scale = Math.min(width, height) / DESIGN_SIZE;

      scene.scale.set(scale);
      scene.position.set(
        (width - DESIGN_SIZE * scale) / 2,
        (height - DESIGN_SIZE * scale) / 2
      );
    }

    function tick(ticker) {
      if (!ring || reduceMotion) return;

      const time = ticker.lastTime / 1000;

      ring.rotation = Math.sin(time * 0.35) * 0.02;

      if (butterfly) {
        butterfly.rotation =
          butterflyBaseRotation + Math.sin(time * 2.1) * 0.08;
        butterfly.position.y = Math.sin(time * 1.7) * 1.2;
      }
    }

    function handleVisibility() {
      if (!app) return;

      if (document.visibilityState === "hidden") {
        app.ticker.stop();
      } else {
        app.ticker.start();
      }
    }

    motionQuery.addEventListener("change", handleMotion);
    document.addEventListener("visibilitychange", handleVisibility);

    async function setup() {
      app = new Application();

      await app.init({
        backgroundAlpha: 0,
        antialias: false,
        autoDensity: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        roundPixels: true,
        resizeTo: host,
        preference: "webgl"
      });

      if (destroyed) {
        app.destroy({ removeView: true }, { children: true, context: true });
        app = null;
        return;
      }

      app.canvas.style.pointerEvents = "none";
      app.ticker.maxFPS = 30;
      host.appendChild(app.canvas);

      ring = createRing();
      ring.position.set(50, 50);

      butterfly = drawPattern(
        BUTTERFLY,
        { 1: 0x6e956b, 2: 0xd8c9a8 },
        -48
      );
      butterfly.rotation = butterflyBaseRotation;
      ring.addChild(butterfly);

      scene.addChild(ring);
      app.stage.addChild(scene);

      layout();
      observer = new ResizeObserver(layout);
      observer.observe(host);
      app.ticker.add(tick);
      ready = true;

      if (document.visibilityState === "hidden") app.ticker.stop();
    }

    setup().catch((error) => {
      console.debug("Terrarium: decoration unavailable", error);
    });

    return () => {
      destroyed = true;
      observer?.disconnect();
      motionQuery.removeEventListener("change", handleMotion);
      document.removeEventListener("visibilitychange", handleVisibility);

      if (app && ready) {
        app.ticker.remove(tick);
        app.destroy(
          { removeView: true },
          {
            children: true,
            texture: true,
            textureSource: true,
            context: true
          }
        );
        app = null;
      }
    };
  }, [active]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    />
  );
}
