import { useEffect, useRef } from "react";
// Pixi's default shader/uniform sync uses eval, which page CSP can block.
// This entry installs the eval-free polyfills instead.
import "pixi.js/unsafe-eval";
import { Application, Container, Graphics } from "pixi.js";
import {
  ACCENT_PALETTES,
  CAT_PALETTE,
  FLOWER_CENTER,
  FLOWER_COLORS,
  LEAF_COLORS,
  LEAF_HIGHLIGHTS,
  VINE_PALETTE,
  ringLayout,
  silhouetteCells
} from "./decoration-pixels.js";

const DESIGN_SIZE = 100;
const SILHOUETTE_FILL = 0xf5f5ed;
const SILHOUETTE_OUTLINE = 0x2f3b2c;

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

function createSilhouette() {
  const { fill, outline, step } = silhouetteCells();
  const graphic = new Graphics();

  for (const cell of fill) graphic.rect(cell.x, cell.y, step, step);
  graphic.fill(SILHOUETTE_FILL);

  for (const cell of outline) graphic.rect(cell.x, cell.y, step, step);
  graphic.fill(SILHOUETTE_OUTLINE);

  return graphic;
}

function createRing() {
  const ring = new Container();
  const layout = ringLayout();
  const leaves = [];
  const vineGroup = createPattern(layout.vine.cells, VINE_PALETTE);

  vineGroup.alpha = 0.75;
  ring.addChild(vineGroup);

  for (const leaf of layout.leaves) {
    const graphic = createPattern(leaf.cells, {
      1: LEAF_COLORS[leaf.colorIndex],
      2: LEAF_HIGHLIGHTS[leaf.colorIndex]
    });

    graphic.rotation = leaf.angle;
    graphic.alpha = leaf.alpha;
    leaves.push({ graphic, baseAngle: leaf.angle });
    ring.addChild(graphic);
  }

  const accents = [];
  const accentGroup = new Container();

  for (const accent of layout.accents) {
    const graphic = createPattern(accent.cells, ACCENT_PALETTES[accent.type]);

    graphic.rotation = accent.angle;
    graphic.alpha = accent.alpha;
    accents.push({ graphic, ...accent });
    accentGroup.addChild(graphic);
  }

  ring.addChild(accentGroup);

  const flowerGroup = new Container();

  for (const flower of layout.flowers) {
    const graphic = createPattern(flower.cells, {
      1: FLOWER_COLORS[flower.colorIndex],
      2: FLOWER_CENTER
    });

    graphic.rotation = flower.angle;
    flowerGroup.addChild(graphic);
  }

  ring.addChild(flowerGroup);

  const catLayout = layout.cat;
  const catContainer = new Container();

  catContainer.position.set(catLayout.x, catLayout.y);

  const catGraphic = createPattern(catLayout.cells, CAT_PALETTE);

  catContainer.addChild(catGraphic);
  ring.addChild(catContainer);

  return {
    ring,
    leaves,
    accents,
    vineGroup,
    flowerGroup,
    cat: {
      container: catContainer,
      baseY: catLayout.y
    }
  };
}

export default function PomodoroDecoration({ active = true, onReady }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;

    if (!host || !active) return undefined;

    const scene = new Container();
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let app;
    let ring;
    let cat;
    let leaves = [];
    let accents = [];
    let vineGroup;
    let flowerGroup;
    let observer;
    let ready = false;
    let destroyed = false;
    let reduceMotion = motionQuery.matches;

    onReady?.(false);

    function renderOnce() {
      if (app && ring && !destroyed) app.renderer.render(app.stage);
    }

    function handleMotion(event) {
      reduceMotion = event.matches;

      if (reduceMotion && ring) {
        ring.rotation = 0;

        for (const leaf of leaves) leaf.graphic.rotation = leaf.baseAngle;
        for (const accent of accents) accent.graphic.alpha = accent.alpha;

        if (cat?.container) cat.container.y = cat.baseY;
      }

      // Reduced motion shows the static decoration; no need to keep ticking.
      if (app?.ticker) {
        if (reduceMotion || document.visibilityState === "hidden") {
          app.ticker.stop();
          renderOnce();
        } else {
          app.ticker.start();
        }
      }
    }

    function layout() {
      if (!app || destroyed) return;

      const targetWidth = host.clientWidth;
      const targetHeight = host.clientHeight;

      // Pixi only tracks window resizes, so follow the host box ourselves.
      if (
        targetWidth > 0 &&
        targetHeight > 0 &&
        (app.screen.width !== targetWidth ||
          app.screen.height !== targetHeight)
      ) {
        app.renderer.resize(targetWidth, targetHeight);
      }

      const width = app.screen.width;
      const height = app.screen.height;
      const scale = Math.min(width, height) / DESIGN_SIZE;

      scene.scale.set(scale);
      scene.position.set(
        (width - DESIGN_SIZE * scale) / 2,
        (height - DESIGN_SIZE * scale) / 2
      );

      // LOD: small circles drop flowers, then thin the foliage.
      const diameter = Math.min(width, height);
      const compact = diameter < 200;

      if (vineGroup) vineGroup.visible = diameter >= 200;
      if (flowerGroup) flowerGroup.visible = diameter >= 260;

      leaves.forEach((leaf, index) => {
        leaf.graphic.visible = !compact || index % 3 === 0;

        if (reduceMotion) leaf.graphic.rotation = leaf.baseAngle;
      });

      accents.forEach((accent) => {
        accent.graphic.visible = diameter >= accent.minDiameter;

        if (reduceMotion) accent.graphic.alpha = accent.alpha;
      });

      // The ticker may be stopped (reduced motion), so paint the new layout.
      renderOnce();
    }

    function tick(ticker) {
      if (!ring || reduceMotion) return;

      const time = ticker.lastTime / 1000;

      ring.rotation = Math.sin(time * 0.35) * 0.02;

      // Phase offset keeps the leaves from swaying in unison.
      leaves.forEach((leaf, index) => {
        leaf.graphic.rotation =
          leaf.baseAngle + Math.sin(time * 0.55 + index * 0.7) * 0.02;
      });

      accents.forEach((accent) => {
        if (accent.twinkle && accent.graphic.visible) {
          accent.graphic.alpha =
            accent.alpha * (0.75 + Math.sin(time * 1.8 + accent.phase) * 0.25);
        }
      });

      if (cat?.container) {
        cat.container.y = cat.baseY + Math.sin(time * 1.1) * 0.2;
      }
    }

    function handleVisibility() {
      if (!app?.ticker) return;

      if (document.visibilityState === "hidden" || reduceMotion) {
        app.ticker.stop();
      } else {
        app.ticker.start();
      }
    }

    function handleContextLost(event) {
      // Keep the page stable; Pixi restores the context or the canvas stays blank.
      event.preventDefault();
      app?.ticker?.stop();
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
      app.canvas.addEventListener("webglcontextlost", handleContextLost);
      app.ticker.maxFPS = 30;
      host.appendChild(app.canvas);

      const decoration = createRing();
      ring = decoration.ring;
      leaves = decoration.leaves;
      accents = decoration.accents;
      vineGroup = decoration.vineGroup;
      flowerGroup = decoration.flowerGroup;
      ring.position.set(50, 50);
      cat = decoration.cat;

      scene.addChild(createSilhouette(), ring);
      app.stage.addChild(scene);

      layout();
      observer = new ResizeObserver(layout);
      observer.observe(host);
      app.ticker.add(tick);
      ready = true;

      if (document.visibilityState === "hidden" || reduceMotion) {
        app.ticker.stop();
        renderOnce();
      }

      onReady?.(true);
    }

    setup().catch((error) => {
      // Keep the CSS fallback visible when WebGL is unavailable.
      console.warn("Terrarium: decoration unavailable", error);
      onReady?.(false);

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
      onReady?.(false);

      if (app && ready) {
        app.canvas.removeEventListener("webglcontextlost", handleContextLost);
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
