import { useEffect, useRef } from "react";
import { Application, Container, Graphics } from "pixi.js";
import { ringLayout } from "./decoration-pixels.js";

const DESIGN_SIZE = 100;
const LEAF_COLORS = [0x6e956b, 0x9db094, 0x607c5a];
const FLOWER_COLORS = [0xd8c9a8, 0xc9a7a0];

function drawCells(graphic, cells, palette) {
  const groups = new Map();

  for (const cell of cells) {
    const color = palette[cell.tone];

    if (color === undefined) continue;
    if (!groups.has(color)) groups.set(color, []);
    groups.get(color).push(cell);
  }

  for (const [color, points] of groups) {
    for (const { x, y } of points) graphic.rect(x, y, 1, 1);
    graphic.fill(color);
  }
}

function createPattern(cells, palette) {
  const graphic = new Graphics();

  drawCells(graphic, cells, palette);

  return graphic;
}

function createRing() {
  const ring = new Container();
  const layout = ringLayout();

  for (const leaf of layout.leaves) {
    const graphic = createPattern(leaf.cells, {
      1: LEAF_COLORS[leaf.colorIndex]
    });

    graphic.rotation = leaf.angle;
    graphic.alpha = leaf.alpha;
    ring.addChild(graphic);
  }

  for (const flower of layout.flowers) {
    const graphic = createPattern(flower.cells, {
      1: FLOWER_COLORS[flower.colorIndex],
      2: 0xf5f5ed
    });

    graphic.rotation = flower.angle;
    ring.addChild(graphic);
  }

  const catLayout = layout.cat;
  const catContainer = new Container();

  catContainer.position.set(
    Math.cos(catLayout.angle) * catLayout.radius,
    Math.sin(catLayout.angle) * catLayout.radius
  );
  catContainer.rotation = catLayout.rotation;

  const catBody = createPattern(catLayout.bodyCells, {
    1: 0x1f2420,
    h: 0x3a4238,
    e: 0x9cc44a,
    n: 0xd8a7a0
  });
  const catTail = createPattern(catLayout.tailCells, { 1: 0x1f2420 });

  catTail.pivot.set(-5, 0);
  catTail.position.set(-5, 0);
  catContainer.addChild(catTail, catBody);
  ring.addChild(catContainer);

  return {
    ring,
    cat: { container: catContainer, body: catBody, tail: catTail }
  };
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
    let cat;
    let observer;
    let ready = false;
    let destroyed = false;
    let reduceMotion = motionQuery.matches;

    function handleMotion(event) {
      reduceMotion = event.matches;

      if (reduceMotion && ring) {
        ring.rotation = 0;

        if (cat?.tail) cat.tail.rotation = 0;
        if (cat?.body) cat.body.y = 0;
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

      if (cat?.tail) cat.tail.rotation = Math.sin(time * 1.4) * 0.12;
      if (cat?.body) cat.body.y = Math.sin(time * 1.1) * 0.15;
    }

    function handleVisibility() {
      if (!app?.ticker) return;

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
        preference: ["webgl"]
      });

      if (destroyed) {
        app.destroy({ removeView: true }, { children: true, context: true });
        app = null;
        return;
      }

      app.canvas.style.pointerEvents = "none";
      app.ticker.maxFPS = 30;
      host.appendChild(app.canvas);

      const decoration = createRing();
      ring = decoration.ring;
      ring.position.set(50, 50);
      cat = decoration.cat;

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

      if (app && !ready) {
        try {
          app.destroy({ removeView: true }, { children: true, context: true });
        } catch {
          // initialization may have failed before the renderer was ready
        }

        app = null;
      }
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
