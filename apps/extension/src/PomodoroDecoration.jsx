import { useEffect, useRef } from "react";
import "pixi.js/unsafe-eval";
import { Application, Container, Graphics } from "pixi.js";

import {
  LEAF_COLORS,
  LEAF_HIGHLIGHTS,
  FLOWER_COLORS,
  FLOWER_CENTER,
  CAT_PALETTE,
  PIXEL,
  snap,
  foliageLayout,
  silhouetteCells,
  WIDE_LEAF_CELLS,
  BLOSSOM_CELLS,
  WIDE_LEAF_PALETTES,
  BLOSSOM_PALETTE,
  VINE_COLORS,
  vineLayout,
} from "./decoration-pixels.js";

const DESIGN_SIZE = 100;
const BLOOM_SIZE = 0.7;
const SILHOUETTE_FILL = 0xf5f5ed;
const SILHOUETTE_OUTLINE = 0x2f3b2c;

const PILE_COLORS = {
  1: 0x4f6b4a,
  2: 0x607c5a,
  3: 0x6e956b,
  4: 0x9db094,
  5: 0xb3c9a8,
};

function drawCells(graphic, cells, palette) {
  const groups = new Map();

  for (const cell of cells) {
    const color = palette[cell.tone];

    if (color === undefined) continue;
    if (!groups.has(color)) groups.set(color, []);
    groups.get(color).push(cell);
  }

  for (const [color, points] of groups) {
    for (const { x, y } of points) {
      graphic.rect(x, y, 1, 1);
    }

    graphic.fill(color);
  }
}

function createPattern(cells, palette) {
  const graphic = new Graphics();
  drawCells(graphic, cells, palette);
  return graphic;
}

function createPile(cells) {
  const graphic = new Graphics();
  const groups = new Map();

  for (const cell of cells) {
    const color = PILE_COLORS[cell.tone];
    if (!groups.has(color)) groups.set(color, []);
    groups.get(color).push(cell);
  }

  for (const [color, points] of groups) {
    for (const { x, y } of points) {
      // +0.02 supaya tidak ada celah tipis antar piksel.
      graphic.rect(x, y, PIXEL + 0.02, PIXEL + 0.02);
    }
    graphic.fill(color);
  }

  return graphic;
}

function createSilhouette() {
  const { fill, outline, step } = silhouetteCells();
  const graphic = new Graphics();

  for (const cell of fill) {
    graphic.rect(cell.x, cell.y, step, step);
  }
  graphic.fill(SILHOUETTE_FILL);

  for (const cell of outline) {
    graphic.rect(cell.x, cell.y, step, step);
  }
  graphic.fill(SILHOUETTE_OUTLINE);

  return graphic;
}

function createFoliage() {
  const layout = foliageLayout();

  const pile = createPile(layout.pile);
  const backLeaves = new Container();
  const middleLeaves = new Container();
  const frontLeaves = new Container();
  const flowerGroup = new Container();

  pile.position.set(50, 50);
  backLeaves.position.set(50, 50);
  middleLeaves.position.set(50, 50);
  frontLeaves.position.set(50, 50);
  flowerGroup.position.set(50, 50);

  function addLeaves(container, leaves) {
    for (const leaf of leaves) {
      const graphic = createPattern(leaf.cells, {
        1: LEAF_COLORS[leaf.colorIndex],
        2: LEAF_HIGHLIGHTS[leaf.colorIndex],
      });

      graphic.scale.set(PIXEL);
      graphic.position.set(snap(leaf.x), snap(leaf.y));
      graphic.alpha = leaf.alpha ?? 1;

      container.addChild(graphic);
    }
  }

  addLeaves(backLeaves, layout.backLeaves);
  addLeaves(middleLeaves, layout.middleLeaves);
  addLeaves(frontLeaves, layout.frontLeaves);

  for (const flower of layout.flowers) {
    const graphic = createPattern(flower.cells, {
      1: FLOWER_COLORS[flower.colorIndex],
      2: FLOWER_CENTER,
    });

    graphic.scale.set(PIXEL);
    graphic.position.set(snap(flower.x), snap(flower.y));

    flowerGroup.addChild(graphic);
  }

  // Maskot: kucing tidur melingkar (1 sprite, satuan = 1 piksel).
  const catContainer = new Container();

  catContainer.position.set(50 + layout.cat.x, 50 + layout.cat.y);
  catContainer.scale.set(PIXEL);

  const catTail = createPattern(layout.cat.tail, CAT_PALETTE);
  catTail.pivot.set(2, 1);       // titik putar di pangkal ekor
  catTail.position.set(3, 11);   // menempel di belakang badan

  const catBody = createPattern(layout.cat.body, CAT_PALETTE);

  // Ekor digambar dulu supaya pangkalnya tertutup badan.
  catContainer.addChild(catTail, catBody);

  return {
    pile,
    backLeaves,
    middleLeaves,
    frontLeaves,
    flowerGroup,
    cat: {
      container: catContainer,
      tail: catTail,
      baseY: catContainer.y,
    },
  };
}

function createVines() {
  const root = new Container();
  const swayers = [];
  const blooms = [];

  for (const vine of vineLayout()) {
    const group = new Container();
    group.position.set(50 + vine.x, 50 + vine.y);
    group.scale.set(PIXEL);

    group.addChild(createPattern(vine.stalk, VINE_COLORS));
    
    for (const leaf of vine.leaves) {
      
      const g = createPattern(WIDE_LEAF_CELLS, WIDE_LEAF_PALETTES[leaf.colorIndex]);

      g.pivot.set(0.5, 11); // pangkal tangkai daun
      g.position.set(leaf.x, leaf.y);
      g.scale.set(leaf.scale);
      g.rotation = leaf.rotation;

      group.addChild(g);
      swayers.push({
        g,
        base: leaf.rotation,
        phase: leaf.phase,
        speed: leaf.speed,
        amp: 0.14,
      });
    }

    // Bunga digambar terakhir supaya ada di atas daun.
    for (const flower of vine.flowers) {
      const g = createPattern(BLOSSOM_CELLS, BLOSSOM_PALETTE);

      g.pivot.set(0.5, 3.5); // mekar dari tengah
      g.position.set(flower.x, flower.y);
      g.scale.set(BLOOM_SIZE);

      group.addChild(g);
      blooms.push({ g, phase: flower.phase });
    }

    root.addChild(group);
  }

  root.label = "vines";

  return { root, swayers, blooms };
}

export default function PomodoroDecoration({ active = true, onReady }) {
  const hostRef = useRef(null);
  useEffect(() => {
    const host = hostRef.current;

    if (!host || !active) return undefined;

    const scene = new Container();
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let app;
    let cat;
    let vines;
    let observer;
    let ready = false;
    let destroyed = false;
    let reduceMotion = motionQuery.matches;

    onReady?.(false);

    function renderOnce() {
      if (app && !destroyed) {
        app.renderer.render(app.stage);
      }
    }

    function layout() {
      if (!app || destroyed) return;

      const targetWidth = host.clientWidth;
      const targetHeight = host.clientHeight;

      if (
        targetWidth > 0 &&
        targetHeight > 0 &&
        (app.screen.width !== targetWidth || app.screen.height !== targetHeight)
      ) {
        app.renderer.resize(targetWidth, targetHeight);
      }

      const width = app.screen.width;
      const height = app.screen.height;

      // Ukuran lingkaran asli, bukan ukuran canvas dekorasi.
      const circle = host.parentElement;
      const diameter = Math.min(
        circle?.clientWidth || width,
        circle?.clientHeight || height,
      );

      const scale = diameter / DESIGN_SIZE;

      scene.scale.set(scale);

      scene.position.set(
        (width - DESIGN_SIZE * scale) / 2,
        (height - DESIGN_SIZE * scale) / 2,
      );

      // Bunga disembunyikan pada popup kecil.
      if (scene.getChildByLabel("flowers")) {
        scene.getChildByLabel("flowers").visible = diameter >= 260;
      }

      renderOnce();
    }
    function restVines() {
      if (!vines) return;
      for (const s of vines.swayers) s.g.rotation = s.base;
      for (const b of vines.blooms) b.g.scale.set(BLOOM_SIZE);
    }

    function tick(ticker) {
      if (!cat || reduceMotion) return;

      const time = ticker.lastTime / 1000;
      cat.container.y = cat.baseY + (Math.sin(time * 1.1) > 0 ? 0 : PIXEL);

      if (vines) {
      for (const s of vines.swayers) {
        const step = Math.round(Math.sin(time * s.speed + s.phase) * 3) / 3;
        s.g.rotation = s.base + step * s.amp;
      }

      for (const b of vines.blooms) {
        const wave = (Math.sin(time * 0.35 + b.phase) + 1) / 2;
        const smooth = wave * wave * (3 - 2 * wave);
        b.g.scale.set((Math.round((0.2 + 0.8 * smooth) * 6) / 6) * BLOOM_SIZE);
      }
    }
      
      const tailStep = Math.round(Math.sin(time * 0.9) * 3) / 3;
      cat.tail.rotation = tailStep * 0.3;
    }

    function handleMotion(event) {
      reduceMotion = event.matches;

      if (reduceMotion && cat) {
        cat.container.y = cat.baseY;
        cat.tail.rotation = 0;
        restVines();
      }

      if (app?.ticker) {
        if (reduceMotion || document.visibilityState === "hidden") {
          app.ticker.stop();
          renderOnce();
        } else {
          app.ticker.start();
        }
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
        preference: ["webgl"],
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

      const decoration = createFoliage();

      cat = decoration.cat;
      const silhouette = createSilhouette();

      decoration.flowerGroup.label = "flowers";
      vines = createVines();

      scene.addChild(
        decoration.backLeaves,
        silhouette,
        vines.root,
        decoration.pile,
        decoration.middleLeaves,
        cat.container,
        decoration.frontLeaves,
        decoration.flowerGroup,
      );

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
      console.warn("Terrarium: decoration unavailable", error);

      onReady?.(false);

      if (app && !ready) {
        try {
          app.destroy({ removeView: true }, { children: true, context: true });
        } catch {
          // Renderer may not have initialized completely.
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
            context: true,
          },
        );

        app = null;
      }
    };
  }, [active]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-[25%] z-0"
    />
  );
}
