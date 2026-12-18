"use client";

// Palet batang kayu + sulur daun.
const OUTLINE = "var(--color-ink)";
const BARK = "var(--color-wood)";
const BARK_LIGHT = "var(--color-wood-light)";
const BARK_DARK = "var(--color-wood-dark)";
const SOIL = "var(--color-soil)";
const SOIL_DARK = "var(--color-soil)";
const SIGN = "var(--color-accent)";
const SIGN_LIGHT = "var(--color-accent-light)";
const SIGN_DARK = "var(--color-accent)";
const SIGN_RED = "#a8432b";
const INK = "var(--color-ink)";
const VINE = "#2f5a2a";

// Garis tepi pixel dengan sudut "terpotong".
const outline = (c, s = 4) =>
  `0 -${s}px 0 0 ${c}, 0 ${s}px 0 0 ${c}, -${s}px 0 0 0 ${c}, ${s}px 0 0 0 ${c}`;

const bevel = (topLeft, bottomRight) =>
  `inset 4px 4px 0 0 ${topLeft}, inset -4px -4px 0 0 ${bottomRight}`;

// Serat kayu: garis-garis keras tanpa gradasi halus.
const BARK_TEXTURE = {
  backgroundColor: BARK,
  backgroundImage: [
    `repeating-linear-gradient(90deg, transparent 0 52px, ${BARK} 52px 92px, transparent 92px 132px)`,
    `repeating-linear-gradient(180deg, transparent 0 12px, ${BARK_DARK} 12px 16px, transparent 16px 28px, ${BARK_LIGHT} 28px 32px, transparent 32px 44px)`,
  ].join(", "),
};

// Sprite daun: o = tepi, h = kilau, l = terang, m = sedang, d = bayangan.
const LEAF = [
  "....oo...",
  "..oollo..",
  ".ollhmlo.",
  "ollhmmmo.",
  "olmmmdmmo",
  ".ommdmmo.",
  "..odmmo..",
  "...ooo...",
];

const LEAF_COLORS = {
  bright: { o: "#1f4a22", h: "#d4f56a", l: "#9bdc3c", m: "#62b32f", d: "#3c8a2c" },
  deep: { o: "#12301c", h: "#6fae46", l: "#4c9138", m: "#33702f", d: "#22532a" },
};

function Leaf({ x, y, size = 3, tone = "bright", flip, turn = 0, side = "left" }) {
  const colors = LEAF_COLORS[tone];
  return (
    <svg
      className="pixel-leaf absolute"
      width={9 * size}
      height={8 * size}
      viewBox="0 0 9 8"
      shapeRendering="crispEdges"
      style={{
        [side]: x,
        top: y,
        transform: `rotate(${turn}deg) scaleX(${flip ? -1 : 1})`,
      }}
    >
      {LEAF.flatMap((row, ry) =>
        [...row].map((key, rx) =>
          key === "." ? null : (
            <rect key={`${rx}-${ry}`} x={rx} y={ry} width="1" height="1" fill={colors[key]} />
          )
        )
      )}
    </svg>
  );
}

// Potongan sulur yang bisa diulang (horizontal & vertikal).
const STEM = [
  [0, 2, 8, 2], [6, 2, 2, 4], [6, 4, 8, 2], [12, 2, 2, 4],
  [12, 2, 8, 2], [18, 2, 2, 4], [18, 4, 6, 2], [0, 2, 2, 4],
  [2, 4, 2, 4], [15, 0, 2, 2],
];

const vineTile = (vertical) => {
  const rects = STEM.map(([x, y, w, h]) =>
    vertical
      ? `<rect x='${y}' y='${x}' width='${h}' height='${w}'/>`
      : `<rect x='${x}' y='${y}' width='${w}' height='${h}'/>`
  ).join("");
  const [w, h] = vertical ? [8, 24] : [24, 8];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w * 2}' height='${h * 2}' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges' fill='${VINE}'>${rects}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

const VINE_X = vineTile(false);
const VINE_Y = vineTile(true);

// Posisi daun. Ubah angka di sini kalau mau lebih rimbun atau lebih tipis.
const TOP_LEAVES = [
  { x: -14, y: -16, size: 4, tone: "deep", turn: -20, flip: true },
  { x: 10, y: -20, size: 3, turn: 10 },
  { x: 34, y: -6, size: 3, tone: "deep", turn: 35 },
  { x: 62, y: -18, size: 2, flip: true },
  { x: 112, y: -15, size: 2, tone: "deep" },
  { x: 188, y: -17, size: 2, turn: -15 },
  { x: 232, y: -12, size: 3, tone: "deep", flip: true },
  { x: 264, y: -20, size: 3, turn: -10 },
  { x: 294, y: -14, size: 4, tone: "deep", turn: 25 },
  { x: 312, y: 6, size: 3, turn: 45 },
];

const SIDE_LEAVES = [
  { x: -12, y: 30, size: 3, turn: -35, flip: true },
  { x: -10, y: 72, size: 2, tone: "deep", turn: -60 },
  { x: -9, y: 118, size: 2, flip: true },
];

const BOTTOM_LEAVES = [
  { x: -8, y: -20, size: 3, tone: "deep", turn: 160 },
  { x: 18, y: -10, size: 3, turn: 195 },
  { x: 48, y: -8, size: 2, tone: "deep", turn: 150 },
];

const STYLES = `
  .pixel-leaf { image-rendering: pixelated; }
  .pixel-toggle { transition: transform 180ms steps(4, end); }
  .pixel-toggle:hover { transform: translateX(-4px); }
  .pixel-toggle:active { transform: translate(-4px, 4px); }
  .pixel-toggle:focus-visible { outline: 4px solid #d4f56a; outline-offset: 6px; }

  .pixel-tab { transition: background-color 120ms steps(2, end); }
  .pixel-tab-off:hover { background-color: #84502f; color: var(--color-accent-light); }
  .pixel-tab:focus-visible { outline: 4px solid #d4f56a; outline-offset: 2px; z-index: 30; }

  .pixel-scroll { scrollbar-width: thin; scrollbar-color: ${SIGN} ${SOIL_DARK}; }
  .pixel-scroll::-webkit-scrollbar { width: 12px; }
  .pixel-scroll::-webkit-scrollbar-track { background: ${SOIL_DARK}; }
  .pixel-scroll::-webkit-scrollbar-thumb { background: ${SIGN}; border: 3px solid ${OUTLINE}; }

  @media (prefers-reduced-motion: reduce) {
    .pixel-toggle { transition: none; }
  }
`;

// ---------------------------------------------------------------------------
// Pixel icon (palet coklat tua saja)
// o = outline, s = shadow, b = body, h = highlight, g = highlight terang
// ---------------------------------------------------------------------------

const PIXEL_BROWN = {
  o: "#2b140b",
  s: "#4a2616",
  b: "#6e3d24",
  h: "#9a6238",
  g: "#c28a55",
};

function PixelArt({ rows, scale = 2 }) {
  const h = rows.length;
  const w = rows[0].length;
  const rects = [];

  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      if (c === ".") {
        x++;
        continue;
      }
      let n = 1;
      while (row[x + n] === c) n++;
      rects.push(
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={n}
          height={1}
          fill={PIXEL_BROWN[c]}
        />
      );
      x += n;
    }
  });

  return (
    <svg
      width={w * scale}
      height={h * scale}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rects}
    </svg>
  );
}

const GEAR_ROWS = [
  "...ooo....ooo...",
  "..ohhhoooohhbo..",
  ".ohhbbbbbbbbbso.",
  "ohhbbbbbbbbbbbso",
  "ohhbbboooobbbbso",
  "ohhbbo....obbbso",
  ".ohbo......obso.",
  ".ohbo......obso.",
  ".ohbo......obso.",
  ".ohbo......obso.",
  "ohhbbo....obbsso",
  "ohhbbboooobbbsso",
  "ohbbbbbbbbbbbsso",
  ".obbbbbbbbbbbso.",
  "..obbboooobbso..",
  "...ooo....ooo...",
];

const NOTEBOOK_ROWS = [
  "............ooo.",
  "..ooooooooossso.",
  "..obhhhhhobbbo..",
  "oggghhhhogggo...",
  "..obhhhogggoo...",
  "..obhhogggoho...",
  "oggghohhhohho...",
  "..obohhhohhho...",
  "..obooohhhhho...",
  "oggghhhhhhhho...",
  "..obhbbbbbbho...",
  "..obhhhhhhhho...",
  "oggghbbbbbbho...",
  "..obhhhhhhhho...",
  "..obhbbbbhhho...",
  "..ooooooooooo...",
];

function PixelGearIcon() {
  return <PixelArt rows={GEAR_ROWS} scale={2} />;
}

function PixelNotebookIcon() {
  return <PixelArt rows={NOTEBOOK_ROWS} scale={2} />;
}

function PixelPanelIcon({ side }) {
  return side === "left" ? <PixelGearIcon /> : <PixelNotebookIcon />;
}

// ---------------------------------------------------------------------------

// Panah pixel tanpa anti-aliasing.

function PixelBoardIcon() {
  return (
    <svg width="28" height="32" viewBox="0 0 16 18"
      shapeRendering="crispEdges" aria-hidden="true">
      <path d="M3 1h10v16H3z" fill="var(--color-ink)" />
      <path d="M5 3h6v12H5z" fill="var(--color-accent-light)" />
      <path d="M6 5h2v2H6zm3 0h2v2H9z
               M6 9h2v2H6zm3 0h2v2H9z
               M6 13h2v1H6z" fill="var(--color-ink)" />
      <path d="M7 0h2v2H7z" fill="var(--color-accent-light)" />
    </svg>
  );
}

// Retakan dan serpihan di papan: [posisi, lebar, tinggi, warna].
const CHIPS = [
  [{ left: 0, top: 12 }, 8, 4, "#3b2016"],
  [{ left: 8, top: 16 }, 4, 8, "#3b2016"],
  [{ left: 16, bottom: 16 }, 4, 4, "#b9784a"],
  [{ right: 0, top: 24 }, 12, 4, "#3b2016"],
  [{ right: 12, top: 28 }, 4, 4, "#3b2016"],
  [{ right: 24, bottom: 14 }, 8, 4, "#b9784a"],
  [{ left: "46%", bottom: 12 }, 4, 8, "#3b2016"],
];

// Garis tepi tebal di sekeliling huruf.
const LETTER_OUTLINE = [
  [-3, -3], [0, -3], [3, -3], [-3, 0], [3, 0],
  [-3, 3], [0, 3], [3, 3], [-3, 6], [0, 6], [3, 6],
]
  .map(([x, y]) => `${x}px ${y}px 0 #2b160f`)
  .join(", ");

function WoodTitle({ children }) {
  return (
    <h2
      className="relative z-20 mx-3 mt-6 mb-1 h-12 uppercase"
      style={{
        backgroundColor: "var(--color-wood)",
        boxShadow: `${outline("#2b160f")}, inset 4px 4px 0 0 #b9784a, inset -4px 0 0 0 #6a3b26, inset 0 -10px 0 0 #54301f`,
        fontFamily: "var(--font-pixel, ui-monospace, monospace)",
      }}
    >
      {CHIPS.map(([pos, width, height, color], i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute"
          style={{ ...pos, width, height, backgroundColor: color }}
        />
      ))}

      {/* Huruf sengaja menonjol ke atas papan */}
      <span
        className="absolute inset-x-0 -top-3 text-center text-4xl font-bold
          leading-none tracking-[0.08em]"
      >
        {/* Lapisan belakang: garis tepi */}
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{ color: "#2b160f", textShadow: LETTER_OUTLINE }}
        >
          {children}
        </span>
        {/* Lapisan depan: warna kayu muda, terang di atas */}
        <span
          className="relative block bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(180deg, var(--color-accent-light) 0 30%, #eebd7c 30% 68%, #c98a52 68% 100%)",
          }}
        >
          {children}
        </span>
      </span>
    </h2>
  );
}

// Tab pixel. Tab aktif menyatu dengan kotak isi, tab lain lebih rendah.
const TAB_LINES = `0 -4px 0 0 ${OUTLINE}, -4px 0 0 0 ${OUTLINE}, 4px 0 0 0 ${OUTLINE}`;

export function PixelTabs({ tabs, value, onChange, label = "Kategori" }) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="relative z-20 flex flex-nowrap items-end gap-x-2 overflow-x-auto px-2 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls="activity-tab-content"
            onClick={() => onChange(tab.id)}
            className={`pixel-tab shrink-0 whitespace-nowrap px-3 text-[11px] font-bold uppercase tracking-wider ${
              active ? "-mb-2 pb-4 pt-3" : "pixel-tab-off py-1.5"
            }`}
            style={{
              fontFamily: "var(--font-pixel, ui-monospace, monospace)",
              backgroundColor: active ? SOIL : "#6a3f2a",
              color: active ? "var(--color-accent-light)" : "#e3c9a0",
              boxShadow: active
                ? `${TAB_LINES}, inset 4px 4px 0 0 #5c3d2e`
                : `${outline(OUTLINE)}, inset 4px 4px 0 0 var(--color-wood), inset -4px -4px 0 0 #4a2c1e`,
            }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function ActivityPanel({
  open,
  onToggle,
  children,
  title = "Aktivitas",
  tabs,
  side = "right",
}) {
  const isLeft = side === "left";
  return (
    <div
        className={`fixed ${
          isLeft ? "left-0" : "right-0"
        } top-1/2 z-50 flex -translate-y-1/2
          transition-transform duration-300 ease-in-out motion-reduce:transition-none
          ${
            isLeft
              ? open
                ? "translate-x-0"
                : "-translate-x-[calc(100%-44px)]"
              : open
                ? "translate-x-0"
                : "translate-x-[calc(100%-44px)]"
          }`}
      >
      <style>{STYLES}</style>

      {/* Tombol buka/tutup: papan kecil dengan sehelai daun */}
      <div
        className={`relative z-10 shrink-0 -translate-y-24 self-center ${
          isLeft ? "order-2" : "order-1"
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-label={
            open
              ? `Tutup ${title}`
              : `Buka ${title}`
          }
          aria-expanded={open}
          className="pixel-toggle relative flex h-24 w-11 items-center justify-center"
          style={{
            backgroundColor: SIGN,
            boxShadow: `${outline(OUTLINE)}, ${bevel(SIGN_LIGHT, SIGN_DARK)}`,
          }}
        >
          <PixelPanelIcon side={side} />
          <span aria-hidden="true">
            <Leaf x={-10} y={-14} size={3} turn={-25} flip />
          </span>
        </button>
      </div>

      {/* Batang kayu */}
      <aside
        className={`relative flex h-[80vh] w-[480px] max-w-[calc(100vw-44px)]
          flex-col gap-4 p-4 text-[var(--color-paper-raised)] ${
            isLeft ? "order-1" : "order-2"
          }`}
        style={{
          ...BARK_TEXTURE,
          boxShadow: `${outline(OUTLINE)}, ${bevel(BARK_LIGHT, BARK_DARK)}`,
        }}
      >
        {/* Sulur atas dan samping */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          <div
            className="absolute inset-x-0 -top-2 h-4"
            style={{ backgroundImage: VINE_X, backgroundRepeat: "repeat-x" }}
          />
          <div
            className="absolute -left-2 top-0 h-48 w-4"
            style={{ backgroundImage: VINE_Y, backgroundRepeat: "repeat-y" }}
          />
          {TOP_LEAVES.map((leaf, i) => (
            <Leaf key={`t${i}`} {...leaf} />
          ))}
          {SIDE_LEAVES.map((leaf, i) => (
            <Leaf key={`s${i}`} {...leaf} />
          ))}
          <div className="absolute inset-x-0 bottom-0 h-0">
            {BOTTOM_LEAVES.map((leaf, i) => (
              <Leaf key={`b${i}`} {...leaf} side="right" />
            ))}
          </div>
        </div>

        {/* Papan judul ala tombol game kayu */}
        <WoodTitle>{title}</WoodTitle>

        {/* Tab (opsional) + isi panel: rongga kayu yang cekung */}
        <div className="flex min-h-0 flex-1 flex-col">
          {tabs}
          <div
            className="pixel-scroll relative z-10 min-h-0 flex-1 overflow-y-auto p-5"
            style={{
              backgroundColor: SOIL,
              boxShadow: `${outline(OUTLINE)}, ${bevel(SOIL_DARK, BARK_LIGHT)}`,
            }}
          >
            {children}
          </div>
        </div>
      </aside>
    </div>
  );
}