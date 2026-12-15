"use client";

import { useEffect, useRef } from "react";

const CELL = 4; // 1 pixel gambar = 4 px layar

const WATER = [0x14232c, 0x1b2e38, 0x24404b, 0x2f5260];
const SPARKLE = "#dff0ee";
const RING_COLORS = ["#a9cfcc", "#76a3a6", "#4f7f86"];

// Warna daun: [terang, dasar, gelap]
const LEAF_COLORS = [
  ["#f0a03a", "#e8742a", "#b8431f"],
  ["#e8742a", "#d9481f", "#a8321f"],
  ["#d9481f", "#b8321f", "#8a2419"],
  ["#f2b14a", "#f0a03a", "#d9792a"],
];

// Bentuk daun yang berganti-ganti saat jatuh, seolah berputar.
const SPRITES = [
  ["..X..", ".XXX.", "XXXXX", ".XXX.", "..X.."],
  ["X.X.X", ".XXX.", "XXXXX", ".XXX.", "X.X.X"],
  [".X.", "XXX", ".X."],
  ["XXX", ".X."],
];

function createRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function hash(x, y) {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function valueNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const top = hash(ix, iy) + (hash(ix + 1, iy) - hash(ix, iy)) * sx;
  const bottom =
    hash(ix, iy + 1) + (hash(ix + 1, iy + 1) - hash(ix, iy + 1)) * sx;
  return top + (bottom - top) * sy;
}

export function PondBackground({ leafCount = 16 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const random = createRandom(20260);

    let width = 0;
    let height = 0;
    let water = null;
    let leaves = [];
    let ripples = [];
    let sparkles = [];
    let frame = 0;
    let last = performance.now();
    let clock = 0;

    // ---------- Air ----------
    function buildWater() {
      water = document.createElement("canvas");
      water.width = width;
      water.height = height;

      const wctx = water.getContext("2d");
      const image = wctx.createImageData(width, height);

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          // Bercak memanjang ke samping, seperti permukaan air.
          const n =
            valueNoise(x * 0.07, y * 0.17) * 0.65 +
            valueNoise(x * 0.18 + 50, y * 0.32) * 0.35 +
            (hash(x, y) - 0.5) * 0.06;

          const tone = n < 0.36 ? 0 : n < 0.62 ? 1 : n < 0.82 ? 2 : 3;
          const color = WATER[tone];
          const i = (y * width + x) * 4;

          image.data[i] = (color >> 16) & 255;
          image.data[i + 1] = (color >> 8) & 255;
          image.data[i + 2] = color & 255;
          image.data[i + 3] = 255;
        }
      }

      wctx.putImageData(image, 0, 0);
    }

    // ---------- Daun ----------
    function spawnLeaf(initial) {
      const landY = height * (0.3 + random() * 0.65);
      const y = initial ? random() * height : -6 - random() * 24;

      return {
        x: random() * width,
        y,
        landY,
        state: y < landY ? "falling" : "floating",
        speed: 4 + random() * 4,
        phase: random() * Math.PI * 2,
        sway: 4 + random() * 5,
        colors: LEAF_COLORS[Math.floor(random() * LEAF_COLORS.length)],
        vx: (random() - 0.5) * 0.8,
        vy: (random() - 0.5) * 0.4,
        age: 0,
        life: 9 + random() * 9,
        alpha: 1,
      };
    }

    function addRipple(x, y, big) {
      ripples.push({
        x,
        y,
        age: 0,
        big,
        maxRadius: big ? 38 : 9,
        duration: big ? 2.8 : 1.6,
      });
      if (ripples.length > 10) ripples.shift();
    }

    // ---------- Ukuran ----------
    function resize() {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.ceil(rect.width / CELL));
      height = Math.max(1, Math.ceil(rect.height / CELL));
      canvas.width = width;
      canvas.height = height;

      buildWater();

      leaves = Array.from({ length: leafCount }, () => spawnLeaf(true));
      leaves.forEach((leaf) => {
        if (leaf.state === "falling" && random() > 0.5) {
          leaf.y = leaf.landY;
          leaf.state = "floating";
        }
      });

      sparkles = Array.from({ length: 36 }, () => ({
        x: Math.floor(random() * width),
        y: Math.floor(random() * height),
        phase: random() * Math.PI * 2,
        speed: 0.6 + random() * 1.2,
      }));

      ripples = [];
    }

    // ---------- Update ----------
    function update(dt) {
      clock += dt;

      for (const ripple of ripples) ripple.age += dt;
      ripples = ripples.filter((r) => r.age < r.duration);

      leaves = leaves.map((leaf) => {
        if (leaf.state === "falling") {
          leaf.y += leaf.speed * dt;
          leaf.x += Math.sin(clock * 1.1 + leaf.phase) * leaf.sway * dt + 1.2 * dt;

          if (leaf.y >= leaf.landY) {
            leaf.state = "floating";
            leaf.age = 0;
            addRipple(Math.round(leaf.x), Math.round(leaf.y), false);
          }
          return leaf;
        }

        leaf.age += dt;

        // Terdorong cincin riak yang lewat.
        for (const ripple of ripples) {
          if (!ripple.big) continue;

          const dx = leaf.x - ripple.x;
          const dy = (leaf.y - ripple.y) / 0.55;
          const distance = Math.hypot(dx, dy) || 1;
          const radius = (ripple.age / ripple.duration) * ripple.maxRadius;

          if (Math.abs(distance - radius) < 3.5) {
            const power = (1 - ripple.age / ripple.duration) * 14;
            leaf.vx += (dx / distance) * power * dt * 4;
            leaf.vy += (dy / distance) * power * dt * 2;
          }
        }

        leaf.vx *= Math.pow(0.5, dt);
        leaf.vy *= Math.pow(0.5, dt);
        leaf.x += (leaf.vx + 0.25) * dt * 6;
        leaf.y += leaf.vy * dt * 6 + Math.sin(clock * 0.8 + leaf.phase) * 0.15 * dt;

        // Memudar pelan, lalu jatuh lagi dari atas.
        if (leaf.age > leaf.life) {
          leaf.alpha = Math.max(0, 1 - (leaf.age - leaf.life) / 3);
          if (leaf.alpha === 0) return spawnLeaf(false);
        }

        return leaf;
      });
    }

    // ---------- Gambar ----------
    function drawSprite(sprite, x, y, colors, alpha) {
      const h = sprite.length;
      const w = sprite[0].length;
      const startX = Math.round(x) - Math.floor(w / 2);
      const startY = Math.round(y) - Math.floor(h / 2);

      ctx.globalAlpha = alpha;
      for (let row = 0; row < h; row++) {
        for (let col = 0; col < w; col++) {
          if (sprite[row][col] !== "X") continue;

          const shade = row + col;
          const mid = (h + w) / 2 - 1;
          ctx.fillStyle =
            shade < mid - 1 ? colors[0] : shade > mid + 1 ? colors[2] : colors[1];
          ctx.fillRect(startX + col, startY + row, 1, 1);
        }
      }
      ctx.globalAlpha = 1;
    }

    function drawRipple(ripple) {
      const progress = ripple.age / ripple.duration;
      const radius = progress * ripple.maxRadius;
      const ringCount = ripple.big ? 3 : 1;

      for (let ring = 0; ring < ringCount; ring++) {
        const r = radius - ring * 6;
        if (r < 1) continue;

        const strength = Math.max(0, 1 - progress) * (1 - ring * 0.2);
        const points = Math.max(10, Math.floor(r * 5));
        ctx.fillStyle = RING_COLORS[ring];

        for (let i = 0; i < points; i++) {
          // Pudar dengan titik-titik acak (dither), bukan transparan.
          if ((i * 7) % 10 >= strength * 10) continue;

          const angle = (i / points) * Math.PI * 2;
          ctx.fillRect(
            Math.round(ripple.x + Math.cos(angle) * r),
            Math.round(ripple.y + Math.sin(angle) * r * 0.55),
            1,
            1
          );
        }
      }

      // Percikan kecil saat batu jatuh.
      if (ripple.big && ripple.age < 0.4) {
        ctx.fillStyle = "#e8f4f2";
        const lift = Math.sin((ripple.age / 0.4) * Math.PI);
        [[-2, 3], [2, 4], [0, 5], [-1, 2], [1, 2]].forEach(([dx, h], i) => {
          ctx.fillRect(
            Math.round(ripple.x + dx * (1 + ripple.age * 3)),
            Math.round(ripple.y - lift * h - (i % 2)),
            1,
            1
          );
        });
      }
    }

    function render() {
      ctx.drawImage(water, 0, 0);

      // Kilau kecil di air.
      ctx.fillStyle = SPARKLE;
      for (const s of sparkles) {
        const glow = Math.max(0, Math.sin(clock * s.speed + s.phase)) ** 8;
        if (glow < 0.15) continue;
        ctx.globalAlpha = glow * 0.8;
        ctx.fillRect(s.x, s.y, 1, 1);
      }
      ctx.globalAlpha = 1;

      ripples.forEach(drawRipple);

      // Daun mengapung dulu, lalu daun yang sedang jatuh di atasnya.
      const ordered = [...leaves].sort(
        (a, b) => (a.state === "falling") - (b.state === "falling")
      );

      for (const leaf of ordered) {
        const spin = Math.floor(clock * 2.2 + leaf.phase * 3) % SPRITES.length;
        const sprite =
          leaf.state === "falling" ? SPRITES[spin] : SPRITES[Math.min(spin, 1)];

        if (leaf.state === "floating") {
          drawSprite(sprite, leaf.x, leaf.y + 2, ["#0b161b", "#0b161b", "#0b161b"], 0.35 * leaf.alpha);
        }
        drawSprite(sprite, leaf.x, leaf.y, leaf.colors, leaf.alpha);
      }
    }

    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!document.hidden) {
        update(dt);
        render();
      }

      frame = requestAnimationFrame(loop);
    }

    // ---------- Klik = batu jatuh ke air ----------
    function handlePointerDown(event) {
      const rect = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom;

      if (!inside) return;

      addRipple(
        Math.round((event.clientX - rect.left) / CELL),
        Math.round((event.clientY - rect.top) / CELL),
        true
      );
    }

    resize();

    // Tanpa gerakan: satu gambar diam.
    function renderStatic() {
      leaves.forEach((leaf) => {
        leaf.y = leaf.landY;
        leaf.state = "floating";
      });
      render();
    }

    const observer = new ResizeObserver(() => {
      resize();
      if (reduceMotion) renderStatic();
    });
    observer.observe(parent);

    if (reduceMotion) {
      renderStatic();
    } else {
      window.addEventListener("pointerdown", handlePointerDown);
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [leafCount]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 h-full w-full"
      style={{ imageRendering: "pixelated" }}
    />
  );
}