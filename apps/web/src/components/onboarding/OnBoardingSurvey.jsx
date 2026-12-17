"use client";

import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */

const PREFERRED_DEFAULTS = {
  availableTime: 10,
  preferredExperience: "quiet",
};

function buildInitialAnswers(questions = []) {
  const answers = {};

  for (const question of questions) {
    if (question.type === "multi_select" || question.type === "multiple") {
      answers[question.id] = [];
      continue;
    }

    const options = Array.isArray(question.options) ? question.options : [];
    const preferred = PREFERRED_DEFAULTS[question.id];
    const hasPreferred = options.some((option) => option.value === preferred);

    answers[question.id] = hasPreferred
      ? preferred
      : (options[0]?.value ?? "");
  }

  return answers;
}

function isMultipleQuestion(question) {
  return question?.type === "multi_select" || question?.type === "multiple";
}

// Ganti dengan font pixel yang sudah kamu pakai di project
// (mis. lewat next/font -> variable --font-pixel).
const PIXEL_FONT = 'var(--font-pixel), "Press Start 2P", ui-monospace, monospace';

// Palet: turunan dari warna onboarding lama (hijau hutan + sage)
const P = {
  wall: "#0b130e",
  frame: "#0e1711",
  frameHi: "#2a3a2e",
  skyA: "#8c9f8a",
  skyB: "#9db099",
  skyC: "#b0bfa8",
  hillFar: "#7a9078",
  hillMid: "#56705c",
  hillNear: "#34503d",
  counterTop: "#1f2d24",
  counterEdge: "#6f8461",
  counterLip: "#141f18",
  glass: "#a9c7b0",
  leafG: "#4f7a3d",
  leafD: "#35553a",
  leafL: "#7fae5e",
};

/* ------------------------------------------------------------------ */
/*  Pixel helpers                                                      */
/* ------------------------------------------------------------------ */

function Sprite({ rows, palette, x = 0, y = 0, px = 1, className, style }) {
  const rects = [];
  rows.forEach((row, r) => {
    let c = 0;
    while (c < row.length) {
      const ch = row[c];
      if (ch === ".") {
        c++;
        continue;
      }
      let end = c;
      while (end + 1 < row.length && row[end + 1] === ch) end++;
      rects.push(
        <rect
          key={`${r}-${c}`}
          x={x + c * px}
          y={y + r * px}
          width={(end - c + 1) * px}
          height={px}
          fill={palette[ch]}
        />
      );
      c = end + 1;
    }
  });
  return (
    <g className={className} style={style}>
      {rects}
    </g>
  );
}

const LEAF = ["..l..", ".lggl", "ggdgg", ".gdg.", "..d.."];
const LEAF_PAL = { l: P.leafL, g: P.leafG, d: P.leafD };

const PLANT = [
  ".......f.......",
  "......lgl......",
  ".....lggdl.....",
  "......gdg......",
  "..ll..gdg..ll..",
  ".lggl.sds.lggl.",
  "lggdgllsllgddgl",
  ".lddgglsgglddl.",
  "..ldgg.s.ggdl..",
  "...ll..s..ll...",
  ".......s.......",
  ".......s.......",
];
const PLANT_PAL = {
  f: "#f0e2a0",
  l: "#a8c58d",
  g: "#7fae5e",
  d: "#4f7a3d",
  s: "#3f6a38",
};

const PEBBLES = ["#8b8a7c", "#6d6e63", "#a39f8c", "#55574f"];
const BLADES = ["#5f8a4a", "#7fae5e", "#a8c58d", "#4f7a3d"];

function hills(base, amp, f, ph, color) {
  const out = [];
  for (let x = 10; x < 230; x += 2) {
    const raw =
      base + amp * Math.sin(x * f + ph) + amp * 0.4 * Math.sin(x * f * 2.3 + ph * 1.7);
    const y = Math.round(raw / 2) * 2;
    out.push(<rect key={x} x={x} y={y} width={2} height={84 - y} fill={color} />);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/*  Terrarium                                                          */
/* ------------------------------------------------------------------ */

function Terrarium({ layers, jarRef }) {
  return (
    <g transform="translate(70 48) scale(1.50)">
      {/* bayangan di counter */}
      <rect x={-2} y={47} width={44} height={3} fill="#000" opacity={0.3} />

      <g ref={jarRef}>
        {/* tutup */}
        <rect x={17} y={0} width={6} height={3} fill="#8a7a54" />
        <rect x={8} y={3} width={24} height={4} fill="#7a6a4a" />
        <rect x={8} y={3} width={24} height={1} fill="#9a8a62" />

        {/* isi jar */}
        <g clipPath="url(#jarClip)">
          <path d="M1 10H39V45H37V47H3V45H1Z" fill="#cfe6d6" opacity={0.08} />

          {layers >= 1 && (
            <g className="popin">
              {[0, 1, 2].flatMap((r) =>
                Array.from({ length: 19 }, (_, c) => {
                  const n = (c * 7 + r * 13 + ((c * r) % 5)) % PEBBLES.length;
                  if (r === 0 && (c * 3 + 1) % 7 === 0) return null;
                  return (
                    <rect
                      key={`p${r}-${c}`}
                      x={1 + c * 2}
                      y={40 + r * 2}
                      width={2}
                      height={2}
                      fill={PEBBLES[n]}
                    />
                  );
                })
              )}
            </g>
          )}

          {layers >= 2 && (
            <g className="popin">
              <rect x={1} y={38} width={38} height={2} fill="#3f6a38" />
              {Array.from({ length: 19 }, (_, c) => {
                const h = [4, 6, 8, 4, 6][(c * 3) % 5];
                return (
                  <rect
                    key={`b${c}`}
                    x={1 + c * 2}
                    y={38 - h}
                    width={2}
                    height={h}
                    fill={BLADES[c % BLADES.length]}
                  />
                );
              })}
            </g>
          )}

          {layers >= 3 && (
            <g className="popin">
              <Sprite rows={PLANT} palette={PLANT_PAL} x={5} y={14} px={2} />
              <rect className="flicker" x={9} y={20} width={1} height={1} fill="#f6ecb0" />
              <rect
                className="flicker"
                style={{ animationDelay: "-1.1s" }}
                x={31}
                y={16}
                width={1}
                height={1}
                fill="#f6ecb0"
              />
            </g>
          )}
        </g>

        {/* kaca */}
        <rect x={10} y={7} width={20} height={3} fill="none" stroke={P.glass} strokeWidth={1} opacity={0.7} />
        <path
          d="M0.5 10.5H39.5V44.5H37.5V47.5H2.5V44.5H0.5Z"
          fill="none"
          stroke={P.glass}
          strokeWidth={1}
          opacity={0.75}
        />
        <rect x={4} y={14} width={2} height={14} fill="#fff" opacity={0.35} />
        <rect x={4} y={31} width={2} height={2} fill="#fff" opacity={0.35} />
        <rect x={34} y={16} width={1} height={6} fill="#fff" opacity={0.2} />
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Scene                                                              */
/* ------------------------------------------------------------------ */

const DROPS = Array.from({ length: 36 }, (_, i) => ({
  x: 12 + ((i * 37) % 214),
  h: 4 + (i % 3),
  dur: 0.55 + (i % 5) * 0.11,
  delay: -((i * 0.23) % 1.4),
}));

function Scene({ layers, jarRef }) {
  return (
    <svg
      viewBox="0 0 240 135"
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      className="px-scene h-full w-full"
      role="img"
      aria-label="Meja dekat jendela saat hujan, dengan terrarium kecil di atasnya"
    >
      <defs>
        <clipPath id="outClip">
          <rect x={10} y={8} width={220} height={76} />
        </clipPath>
        <clipPath id="jarClip">
          <path d="M1 11H39V45H37V47H3V45H1Z" />
        </clipPath>
        <radialGradient id="lampGlow">
          <stop offset="0" stopColor="#ffd98a" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* dinding */}
      <rect width={240} height={135} fill={P.wall} />

      {/* ---------- luar jendela ---------- */}
      <g clipPath="url(#outClip)">
        <rect x={10} y={8} width={220} height={22} fill={P.skyA} />
        <rect x={10} y={30} width={220} height={20} fill={P.skyB} />
        <rect x={10} y={50} width={220} height={34} fill={P.skyC} />

        {hills(50, 6, 0.045, 0.6, P.hillFar)}
        <rect x={10} y={46} width={220} height={20} fill="#d3dcc8" opacity={0.14} />
        {hills(58, 7, 0.07, 2.1, P.hillMid)}
        {hills(67, 5, 0.28, 1.0, P.hillNear)}

        {/* daun depan bawah (bergerak) */}
        <Sprite rows={LEAF} palette={LEAF_PAL} x={12} y={70} px={2} className="sway-up" style={{ animationDelay: "-0.4s" }} />
        <Sprite rows={LEAF} palette={LEAF_PAL} x={24} y={74} px={2} className="sway-up" style={{ animationDelay: "-1.3s" }} />
        <Sprite rows={LEAF} palette={LEAF_PAL} x={196} y={72} px={2} className="sway-up" style={{ animationDelay: "-0.9s" }} />
        <Sprite rows={LEAF} palette={LEAF_PAL} x={210} y={68} px={2} className="sway-up" style={{ animationDelay: "-2s" }} />

        {/* ranting dari kanan atas */}
        <g className="branch" style={{ transformOrigin: "230px 9px" }}>
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={230 - i * 6} y={9 + Math.round(i * 2.6)} width={6} height={2} fill="#1c2c21" />
          ))}
          {[
            [220, 12],
            [208, 17],
            [196, 22],
            [184, 27],
            [174, 31],
          ].map(([x, y], i) => (
            <Sprite
              key={i}
              rows={LEAF}
              palette={LEAF_PAL}
              x={x}
              y={y}
              px={2}
              className="sway"
              style={{ animationDelay: `${-i * 0.6}s` }}
            />
          ))}
        </g>

        {/* hujan */}
        {DROPS.map((d, i) => (
          <rect
            key={i}
            className="drop"
            x={d.x}
            y={8}
            width={1}
            height={d.h}
            fill="#e4ecdc"
            opacity={0.6}
            style={{ animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s` }}
          />
        ))}
      </g>

      {/* ---------- bingkai jendela ---------- */}
      <rect x={6} y={4} width={228} height={4} fill={P.frame} />
      <rect x={6} y={4} width={4} height={82} fill={P.frame} />
      <rect x={230} y={4} width={4} height={82} fill={P.frame} />
      <rect x={10} y={18} width={220} height={4} fill={P.frame} />
      <rect x={116} y={8} width={8} height={76} fill={P.frame} />
      <rect x={10} y={22} width={220} height={1} fill={P.frameHi} />
      <rect x={116} y={22} width={1} height={62} fill={P.frameHi} />
      <rect x={124} y={22} width={1} height={62} fill="#050a07" />

      {/* ---------- counter ---------- */}
      <rect x={0} y={84} width={240} height={51} fill={P.counterTop} />
      <rect x={0} y={84} width={240} height={2} fill={P.counterEdge} />
      <rect x={0} y={86} width={240} height={1} fill="#3d5243" />
      {[
        [10, 96, 60],
        [96, 103, 80],
        [30, 110, 50],
        [150, 94, 70],
        [120, 116, 60],
        [4, 120, 40],
      ].map(([x, y, w], i) => (
        <rect key={i} x={x} y={y} width={w} height={1} fill="#263629" />
      ))}
      <rect x={0} y={124} width={240} height={11} fill={P.counterLip} />
      <rect x={0} y={124} width={240} height={1} fill="#3d5243" />

      {/* cahaya jendela jatuh ke counter (tepi keras = tetap pixel) */}
      <polygon points="22,86 118,86 164,124 40,124" fill="#e3ecd2" opacity={0.06} />
      <polygon points="44,86 104,86 126,124 58,124" fill="#e3ecd2" opacity={0.06} />

      {/* cahaya lampu */}
      <circle className="glow" cx={34} cy={104} r={42} fill="url(#lampGlow)" />

      {/* ---------- dekorasi ---------- */}
      {/* lampu */}
      <g transform="translate(24 96)">
        <rect x={4} y={22} width={12} height={2} fill="#4a5d4f" />
        <rect x={9} y={8} width={2} height={14} fill="#6f7d62" />
        <rect x={5} y={0} width={10} height={2} fill="#d8b866" />
        <rect x={3} y={2} width={14} height={2} fill="#d8b866" />
        <rect x={1} y={4} width={18} height={2} fill="#c9a652" />
        <rect x={3} y={6} width={14} height={1} fill="#f6e3a0" />
      </g>

      {/* pot sukulen */}
      <g>
        <rect x={46} y={118} width={12} height={2} fill="#000" opacity={0.25} />
        <rect x={46} y={114} width={10} height={6} fill="#9a6f55" />
        <rect x={45} y={113} width={12} height={2} fill="#b08463" />
        <rect x={49} y={106} width={4} height={7} fill="#7fae5e" />
        <rect x={46} y={109} width={3} height={4} fill="#5f8a4a" />
        <rect x={53} y={109} width={3} height={4} fill="#5f8a4a" />
      </g>

      <Terrarium layers={layers} jarRef={jarRef} />

      {/* mug + uap */}
      <g transform="translate(146 109)">
        <rect x={-1} y={11} width={16} height={2} fill="#000" opacity={0.25} />
        <rect x={0} y={0} width={12} height={11} fill="#d8dcc4" />
        <rect x={9} y={3} width={3} height={8} fill="#aab396" />
        <rect x={1} y={1} width={10} height={2} fill="#3b2b22" />
        <rect x={12} y={3} width={3} height={2} fill="#aab396" />
        <rect x={14} y={5} width={1} height={3} fill="#aab396" />
        <rect x={12} y={8} width={3} height={2} fill="#aab396" />
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            className="steam"
            x={3 + i * 3}
            y={-2}
            width={1}
            height={3}
            fill="#e8eedc"
            style={{ animationDelay: `${-i * 0.7}s` }}
          />
        ))}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Styles (animasi pixel-ish pakai steps())                           */
/* ------------------------------------------------------------------ */

const CSS = `
.px-scene .drop{animation:px-rain linear infinite}
@keyframes px-rain{from{transform:translate(0,-6px)}to{transform:translate(-6px,84px)}}

.px-scene .sway,.px-scene .sway-up{transform-box:fill-box;animation:px-sway 3.4s steps(5,end) infinite alternate}
.px-scene .sway{transform-origin:50% 0}
.px-scene .sway-up{transform-origin:50% 100%}
@keyframes px-sway{from{transform:rotate(-5deg)}to{transform:rotate(6deg)}}

.px-scene .branch{animation:px-branch 5s steps(6,end) infinite alternate}
@keyframes px-branch{from{transform:rotate(-1deg)}to{transform:rotate(1.4deg)}}

.px-scene .steam{animation:px-steam 2.1s steps(5,end) infinite}
@keyframes px-steam{0%{transform:translate(0,0);opacity:0}30%{opacity:.7}100%{transform:translate(2px,-12px);opacity:0}}

.px-scene .flicker{animation:px-flicker 2.4s steps(1,end) infinite}
@keyframes px-flicker{0%,100%{opacity:1}40%{opacity:.15}60%{opacity:.8}80%{opacity:.2}}

.px-scene .glow{animation:px-glow 4s steps(4,end) infinite alternate}
@keyframes px-glow{from{opacity:.85}to{opacity:1}}

.px-scene .popin{transform-box:fill-box;transform-origin:50% 100%;animation:px-pop .5s .2s both steps(1,end)}
@keyframes px-pop{
  0%{transform:scale(.3);opacity:0}
  30%{transform:scale(.7);opacity:1}
  60%{transform:scale(1.15)}
  100%{transform:scale(1)}
}

.px-scene .squash{transform-box:fill-box;transform-origin:50% 100%;animation:px-squash .7s steps(1,end)}
@keyframes px-squash{
  0%{transform:scale(1,1)}
  12%{transform:scale(1.16,.8)}
  30%{transform:scale(.9,1.14)}
  50%{transform:scale(1.07,.94)}
  70%{transform:scale(.97,1.04)}
  100%{transform:scale(1,1)}
}

.px-fade{animation:px-fadein 1.8s steps(8,end) forwards}
@keyframes px-fadein{from{opacity:1}to{opacity:0}}

.pxbox{--n:4px;clip-path:polygon(0 var(--n),var(--n) var(--n),var(--n) 0,calc(100% - var(--n)) 0,calc(100% - var(--n)) var(--n),100% var(--n),100% calc(100% - var(--n)),calc(100% - var(--n)) calc(100% - var(--n)),calc(100% - var(--n)) 100%,var(--n) 100%,var(--n) calc(100% - var(--n)),0 calc(100% - var(--n)))}

@media (prefers-reduced-motion:reduce){
  .px-scene *,.px-fade{animation:none !important}
  .px-fade{opacity:0}
}
`;

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function OnboardingSurvey({
  questions = [],
  onComplete,
  onSkip,
  onLogout,
}) {
  const [answers, setAnswers] = useState(() => buildInitialAnswers(questions));
  const [currentStep, setCurrentStep] = useState(0);
  const [answered, setAnswered] = useState(0); // jumlah pertanyaan yang sudah dijawab
  const [showPanel, setShowPanel] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const jarRef = useRef(null);
  const prevLayers = useRef(0);
  const finishTimer = useRef(null);

  const totalSteps = questions.length;
  const currentQuestion = questions[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  // 0 = kosong, 1 = kerikil, 2 = rumput, 3 = tanaman
  const layers = Math.round((answered / totalSteps) * 3);

  // Intro: lihat counter dulu, baru pertanyaan muncul di kanan
  useEffect(() => {
    const t = setTimeout(() => setShowPanel(true), 1900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => () => clearTimeout(finishTimer.current), []);

  // Squash tiap ada lapisan baru
  useEffect(() => {
    const el = jarRef.current;
    if (el && layers > prevLayers.current) {
      el.classList.remove("squash");
      void el.getBoundingClientRect(); // restart animasi
      el.classList.add("squash");
    }
    prevLayers.current = layers;
  }, [layers]);

  function handleSingleChange(questionId, value) {
    setAnswers((current) => ({ ...current, [questionId]: value }));
  }

  function handleMultipleChange(questionId, value) {
    setAnswers((current) => {
      const selected = current[questionId] || [];
      return {
        ...current,
        [questionId]: selected.includes(value)
          ? selected.filter((item) => item !== value)
          : [...selected, value],
      };
    });
  }

  function handleNext() {
    if (finishing) return;
    setAnswered((a) => Math.max(a, currentStep + 1));
    setSubmitError("");

    if (!isLastStep) {
      setCurrentStep((current) => current + 1);
    } else {
      setFinishing(true);
      finishTimer.current = setTimeout(async () => {
        try {
          await onComplete(answers);
        } catch (err) {
          setSubmitError(err.message || "Unable to save preferences.");
          setFinishing(false);
        }
      }, 1700);
    }
  }

  function handleBack() {
    if (!isFirstStep && !finishing) setCurrentStep((current) => current - 1);
  }

  function handleOptionClick(option) {
    if (isMultipleQuestion(currentQuestion)) {
      handleMultipleChange(currentQuestion.id, option.value);
    } else {
      handleSingleChange(currentQuestion.id, option.value);
    }
  }

  function isOptionSelected(option) {
    const answer = answers[currentQuestion.id];
    if (isMultipleQuestion(currentQuestion)) return (answer || []).includes(option.value);
    return answer === option.value;
  }

  if (!currentQuestion) return null;

  return (
    <main className="fixed inset-0 z-[10000] overflow-y-auto bg-[#0b130e] text-[#edf1e8]">
      <style>{CSS}</style>

      <div className="relative flex min-h-full flex-col lg:block lg:h-full">
        {/* Scene */}
        <div className="relative h-[42vh] w-full shrink-0 lg:absolute lg:inset-0 lg:h-full">
          <Scene layers={layers} jarRef={jarRef} />

          {/* vignette: gelap di pinggir, terang di sekitar terrarium */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 32% 58%, transparent 28%, rgba(5,10,7,.7) 100%)",
            }}
          />
          {/* fade-in dari gelap */}
          <div className="px-fade pointer-events-none absolute inset-0 bg-[#050a07]" />
        </div>

        {/* Panel pertanyaan */}
        <div className="relative z-10 flex flex-1 items-start px-4 pb-8 pt-4 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-[5%] lg:w-[min(460px,38vw)] lg:items-center lg:p-0">
          <div
            className={`w-full transition-all duration-700 ease-out lg:pointer-events-auto ${
              showPanel && !finishing
                ? "translate-x-0 opacity-100"
                : "pointer-events-none translate-x-8 opacity-0"
            }`}
            style={{ transitionTimingFunction: "steps(6, end)" }}
          >
            <section className="pxbox bg-[#a8bd96] p-1">
              <div className="pxbox bg-[#26372c] p-5 sm:p-7">
                <header>
                  <p
                    className="text-[10px] leading-relaxed text-[#a8bd96]"
                    style={{ fontFamily: PIXEL_FONT }}
                  >
                    Setting Your Preferences
                  </p>
                </header>

                {/* Progress: blok pixel */}
                <div className="mt-5 flex items-center justify-between gap-3">
                  <div
                    className="flex flex-1 gap-1"
                    role="progressbar"
                    aria-valuenow={currentStep + 1}
                    aria-valuemin={1}
                    aria-valuemax={totalSteps}
                    aria-label="Onboarding progress"
                  >
                    {Array.from({ length: totalSteps }, (_, i) => (
                      <span
                        key={i}
                        className={`h-2 flex-1 transition-colors duration-300 ${
                          i <= currentStep ? "bg-[#a8c58d]" : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-white/50">
                    {currentStep + 1} of {totalSteps}
                  </span>
                </div>

                {/* Pertanyaan */}
                <div key={currentQuestion.id} className="mt-7 animate-in fade-in slide-in-from-right-3 duration-300">
                  <h2
                    className="text-[11px] leading-[1.8] text-[#edf1e8]"
                    style={{ fontFamily: PIXEL_FONT }}
                  >
                    {currentQuestion.title}
                  </h2>

                  <p className="mt-3 text-sm text-white/55">{currentQuestion.description}</p>

                  <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {currentQuestion.options.map((option) => {
                      const selected = isOptionSelected(option);
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => handleOptionClick(option)}
                          aria-pressed={selected}
                          className={`pxbox [--n:3px] p-[2px] text-left outline-none transition-colors focus-visible:bg-white ${
                            selected ? "bg-[#a8c58d]" : "bg-[#4a6152] hover:bg-[#6f8461]"
                          }`}
                        >
                          <span
                            className={`pxbox [--n:2px] flex min-h-[52px] items-center px-3 py-2 text-sm ${
                              selected ? "bg-[#33503c] text-white" : "bg-[#2d4035] text-white/70"
                            }`}
                          >
                            <span
                              className={`mr-3 flex h-4 w-4 shrink-0 items-center justify-center text-[10px] ${
                                selected
                                  ? "bg-[#a8c58d] text-[#26372c]"
                                  : "border-2 border-white/30 text-transparent"
                              }`}
                            >
                              {selected ? "✓" : ""}
                            </span>
                            {option.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {isMultipleQuestion(currentQuestion) && (
                    <p className="mt-3 text-xs text-white/40">You can choose more than one.</p>
                  )}
                </div>

                {/* Navigasi */}
                <footer className="mt-7 border-t-2 border-white/10 pt-5">
                  {submitError && (
                    <p role="alert" className="mb-4 text-sm text-red-300">
                      {submitError}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {!isFirstStep ? (
                        <button
                          type="button"
                          onClick={handleBack}
                          className="px-2 py-3 text-xs text-white/60 transition hover:text-white"
                          style={{ fontFamily: PIXEL_FONT }}
                        >
                          ← Back
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={onSkip}
                          className="px-2 py-3 text-xs text-white/50 transition hover:text-white"
                          style={{ fontFamily: PIXEL_FONT }}
                        >
                          Maybe later
                        </button>
                      )}

                      {onLogout && (
                        <button
                          type="button"
                          onClick={onLogout}
                          className="px-2 py-3 text-xs text-white/40 transition hover:text-white"
                          style={{ fontFamily: PIXEL_FONT }}
                        >
                          Log out
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="pxbox [--n:3px] bg-[#a8c58d] px-6 py-3 text-[11px] text-[#26372c] transition hover:bg-[#bed5a6] active:translate-y-[2px]"
                      style={{ fontFamily: PIXEL_FONT }}
                    >
                      {isLastStep ? "Let's begin" : "Continue →"}
                    </button>
                  </div>
                </footer>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
