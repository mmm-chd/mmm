
"use client";

import { useEffect, useRef, useState } from "react";
import { Application, Container, Graphics } from "pixi.js";
import { BIOMES } from "@/config/biomes";

const WORLD_WIDTH = 1280;
const WORLD_HEIGHT = 720;
const EMPTY_ARCHIVE = Object.freeze([]);
const EMPTY_BIOMES = Object.freeze([]);

const JAR_PALETTE = {
  forest: { plant: 0x5c9134, soil: 0x6b4a2f },
  desert: { plant: 0x9ca55d, soil: 0xc9a66b },
  tropical: { plant: 0x2f8f6f, soil: 0x52372c },
};

function formatArchiveDate(value) {
  if (!value) return "-";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

const SHELF = {
  x: 330,
  y: 115,
  width: 620,
  height: 430,
};

function rect(parent, x, y, width, height, color, alpha = 1) {
  const graphic = new Graphics();

  graphic.rect(x, y, width, height).fill({
    color,
    alpha,
  });

  parent.addChild(graphic);
  return graphic;
}

/* =========================================================
   ROOM BACKGROUND
========================================================= */

function createWall(scene) {
  rect(scene, 0, 0, WORLD_WIDTH, 555, 0xb9c9a5);
  rect(scene, 0, 0, WORLD_WIDTH, 12, 0xa1b58d);
  rect(scene, 0, 545, WORLD_WIDTH, 10, 0x83966f);

  for (let x = 80; x < WORLD_WIDTH; x += 220) {
    rect(scene, x, 80, 3, 420, 0xaabd98, 0.4);
  }

  rect(scene, 0, 555, WORLD_WIDTH, 165, 0x795338);
  rect(scene, 0, 555, WORLD_WIDTH, 9, 0x4b3427);

  for (let y = 570; y < WORLD_HEIGHT; y += 42) {
    rect(scene, 0, y, WORLD_WIDTH, 3, 0x5c3d2b, 0.8);
  }

  for (let row = 0; row < 4; row++) {
    const offset = row % 2 === 0 ? 80 : 180;

    for (let x = offset; x < WORLD_WIDTH; x += 260) {
      rect(scene, x, 555 + row * 42, 3, 42, 0x5c3d2b, 0.7);
    }
  }

  rect(scene, 0, 548, WORLD_WIDTH, 8, 0x65452e);
  rect(scene, 0, 548, WORLD_WIDTH, 3, 0x98704b);
}

/* =========================================================
   WOODEN SHELF
========================================================= */

function drawShelfBoard(scene, x, y, width, height) {
  rect(scene, x + 8, y + height, width, 8, 0x3c291e);
  rect(scene, x, y, width, height, 0x855a37);
  rect(scene, x, y, width, 5, 0xc08a53);
  rect(scene, x, y + 5, width, height - 5, 0x9a6a40);
  rect(scene, x, y + height - 5, width, 5, 0x65432d);

  rect(scene, x + 28, y + 12, 65, 2, 0x754c30, 0.7);
  rect(scene, x + 170, y + 17, 42, 2, 0x754c30, 0.6);
  rect(scene, x + width - 120, y + 11, 75, 2, 0x754c30, 0.6);
}

function createWoodenShelf(scene) {
  const shelf = new Container();
  scene.addChild(shelf);

  const { x, y, width, height } = SHELF;

  rect(shelf, x + 24, y + 25, width, height, 0x344331, 0.18);

  rect(shelf, x + 20, y + 20, width - 40, height - 20, 0x69452f);

  for (let i = 0; i < 7; i++) {
    rect(
      shelf,
      x + 32 + i * 80,
      y + 30,
      3,
      height - 35,
      0x513827,
      0.45
    );
  }

  rect(shelf, x, y, 28, height, 0x70492f);
  rect(shelf, x + width - 28, y, 28, height, 0x70492f);

  rect(shelf, x + 4, y, 6, height, 0xb17a48);
  rect(shelf, x + width - 24, y, 6, height, 0xb17a48);

  rect(shelf, x - 18, y - 12, width + 36, 22, 0x583a28);
  rect(shelf, x - 18, y - 12, width + 36, 6, 0xc08a53);
  rect(shelf, x - 10, y - 6, width + 20, 5, 0x9b6940);

  const shelfPositions = [
    y + 125,
    y + 265,
    y + 405,
  ];

  shelfPositions.forEach((shelfY) => {
    drawShelfBoard(shelf, x + 8, shelfY, width - 16, 18);

    rect(shelf, x + 32, shelfY - 12, 18, 12, 0x5c3c29);
    rect(shelf, x + width - 50, shelfY - 12, 18, 12, 0x5c3c29);

    rect(shelf, x + 35, shelfY - 10, 5, 4, 0x9c7045);
    rect(shelf, x + width - 47, shelfY - 10, 5, 4, 0x9c7045);
  });

  rect(shelf, x + 10, y + height, 32, 20, 0x583a28);
  rect(shelf, x + width - 42, y + height, 32, 20, 0x583a28);

  rect(shelf, x + 14, y + height, 5, 15, 0xa97847);
  rect(shelf, x + width - 38, y + height, 5, 15, 0xa97847);

  rect(shelf, x + 10, y + 34, 8, 8, 0xd2a16a);
  rect(shelf, x + width - 18, y + 34, 8, 8, 0xd2a16a);

  return shelf;
}

/* =========================================================
   NINE INTERACTIVE SLOTS
========================================================= */

function createShelfSlots(scene, onSlotClick) {
  const { x: shelfX, y: shelfY, width: shelfWidth } = SHELF;

  const innerLeft = shelfX + 28;
  const innerWidth = shelfWidth - 56;
  const slotWidth = innerWidth / 3;

  const rows = [
    { top: shelfY + 28, bottom: shelfY + 117 },
    { top: shelfY + 153, bottom: shelfY + 257 },
    { top: shelfY + 293, bottom: shelfY + 397 },
  ];

  const slots = [];

  rows.forEach((row, rowIndex) => {
    for (let col = 0; col < 3; col++) {
      const index = rowIndex * 3 + col;

      const slot = {
        id: index + 1,
        x: innerLeft + col * slotWidth + 5,
        y: row.top,
        width: slotWidth - 10,
        height: row.bottom - row.top,
      };

      slot.centerX = slot.x + slot.width / 2;
      slot.centerY = slot.y + slot.height / 2;

      const hitbox = new Graphics();

      hitbox.rect(
        slot.x,
        slot.y,
        slot.width,
        slot.height
      ).fill({
        color: 0xffffff,
        alpha: 0.001,
      });

      hitbox.eventMode = "static";
      hitbox.cursor = "pointer";

      hitbox.on("pointertap", () => onSlotClick(slot));

      scene.addChild(hitbox);
      slots.push(slot);
    }
  });

  return slots;
}

/* =========================================================
   WALL DECORATIONS
========================================================= */

function createWallFrame(scene) {
  const frame = new Container();
  scene.addChild(frame);

  const x = 125;
  const y = 145;

  rect(frame, x + 7, y + 8, 116, 126, 0x52634a, 0.25);
  rect(frame, x, y, 112, 122, 0x62432e);
  rect(frame, x + 7, y + 7, 98, 108, 0xd0a16a);
  rect(frame, x + 13, y + 13, 86, 96, 0x829a6b);

  rect(frame, x + 13, y + 65, 86, 44, 0x566e4d);
  rect(frame, x + 13, y + 80, 86, 29, 0x425b43);

  rect(frame, x + 25, y + 52, 16, 15, 0xa5b38b);
  rect(frame, x + 35, y + 42, 18, 25, 0x8b9e73);
  rect(frame, x + 65, y + 50, 16, 17, 0xa5b38b);

  rect(frame, x + 67, y + 28, 13, 13, 0xe8c57e);
  rect(frame, x + 72, y + 23, 4, 5, 0xe8c57e);

  rect(frame, x + 22, y + 85, 5, 16, 0x9bac68);
  rect(frame, x + 17, y + 83, 8, 5, 0x9bac68);
  rect(frame, x + 71, y + 89, 5, 12, 0x9bac68);
  rect(frame, x + 75, y + 84, 9, 5, 0x9bac68);

  rect(frame, x, y, 112, 5, 0xb9814c);
  rect(frame, x, y, 5, 122, 0xb9814c);
}

function createWallLamp(scene) {
  const lamp = new Container();
  scene.addChild(lamp);

  const x = 1080;
  const y = 170;

  rect(lamp, x + 8, y + 12, 65, 90, 0x6d7857, 0.18);
  rect(lamp, x + 25, y + 38, 18, 28, 0x65452f);
  rect(lamp, x + 30, y + 42, 8, 18, 0xa87848);

  rect(lamp, x + 8, y + 15, 52, 10, 0x67442d);
  rect(lamp, x + 14, y + 25, 40, 22, 0x9c6d40);
  rect(lamp, x + 8, y + 45, 52, 8, 0x67442d);

  rect(lamp, x + 20, y + 29, 28, 12, 0xf0d58e);
  rect(lamp, x - 12, y + 56, 95, 3, 0xe9c47d, 0.15);
  rect(lamp, x + 5, y + 60, 65, 3, 0xe9c47d, 0.12);
}

/* =========================================================
   FLOOR DECORATIONS
========================================================= */

function createFloorPlant(scene) {
  const plant = new Container();
  scene.addChild(plant);

  const x = 1050;
  const y = 475;

  rect(plant, x - 12, y + 65, 95, 12, 0x34271d, 0.25);

  rect(plant, x + 4, y + 30, 54, 36, 0x9b5e3e);
  rect(plant, x, y + 25, 62, 10, 0xb77a4e);
  rect(plant, x + 10, y + 40, 6, 20, 0x75432f);

  rect(plant, x + 9, y + 27, 44, 5, 0x493525);

  rect(plant, x + 28, y - 22, 4, 52, 0x49603a);
  rect(plant, x + 15, y - 8, 4, 37, 0x49603a);
  rect(plant, x + 42, y - 14, 4, 43, 0x49603a);

  rect(plant, x + 8, y - 25, 22, 13, 0x718c50);
  rect(plant, x + 15, y - 31, 15, 9, 0x8ba461);

  rect(plant, x + 29, y - 39, 20, 15, 0x607d45);
  rect(plant, x + 37, y - 45, 15, 9, 0x8ba461);

  rect(plant, x + 38, y - 12, 24, 13, 0x718c50);
  rect(plant, x + 45, y - 19, 15, 9, 0x8ba461);

  rect(plant, x - 1, y + 2, 23, 12, 0x607d45);
  rect(plant, x + 7, y - 4, 14, 8, 0x8ba461);
}

function createRug(scene) {
  const rug = new Container();
  scene.addChild(rug);

  const x = 425;
  const y = 615;

  rect(rug, x + 8, y + 8, 430, 58, 0x34251c, 0.25);

  rect(rug, x, y, 430, 52, 0x9b7550);
  rect(rug, x + 8, y + 7, 414, 38, 0x657c54);

  rect(rug, x + 12, y + 11, 406, 3, 0xc39a64);
  rect(rug, x + 12, y + 38, 406, 3, 0xc39a64);

  for (let i = 0; i < 9; i++) {
    const patternX = x + 30 + i * 44;

    rect(rug, patternX, y + 20, 12, 12, 0x9ba66b);
    rect(rug, patternX + 4, y + 16, 5, 20, 0x9ba66b);
  }
}

/* =========================================================
   ROOM DETAILS
========================================================= */

function createRoomDetails(scene) {
  rect(scene, 1020, 350, 5, 65, 0x8da078, 0.6);
  rect(scene, 1030, 365, 5, 50, 0x8da078, 0.6);

  rect(scene, 100, 510, 92, 42, 0x68472e);
  rect(scene, 100, 510, 92, 6, 0xb17a48);
  rect(scene, 108, 520, 76, 4, 0x8b603a);
  rect(scene, 108, 535, 76, 4, 0x8b603a);

  rect(scene, 140, 518, 10, 24, 0x513624);
  rect(scene, 143, 521, 4, 18, 0xb17a48);

  rect(scene, 230, 680, 55, 3, 0xb78b5d, 0.4);
  rect(scene, 930, 690, 80, 3, 0xb78b5d, 0.4);
}

/* =========================================================
   ARCHIVED JARS
========================================================= */

function drawShelfJars(scene, archive, slots) {
  const items = Array.isArray(archive) ? archive : [];

  items.slice(0, slots.length).forEach((item, index) => {
    const slot = slots[index];
    const palette = JAR_PALETTE[item.biomeId] ?? JAR_PALETTE.forest;
    const jarWidth = Math.max(36, Math.min(64, slot.width - 28));
    const jarHeight = Math.max(44, Math.min(72, slot.height - 32));
    const left = slot.centerX - jarWidth / 2;
    const top = slot.y + 18 + (slot.height - 32 - jarHeight) / 2;

    rect(scene, left - 4, top + jarHeight, jarWidth + 8, 5, 0x34251c, 0.25);
    rect(scene, left - 4, top, jarWidth + 8, 8, 0x8a6b47);
    rect(scene, left, top + 8, jarWidth, jarHeight - 8, 0xcfe8d8, 0.55);
    rect(scene, left + 4, top + jarHeight - 18, jarWidth - 8, 12, palette.soil, 0.9);

    const plantWidth = Math.max(10, Math.round(jarWidth * 0.35));
    rect(
      scene,
      slot.centerX - plantWidth / 2,
      top + 18,
      plantWidth,
      jarHeight - 36,
      palette.plant,
      0.9,
    );
    rect(scene, left + 4, top + 12, 3, jarHeight * 0.55, 0xffffff, 0.2);
  });
}

/* =========================================================
   COMPLETE ROOM
========================================================= */

function createCollectionRoom(onSlotClick, archive) {
  const scene = new Container();

  createWall(scene);
  createRoomDetails(scene);
  createWallFrame(scene);
  createWallLamp(scene);
  createWoodenShelf(scene);
  createFloorPlant(scene);
  createRug(scene);

  const slots = createShelfSlots(scene, onSlotClick);
  drawShelfJars(scene, archive, slots);

  return scene;
}

/* =========================================================
   PIXI SCENE
========================================================= */

export function CollectionScene({
  archive = EMPTY_ARCHIVE,
  biomes = EMPTY_BIOMES,
  collection = null,
}) {
  const containerRef = useRef(null);
  const [selectedSlot, setSelectedSlot] = useState(null);

  useEffect(() => {
    const host = containerRef.current;

    if (!host) return;

    let destroyed = false;
    let initialized = false;
    let resizeObserver = null;
    let canvas = null;
    let animation = null;

    let initialCamera = {
      scale: 1,
      x: 0,
      y: 0,
    };

    const app = new Application();

    const viewport = new Container();
    const camera = new Container();

    /* -----------------------------------------
       CAMERA ANIMATION
    ----------------------------------------- */

    const animateCamera = (targetScale, targetX, targetY) => {
      animation = {
        elapsed: 0,
        duration: 650,

        startScale: camera.scale.x,
        startX: camera.position.x,
        startY: camera.position.y,

        targetScale,
        targetX,
        targetY,
      };
    };

    const handleCameraReset = () => {
      // Kembalikan ke posisi awal yang benar-benar tersimpan.
      animateCamera(
        initialCamera.scale,
        initialCamera.x,
        initialCamera.y
      );
    };

    const handleSlotClick = (slot) => {
      if (destroyed) return;

      setSelectedSlot(slot.id);

      const zoom = 2.35;

      // Titik tengah layar.
      const centerX = app.renderer.width / 2;
      const centerY = app.renderer.height / 2;

      // Hitung posisi target berdasarkan viewport.
      const targetX =
        (centerX - viewport.position.x) / viewport.scale.x -
        slot.centerX * zoom;

      const targetY =
        (centerY - viewport.position.y) / viewport.scale.y -
        slot.centerY * zoom;

      animateCamera(zoom, targetX, targetY);
    };

    /* -----------------------------------------
       DESTROY
    ----------------------------------------- */

    const destroyApp = () => {
      if (!initialized) return;

      if (canvas?.parentNode === host) {
        host.removeChild(canvas);
      }

      app.destroy(true, {
        children: true,
        texture: false,
        textureSource: false,
      });

      initialized = false;
      canvas = null;
    };

    window.addEventListener(
      "collection-camera-reset",
      handleCameraReset
    );

    /* -----------------------------------------
       INITIALIZE PIXI
    ----------------------------------------- */

    const initialize = async () => {
      try {
        await app.init({
          background: 0xb9c9a5,
          antialias: false,
          autoDensity: true,
          resolution: Math.min(window.devicePixelRatio || 1, 2),
          roundPixels: true,
          resizeTo: host,
        });

        initialized = true;
        canvas = app.canvas;

        if (destroyed) {
          destroyApp();
          return;
        }

        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.style.display = "block";
        canvas.style.imageRendering = "pixelated";

        host.appendChild(canvas);

        app.stage.addChild(viewport);
        viewport.addChild(camera);

        const room = createCollectionRoom(handleSlotClick, archive);
        camera.addChild(room);

        /* -------------------------------------
           CAMERA TICKER
        ------------------------------------- */

        const updateCamera = (ticker) => {
          if (!animation || destroyed) return;

          animation.elapsed += ticker.deltaMS;

          const progress = Math.min(
            animation.elapsed / animation.duration,
            1
          );

          // Ease-in-out cubic.
          const eased =
            progress < 0.5
              ? 4 * progress * progress * progress
              : 1 - Math.pow(-2 * progress + 2, 3) / 2;

          const scale =
            animation.startScale +
            (animation.targetScale - animation.startScale) * eased;

          const x =
            animation.startX +
            (animation.targetX - animation.startX) * eased;

          const y =
            animation.startY +
            (animation.targetY - animation.startY) * eased;

          camera.scale.set(scale);
          camera.position.set(x, y);

          if (progress >= 1) {
            camera.scale.set(animation.targetScale);
            camera.position.set(
              animation.targetX,
              animation.targetY
            );

            animation = null;
          }
        };

        app.ticker.add(updateCamera);

        /* -------------------------------------
           RESIZE
        ------------------------------------- */

        const resizeScene = () => {
          if (destroyed) return;

          const width = host.clientWidth;
          const height = host.clientHeight;

          if (!width || !height) return;

          const baseScale = Math.min(
            width / WORLD_WIDTH,
            height / WORLD_HEIGHT
          );

          viewport.scale.set(baseScale);

          viewport.position.set(
            Math.floor((width - WORLD_WIDTH * baseScale) / 2),
            Math.floor((height - WORLD_HEIGHT * baseScale) / 2)
          );

          // Simpan posisi kamera awal setelah viewport dihitung.
          initialCamera = {
            scale: 1,
            x: 0,
            y: 0,
          };

          // Saat layar berubah ukuran, batalkan animasi
          // dan pulihkan tampilan rak jika tidak sedang zoom.
          if (!animation) {
            camera.scale.set(initialCamera.scale);
            camera.position.set(
              initialCamera.x,
              initialCamera.y
            );
          }
        };

        resizeObserver = new ResizeObserver(resizeScene);
        resizeObserver.observe(host);

        resizeScene();
      } catch (error) {
        if (!destroyed) {
          console.error(
            "Failed to initialize CollectionScene:",
            error
          );
        }

        if (initialized) {
          destroyApp();
        }
      }
    };

    initialize();

    return () => {
      destroyed = true;

      resizeObserver?.disconnect();
      resizeObserver = null;

      animation = null;

      window.removeEventListener(
        "collection-camera-reset",
        handleCameraReset
      );

      destroyApp();
    };
  }, [archive]);

  /* -----------------------------------------
     BACK TO SHELF
  ----------------------------------------- */

  const handleBack = () => {
    setSelectedSlot(null);

    window.dispatchEvent(
      new Event("collection-camera-reset")
    );
  };

  const biomeLabels = new Map(
    (Array.isArray(biomes) ? biomes : []).map((biome) => [
      biome.id,
      biome.label,
    ]),
  );
  const selectedItem =
    selectedSlot !== null ? archive[selectedSlot - 1] ?? null : null;
  const selectedBiomeLabel = selectedItem
    ? biomeLabels.get(selectedItem.biomeId) ??
      BIOMES[selectedItem.biomeId]?.label ??
      selectedItem.biomeId
    : "";
  const selectedCollectionItem = selectedItem
    ? (collection?.items ?? []).find(
        (item) => item.biomeId === selectedItem.biomeId,
      )
    : null;
  const collectionCount = Array.isArray(collection?.items)
    ? collection.items.length
    : 0;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full overflow-hidden"
    >
      {selectedSlot !== null ? (
        <div className="absolute inset-0 z-20 pointer-events-none p-6">

          {/* INFO SLOT */}
          <div className="absolute left-6 top-6 border-2 border-[#60432f] bg-[#e4d3a7] px-5 py-3 shadow-[4px_4px_0_#60432f]">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-[var(--color-wood-light)]">
                COLLECTION SLOT
              </span>

              <span className="font-mono text-xl font-bold text-[var(--color-wood-dark)]">
                SLOT {String(selectedSlot).padStart(2, "0")}
              </span>

              {selectedItem ? (
                <>
                  <span className="font-mono text-sm font-bold text-[var(--color-wood-dark)]">
                    {selectedBiomeLabel}
                  </span>
                  <span className="font-mono text-xs text-[var(--color-wood-light)]">
                    COMPLETED {formatArchiveDate(selectedItem.completedAt)}
                  </span>
                  {selectedCollectionItem && (
                    <span className="font-mono text-xs text-[var(--color-wood-light)]">
                      OBTAINED {selectedCollectionItem.obtainedCount}x
                    </span>
                  )}
                </>
              ) : (
                <span className="font-mono text-xs text-[var(--color-wood-light)]">
                  EMPTY — WAITING FOR TERRARIUM
                </span>
              )}
            </div>
          </div>

          {/* BACK BUTTON - TOP RIGHT */}
          <button
            type="button"
            onClick={handleBack}
            className="pointer-events-auto absolute right-6 top-6 border-2 border-[var(--color-ink)] bg-[var(--color-wood)] px-5 py-3 font-mono text-sm font-bold text-[var(--color-paper-raised)] shadow-[4px_4px_0_var(--color-ink)] transition-transform hover:-translate-y-1 active:translate-y-0"
          >
            ← BACK TO SHELF
          </button>
        </div>
      ) : (
        <div className="pointer-events-none absolute left-6 top-6 z-10 border-2 border-[#60432f] bg-[#e4d3a7] px-5 py-3 shadow-[4px_4px_0_#60432f]">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-[var(--color-wood-light)]">
              COLLECTION
            </span>
            <span className="font-mono text-sm font-bold text-[var(--color-wood-dark)]">
              BIOMES {collectionCount}/{biomes.length}
            </span>
            <span className="font-mono text-xs text-[var(--color-wood-light)]">
              ARCHIVED {archive.length} · PULLS {collection?.pity?.totalPulls ?? 0}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
