"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { useBrandPalette } from "@/lib/brand-palette";
import { useLanguage } from "@/lib/language";
import { getCopy } from "@/lib/site-copy";
import { cn } from "@/lib/utils";

interface ProblemCardSpec {
  id: string;
  num: string;
  text: string;
  posClass: string;
  enterStart: number;
  enterEnd: number;
  parallaxY: number;
  rotStart: number;
  rotEnd: number;
}

const SIDE_PROBLEM_CARDS: ProblemCardSpec[] = [
  {
    id: "manual-work",
    num: "01",
    text: "Manual Work?",
    posClass: "top-[14%] left-[3%]",
    enterStart: 0.54,
    enterEnd: 0.67,
    parallaxY: -28,
    rotStart: -3,
    rotEnd: 1.5,
  },
  {
    id: "poor-ui",
    num: "02",
    text: "Poor UI/UX?",
    posClass: "top-[34%] left-[2%]",
    enterStart: 0.57,
    enterEnd: 0.70,
    parallaxY: -36,
    rotStart: 2.5,
    rotEnd: -1.5,
  },
  {
    id: "slow-website",
    num: "03",
    text: "Slow Website?",
    posClass: "top-[55%] left-[3.5%]",
    enterStart: 0.60,
    enterEnd: 0.73,
    parallaxY: -44,
    rotStart: -2,
    rotEnd: 1,
  },
  {
    id: "data-chaos",
    num: "04",
    text: "Data Chaos?",
    posClass: "bottom-[7%] left-[2.5%]",
    enterStart: 0.63,
    enterEnd: 0.76,
    parallaxY: -50,
    rotStart: 3,
    rotEnd: -1.5,
  },
  {
    id: "low-traffic",
    num: "05",
    text: "Low Traffic?",
    posClass: "top-[14%] right-[3%]",
    enterStart: 0.55,
    enterEnd: 0.68,
    parallaxY: -30,
    rotStart: 3,
    rotEnd: -1.5,
  },
  {
    id: "lost-leads",
    num: "06",
    text: "Lost Leads?",
    posClass: "top-[34%] right-[2%]",
    enterStart: 0.58,
    enterEnd: 0.71,
    parallaxY: -38,
    rotStart: -2.5,
    rotEnd: 1.5,
  },
  {
    id: "high-costs",
    num: "07",
    text: "High Costs?",
    posClass: "top-[55%] right-[3.5%]",
    enterStart: 0.61,
    enterEnd: 0.74,
    parallaxY: -46,
    rotStart: 2,
    rotEnd: -1,
  },
  {
    id: "poor-reach",
    num: "08",
    text: "Poor Reach?",
    posClass: "bottom-[7%] right-[2.5%]",
    enterStart: 0.64,
    enterEnd: 0.77,
    parallaxY: -52,
    rotStart: -3,
    rotEnd: 1.5,
  },
];

// Physical dimensions of the 3D MacBook Pro chassis (in virtual studio pixels)
const LID_W = 520;
const LID_H = 336;
const LID_T = 10;
const LID_OPEN_BACK_DEG = 26; // Open 116 deg relative to flat desk (90 + 26)
const LID_HALF_H = LID_H / 2;
const LID_CENTER_OFFSET_Y =
  LID_HALF_H * Math.cos((LID_OPEN_BACK_DEG * Math.PI) / 180);
const LID_CENTER_OFFSET_Z =
  LID_HALF_H * Math.sin((LID_OPEN_BACK_DEG * Math.PI) / 180);

const BASE_W = 520;
const BASE_D = 350;
const BASE_T = 18;

interface KeySpec {
  id: string;
  flex: number;
  label?: string;
  isPower?: boolean;
  isArrowCluster?: boolean;
}

const KEY_ROWS: KeySpec[][] = [
  [
    { id: "esc", flex: 1.55, label: "esc" },
    ...Array.from({ length: 12 }, (_, i) => ({
      id: `f-${i + 1}`,
      flex: 1,
      label: `F${i + 1}`,
    })),
    { id: "pwr", flex: 1.15, isPower: true },
  ],
  [
    ...Array.from({ length: 13 }, (_, i) => ({
      id: `n-${i}`,
      flex: 1,
    })),
    { id: "del", flex: 1.7 },
  ],
  [
    { id: "tab", flex: 1.6 },
    ...Array.from({ length: 12 }, (_, i) => ({
      id: `q-${i}`,
      flex: 1,
    })),
    { id: "bs", flex: 1.1 },
  ],
  [
    { id: "caps", flex: 1.85 },
    ...Array.from({ length: 11 }, (_, i) => ({
      id: `a-${i}`,
      flex: 1,
    })),
    { id: "ret", flex: 1.9 },
  ],
  [
    { id: "lshift", flex: 2.35 },
    ...Array.from({ length: 10 }, (_, i) => ({
      id: `z-${i}`,
      flex: 1,
    })),
    { id: "rshift", flex: 2.4 },
  ],
  [
    { id: "fn", flex: 1.05 },
    { id: "ctrl", flex: 1.05 },
    { id: "opt1", flex: 1.05 },
    { id: "cmd1", flex: 1.3 },
    { id: "space", flex: 5.5 },
    { id: "cmd2", flex: 1.3 },
    { id: "opt2", flex: 1.05 },
    { id: "left", flex: 0.95 },
    { id: "updown", flex: 0.95, isArrowCluster: true },
    { id: "right", flex: 0.95 },
  ],
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(e0: number, e1: number, x: number) {
  const t = clamp01((x - e0) / Math.max(0.0001, e1 - e0));
  return t * t * (3 - 2 * t);
}

function cubicBezier(p0: number, p1: number, p2: number, p3: number, t: number) {
  const u = 1 - t;
  return (
    u * u * u * p0 +
    3 * u * u * t * p1 +
    3 * u * t * t * p2 +
    t * t * t * p3
  );
}

function buildJaggedCoastPath(): string {
  const pts: string[] = [];
  const steps = 160;
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * 100;
    const n1 = Math.sin(i * 0.42 + 0.7) * 2.1;
    const n2 = Math.cos(i * 1.15 - 0.3) * 1.35;
    const n3 = Math.sin(i * 2.9 + 1.4) * 0.78;
    const n4 = Math.cos(i * 6.3 + 2.1) * 0.38;
    const spike = Math.sin(i * 11.7) * 0.22;
    const y = 7.5 + n1 + n2 + n3 + n4 + spike;
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  pts.push("L 100 125 L 0 125 Z");
  return pts.join(" ");
}

function MacBookKeyboardDeck() {
  return (
    <div
      style={{
        width: BASE_W,
        height: BASE_D,
        left: -BASE_W / 2,
        top: 0,
        backfaceVisibility: "hidden",
      }}
      className="absolute overflow-hidden rounded-b-[18px] border border-black/25 bg-gradient-to-b from-[#C7CCD6] via-[#D6DAE2] to-[#B7BDC8] shadow-[inset_0_2px_4px_rgba(255,255,255,0.55),inset_0_-2px_6px_rgba(0,0,0,0.2)]"
    >
      {/* Screen-cast warm light reflection over the rear deck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[185px] bg-gradient-to-b from-white/45 via-white/15 to-transparent"
      />

      {/* Keyboard Row + Left/Right Speaker Grilles */}
      <div className="relative mx-auto mt-[18px] flex h-[176px] w-[476px] items-stretch justify-between gap-2.5">
        {/* Left Speaker Grille */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(24,26,32,0.75) 0.85px, transparent 1px)",
            backgroundSize: "4.5px 4.5px",
          }}
          className="w-[24px] shrink-0 rounded-[4px] opacity-60"
        />

        {/* Recessed Black Keyboard Well */}
        <div className="flex flex-1 flex-col justify-between gap-[3.5px] rounded-[8px] border border-black/45 bg-[#121419] p-[5px] shadow-[inset_0_2px_5px_rgba(0,0,0,0.8)]">
          {KEY_ROWS.map((row, rIdx) => (
            <div key={rIdx} className="flex flex-1 gap-[3.5px]">
              {row.map((key) =>
                key.isArrowCluster ? (
                  <div
                    key={key.id}
                    style={{ flex: key.flex }}
                    className="flex flex-col gap-[2px]"
                  >
                    <div className="flex-1 rounded-[2px] border border-white/10 bg-gradient-to-b from-[#2A2D36] to-[#1A1C23] shadow-[0_1px_0_#07080A]" />
                    <div className="flex-1 rounded-[2px] border border-white/10 bg-gradient-to-b from-[#2A2D36] to-[#1A1C23] shadow-[0_1px_0_#07080A]" />
                  </div>
                ) : (
                  <div
                    key={key.id}
                    style={{ flex: key.flex }}
                    className="relative flex items-center justify-center rounded-[3px] border border-white/[0.08] bg-gradient-to-b from-[#2C303A] via-[#22252E] to-[#181A20] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1.5px_0_#08090C]"
                  >
                    {key.isPower && (
                      <span className="h-[11px] w-[11px] rounded-full border border-white/25 bg-[#15171D]" />
                    )}
                  </div>
                )
              )}
            </div>
          ))}
        </div>

        {/* Right Speaker Grille */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(24,26,32,0.75) 0.85px, transparent 1px)",
            backgroundSize: "4.5px 4.5px",
          }}
          className="w-[24px] shrink-0 rounded-[4px] opacity-60"
        />
      </div>

      {/* Force Touch Glass Trackpad */}
      <div className="relative mx-auto mt-[14px] h-[116px] w-[204px] rounded-[9px] border border-black/25 bg-gradient-to-b from-[#C2C7D1] to-[#B0B6C1] shadow-[inset_0_1px_2px_rgba(0,0,0,0.16),0_1px_0_rgba(255,255,255,0.5)]">
        <div className="pointer-events-none absolute inset-[2px] rounded-[7px] bg-gradient-to-tr from-transparent via-white/20 to-transparent" />
      </div>

      {/* Subtle Front Lip Palmrest Seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />
    </div>
  );
}

function MacBook3DModel({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div
      style={{
        transformStyle: "preserve-3d",
        transform: `translate3d(0px, ${LID_CENTER_OFFSET_Y.toFixed(2)}px, ${LID_CENTER_OFFSET_Z.toFixed(2)}px)`,
      }}
      className="relative h-0 w-0"
    >
      {/* LOWER UNIBODY BASE + STUDIO DESK PLANE (horizontal in desk space: rotateX(90deg)) */}
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateX(90deg)",
        }}
        className="absolute top-0 left-0 h-0 w-0"
      >
        {/* Seamless Minimalist Studio Desk Surface (soft infinity gradient with zero sharp edge) */}
        {!compact && (
          <div
            aria-hidden="true"
            style={{
              width: 2400,
              height: 1800,
              left: -1200,
              top: -620,
              transform: "translateZ(-19px)",
              background:
                "radial-gradient(ellipse 46% 42% at 50% 44%, rgba(206,200,189,0.75) 0%, rgba(214,209,199,0.34) 48%, rgba(221,216,207,0) 76%)",
            }}
            className="pointer-events-none absolute"
          />
        )}

        {/* Ambient Contact Shadow Under MacBook Chassis */}
        <div
          aria-hidden="true"
          style={{
            width: BASE_W + 64,
            height: BASE_D + 56,
            left: -(BASE_W + 64) / 2,
            top: -24,
            transform: "translateZ(-18.5px)",
          }}
          className="pointer-events-none absolute rounded-[28px] bg-[#14171F]/28 blur-[20px]"
        />

        {/* Top Keyboard Deck (z = 0) */}
        <MacBookKeyboardDeck />

        {/* Underside Base Plate (z = -18px) */}
        <div
          style={{
            width: BASE_W,
            height: BASE_D,
            left: -BASE_W / 2,
            top: 0,
            transform: `translateZ(-${BASE_T}px) rotateY(180deg)`,
            backfaceVisibility: "hidden",
          }}
          className="absolute rounded-b-[18px] bg-[#8D94A1]"
        />

        {/* Front Anodized Aluminum Edge Wall with Ergonomic Thumb Cutout */}
        <div
          style={{
            width: BASE_W,
            height: BASE_T,
            left: -BASE_W / 2,
            top: BASE_D - BASE_T / 2,
            transform: `translateZ(-${BASE_T / 2}px) rotateX(-90deg)`,
          }}
          className="absolute flex items-start justify-center rounded-b-[6px] border-t border-white/40 bg-gradient-to-b from-[#CED3DC] via-[#B4BBC6] to-[#8C93A0] shadow-[inset_0_-2px_4px_rgba(0,0,0,0.22)]"
        >
          {/* MacBook Front Thumb Notch */}
          <div className="mt-0 h-[6px] w-[96px] rounded-b-[6px] border-x border-b border-black/25 bg-[#6E7480] shadow-inner" />
        </div>

        {/* Rear Hinge Wall */}
        <div
          style={{
            width: BASE_W,
            height: BASE_T,
            left: -BASE_W / 2,
            top: -BASE_T / 2,
            transform: `translateZ(-${BASE_T / 2}px) rotateX(90deg)`,
          }}
          className="absolute bg-[#1A1C22]"
        />

        {/* Left Side Extruded Aluminum Wall + MagSafe & Thunderbolt Ports */}
        <div
          style={{
            width: BASE_T,
            height: BASE_D,
            left: -BASE_W / 2 - BASE_T / 2,
            top: 0,
            transform: `translateZ(-${BASE_T / 2}px) rotateY(-90deg)`,
          }}
          className="absolute flex flex-col items-center gap-3.5 border-x border-white/30 bg-gradient-to-r from-[#8A919E] via-[#C6CBD5] to-[#AFB6C2] pt-8"
        >
          {/* MagSafe 3 */}
          <div className="h-[14px] w-[6px] rounded-[2px] border border-black/35 bg-[#2A2D34]" />
          {/* USB-C / Thunderbolt 1 */}
          <div className="h-[14px] w-[5px] rounded-full bg-[#15171B] ring-1 ring-black/20" />
          {/* USB-C / Thunderbolt 2 */}
          <div className="h-[14px] w-[5px] rounded-full bg-[#15171B] ring-1 ring-black/20" />
          {/* 3.5mm Audio Jack */}
          <div className="h-[5px] w-[5px] rounded-full bg-[#15171B]" />
        </div>

        {/* Right Side Extruded Aluminum Wall + HDMI / USB-C / SDXC */}
        <div
          style={{
            width: BASE_T,
            height: BASE_D,
            left: BASE_W / 2 - BASE_T / 2,
            top: 0,
            transform: `translateZ(-${BASE_T / 2}px) rotateY(90deg)`,
          }}
          className="absolute flex flex-col items-center gap-4 border-x border-white/30 bg-gradient-to-l from-[#8A919E] via-[#C6CBD5] to-[#AFB6C2] pt-8"
        >
          {/* SDXC Slot */}
          <div className="h-[22px] w-[4px] rounded-[1px] bg-[#17191E]" />
          {/* HDMI Port */}
          <div className="h-[16px] w-[6px] rounded-[2px] bg-[#14161B]" />
          {/* USB-C / Thunderbolt */}
          <div className="h-[14px] w-[5px] rounded-full bg-[#15171B]" />
        </div>
      </div>

      {/* Black Clutch Hinge Barrel Spanning Base & Display Lid */}
      <div
        style={{
          width: LID_W - 60,
          height: 12,
          left: -(LID_W - 60) / 2,
          top: -6,
          transform: "translateZ(-4px)",
        }}
        className="pointer-events-none absolute rounded-full bg-gradient-to-b from-[#2A2D34] via-[#111318] to-[#08090C] shadow-md"
      />

      {/* UPPER DISPLAY LID ASSEMBLY (tilted back +26 deg relative to vertical; base is +90 deg) */}
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${LID_OPEN_BACK_DEG}deg)`,
        }}
        className="absolute top-0 left-0 h-0 w-0"
      >
        {/* Display Front Bezel & Active Retina Screen (faces +Z cleanly) */}
        <div
          style={{
            width: LID_W,
            height: LID_H,
            left: -LID_W / 2,
            top: -LID_H,
            transform: "translateZ(0px)",
            backfaceVisibility: "hidden",
          }}
          className="absolute flex flex-col rounded-t-[16px] rounded-b-[6px] bg-[#0B0C10] p-[9px] pb-[7px] ring-1 ring-[#C9CED8]/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16),0_0_45px_rgba(255,255,255,0.14)]"
        >
          {/* Active White Retina LCD Surface */}
          <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-[8px] bg-gradient-to-b from-[#FFFEFA] via-[#FBF8F1] to-[#F1ECE1] shadow-[inset_0_0_24px_rgba(0,0,0,0.06)]">
            {/* Authentic MacBook Pro Camera Notch */}
            <div className="pointer-events-none absolute top-0 left-1/2 z-20 flex h-[13px] w-[76px] -translate-x-1/2 items-center justify-center rounded-b-[7px] bg-[#0B0C10]">
              <span className="h-[4px] w-[4px] rounded-full border border-[#2C3E66] bg-[#101829]" />
            </div>

            {/* Subtle Glass Studio Reflection Sweep */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-1/2 -left-1/4 h-[190%] w-[70%] rotate-[22deg] bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />

            {/* Continuously Jumping Black "Come IN!!" Native On The Retina Display */}
            <motion.div
              animate={{
                y: [4, -10, 4, -4, 4],
                scaleX: [1, 0.97, 1.04, 0.99, 1],
                scaleY: [1, 1.04, 0.94, 1.01, 1],
              }}
              transition={{
                duration: 1.25,
                repeat: Infinity,
                repeatDelay: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 flex flex-col items-center justify-center pt-2 text-center select-none"
            >
              <span className="font-editorial text-[64px] leading-[0.86] font-bold tracking-tight text-[#111215] italic">
                Come
              </span>
              <span className="mt-1 font-display text-[90px] leading-[0.84] font-black tracking-wide text-[#07080A] uppercase">
                IN!!
              </span>
            </motion.div>
          </div>

          {/* Dark Display Chin Company Wordmark */}
          <span className="mt-[5px] text-center font-mono text-[7.5px] font-semibold tracking-[0.28em] text-white/90 uppercase select-none">
            Matrix Web Infotech
          </span>
        </div>

        {/* Lid Back Aluminum Unibody Shell (z = -10px) */}
        <div
          style={{
            width: LID_W,
            height: LID_H,
            left: -LID_W / 2,
            top: -LID_H,
            transform: `translateZ(-${LID_T}px) rotateY(180deg)`,
            backfaceVisibility: "hidden",
          }}
          className="absolute flex items-center justify-center rounded-t-[16px] rounded-b-[6px] border border-white/40 bg-gradient-to-br from-[#D7DCE4] via-[#B8BFC9] to-[#9AA2AF]"
        >
          <div className="h-9 w-9 rounded-full border border-black/10 bg-black/[0.06]" />
        </div>

        {/* Lid Top Aluminum Thickness Edge */}
        <div
          style={{
            width: LID_W,
            height: LID_T,
            left: -LID_W / 2,
            top: -LID_H - LID_T / 2,
            transform: `translateZ(-${LID_T / 2}px) rotateX(90deg)`,
          }}
          className="absolute rounded-t-[6px] bg-gradient-to-r from-[#A5ACB9] via-[#E1E5EC] to-[#A5ACB9]"
        />

        {/* Lid Left Aluminum Thickness Edge */}
        <div
          style={{
            width: LID_T,
            height: LID_H,
            left: -LID_W / 2 - LID_T / 2,
            top: -LID_H,
            transform: `translateZ(-${LID_T / 2}px) rotateY(-90deg)`,
          }}
          className="absolute rounded-tl-[8px] bg-gradient-to-b from-[#D2D7E0] via-[#B7BEC9] to-[#99A0AD]"
        />

        {/* Lid Right Aluminum Thickness Edge */}
        <div
          style={{
            width: LID_T,
            height: LID_H,
            left: LID_W / 2 - LID_T / 2,
            top: -LID_H,
            transform: `translateZ(-${LID_T / 2}px) rotateY(90deg)`,
          }}
          className="absolute rounded-tr-[8px] bg-gradient-to-b from-[#D2D7E0] via-[#B7BEC9] to-[#99A0AD]"
        />

        {/* Lid Bottom Edge */}
        <div
          style={{
            width: LID_W,
            height: LID_T,
            left: -LID_W / 2,
            top: -LID_T / 2,
            transform: `translateZ(-${LID_T / 2}px) rotateX(-90deg)`,
          }}
          className="absolute bg-[#252830]"
        />
      </div>
    </div>
  );
}

export function LaptopZoomShowcase({
  enabled = true,
}: {
  enabled?: boolean;
}) {
  const { mode } = useBrandPalette();
  const { lang } = useLanguage();
  const hero = getCopy(lang).laptopHero;
  const isMono = mode === "mono";

  const trackRef = useRef<HTMLDivElement | null>(null);
  const deskLayerRef = useRef<HTMLDivElement | null>(null);
  const zoomWrapRef = useRef<HTMLDivElement | null>(null);
  const cameraRigRef = useRef<HTMLDivElement | null>(null);
  const insideDarkRef = useRef<HTMLDivElement | null>(null);
  const problemsRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
  const wipeSvgRef = useRef<SVGSVGElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const signRightRef = useRef<HTMLDivElement | null>(null);
  const signBoxRef = useRef<HTMLDivElement | null>(null);
  const signLeftRef = useRef<HTMLDivElement | null>(null);

  const [viewportFit, setViewportFit] = useState(1);

  const jaggedPath = useMemo(() => buildJaggedCoastPath(), []);
  const accentHex = isMono ? "#3B82F6" : mode === "logo" ? "#F9AB19" : "#218EFF";

  useEffect(() => {
    const syncFit = () => {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 760;
      const next = Math.max(0.72, Math.min(1.36, Math.min(vw / 1180, vh / 720)));
      setViewportFit(next);
    };
    syncFit();
    window.addEventListener("resize", syncFit, { passive: true });
    return () => window.removeEventListener("resize", syncFit);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();
    let targetMx = 0;
    let targetMy = 0;
    let activeMx = 0;
    let activeMy = 0;
    let scrollDirty = true;

    const applyScene = (dt: number) => {
      rafId = 0;
      if (window.innerWidth < 1024 || prefersReduced) return;

      const damp = 1 - Math.exp(-dt * 10.5);
      activeMx += (targetMx - activeMx) * damp;
      activeMy += (targetMy - activeMy) * damp;

      const mxDiff = Math.abs(targetMx - activeMx);
      const myDiff = Math.abs(targetMy - activeMy);
      if (mxDiff < 0.0008) activeMx = targetMx;
      if (myDiff < 0.0008) activeMy = targetMy;

      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const maxScroll = Math.max(1, rect.height - vh);
      const p = clamp01(-rect.top / maxScroll);

      // 1A. Curved 3D Flight Path (bottom-left -> curve right -> climb OVER keyboard -> square dead-on front of screen)
      // At u = 1 (p = 0.25): yaw = 0, roll = 0, pitch = -LID_OPEN_BACK_DEG (-26deg), so screen sits 100% straight & centered.
      const u = smoothstep(0.005, 0.25, p);

      // Cursor look-at weight stays 100% active at hero rest and fades smoothly to 0 as laptop squares straight ahead
      const cursorWeight = 1 - smoothstep(0.16, 0.245, p);

      const panX = cubicBezier(54, -68, 22, 0, u) + activeMx * 16 * cursorWeight;
      const panY = cubicBezier(-34, -56, 84, 0, u) + activeMy * 10 * cursorWeight;
      const panZ = cubicBezier(-225, -45, 130, 195, u);

      const camYaw = cubicBezier(-24, 11, -2, 0, u) + activeMx * 13.5 * cursorWeight;
      const camPitch =
        cubicBezier(-35, -37, -30, -LID_OPEN_BACK_DEG, u) -
        activeMy * 8.5 * cursorWeight;
      const camRoll = cubicBezier(-4.5, 3.2, -0.5, 0, u) + activeMx * 1.8 * cursorWeight;

      // 1B. Straight Push Into Glowing "Come IN!!" Screen once squared head-on (p: 0.25 -> 0.37)
      const plungeT = smoothstep(0.245, 0.375, p);
      const plungeScale = 1 + Math.pow(plungeT, 1.38) * 4.4;
      const deskFadeOut = 1 - smoothstep(0.32, 0.385, p);

      if (cameraRigRef.current) {
        cameraRigRef.current.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, ${panZ.toFixed(1)}px) rotateZ(${camRoll.toFixed(2)}deg) rotateY(${camYaw.toFixed(2)}deg) rotateX(${camPitch.toFixed(2)}deg)`;
      }
      if (zoomWrapRef.current) {
        zoomWrapRef.current.style.transform = `scale(${(viewportFit * plungeScale).toFixed(4)})`;
      }
      if (deskLayerRef.current) {
        deskLayerRef.current.style.opacity = String(deskFadeOut);
        deskLayerRef.current.style.pointerEvents = p > 0.36 ? "none" : "auto";
      }

      if (scrollDirty) {
        // 2. Smooth dim into dark interior inside monitor (p: 0.30 -> 0.39)
        const stageIn = smoothstep(0.30, 0.385, p);
        if (insideDarkRef.current) {
          insideDarkRef.current.style.opacity = String(stageIn);
          insideDarkRef.current.style.pointerEvents = p > 0.33 ? "auto" : "none";
        }

        // 3. "PROBLEMS??" rises out of dark interior: brightness(0% -> 100%) + +ve Z axis
        const probT = smoothstep(0.36, 0.54, p);
        const brightnessPct = probT * 100;
        const zDepth = -460 + probT * 460;
        const probAlpha = smoothstep(0.02, 0.35, probT);

        if (problemsRef.current) {
          problemsRef.current.style.opacity = String(probAlpha);
          problemsRef.current.style.filter = `brightness(${brightnessPct.toFixed(1)}%)`;
          problemsRef.current.style.transform = `translate3d(0, 0, ${zDepth.toFixed(1)}px)`;
        }
        if (eyebrowRef.current) {
          eyebrowRef.current.style.opacity = String(smoothstep(0.43, 0.56, p));
        }

        // 4. Route-66 Bottom-Up Fractal Map Wipe + Inverted Contrast Split (p: 0.54 -> 0.76)
        const wipeT = smoothstep(0.54, 0.76, p);
        const wipeY = 104 - wipeT * 124;
        if (wipeSvgRef.current) {
          wipeSvgRef.current.style.transform = `translate3d(0, ${wipeY.toFixed(2)}%, 0)`;
        }

        // 5. 8 Side Problem Divs
        SIDE_PROBLEM_CARDS.forEach((card, idx) => {
          const el = cardRefs.current[idx];
          if (!el) return;
          const enter = smoothstep(card.enterStart, card.enterEnd, p);
          const driftT = smoothstep(card.enterStart, 1.0, p);
          const yOff = (1 - enter) * 140 + driftT * card.parallaxY;
          const rot = card.rotStart + (card.rotEnd - card.rotStart) * driftT;
          const sc = 0.88 + enter * 0.12;
          el.style.opacity = String(enter);
          el.style.transform = `translate3d(0, ${yOff.toFixed(1)}px, 0) scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
        });

        // 6. 3 Staggered Yellow "Take a breath / We've got you" Signs
        if (signRightRef.current) {
          const tRight = smoothstep(0.50, 0.90, p);
          const yPx = 460 - tRight * 1020;
          const rot = 20 - tRight * 34;
          const alpha = smoothstep(0.50, 0.56, p) * (1 - smoothstep(0.86, 0.92, p));
          signRightRef.current.style.opacity = String(alpha);
          signRightRef.current.style.transform = `translate3d(0, ${yPx.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        }

        if (signBoxRef.current) {
          const riseT = smoothstep(0.64, 0.86, p);
          const exitT = smoothstep(0.86, 1.0, p);
          const enterAlpha = smoothstep(0.63, 0.69, p);

          const yPx = 540 - riseT * 555 - exitT * 520;
          const rotDeg = 14 - riseT * 18 - exitT * 8;
          const sc = 0.78 + riseT * 0.30 - exitT * 0.08;

          signBoxRef.current.style.opacity = String(enterAlpha);
          signBoxRef.current.style.transform = `translate3d(0, ${yPx.toFixed(1)}px, 0) rotate(${rotDeg.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        }

        if (signLeftRef.current) {
          const tLeft = smoothstep(0.74, 1.0, p);
          const yPx = 440 - tLeft * 780;
          const rot = -12 - tLeft * 14;
          const alpha = smoothstep(0.74, 0.80, p);
          signLeftRef.current.style.opacity = String(alpha);
          signLeftRef.current.style.transform = `translate3d(0, ${yPx.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        }

        scrollDirty = false;
      }

      if (
        p < 0.36 &&
        (Math.abs(targetMx - activeMx) >= 0.0008 ||
          Math.abs(targetMy - activeMy) >= 0.0008)
      ) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      applyScene(dt);
    };

    const scheduleTick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      scrollDirty = true;
      scheduleTick();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (window.innerWidth < 1024 || prefersReduced) return;
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 760;
      targetMx = Math.max(-1, Math.min(1, (e.clientX / vw - 0.5) * 2));
      targetMy = Math.max(-1, Math.min(1, (e.clientY / vh - 0.5) * 2));
      scheduleTick();
    };

    const onPointerLeave = () => {
      targetMx = 0;
      targetMy = 0;
      scheduleTick();
    };

    applyScene(0.016);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [enabled, viewportFit]);

  return (
    <div
      ref={trackRef}
      className={cn(
        "relative w-full overflow-x-clip bg-[#06070B] text-white",
        enabled ? "lg:h-[490vh]" : ""
      )}
    >
      {/* Desktop Sticky Pinned Stage */}
      <div className="hidden lg:block lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden">
        {/* PHASE 1: True 3D Studio MacBook Pro + Curved Orbit Path into Jumping "Come IN!!" */}
        <div
          ref={deskLayerRef}
          className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden bg-[#DDD8CF]"
        >
          {/* Ambient Minimalist Studio Light Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 75% 65% at 50% 42%, #F1EFE9 0%, #DFDAD0 58%, #CDC7BC 100%)",
            }}
          />

          {/* Zoom Wrapper sits OUTSIDE perspective container so Chromium never flattens preserve-3d */}
          <div
            ref={zoomWrapRef}
            style={{ transform: `scale(${viewportFit})` }}
            className="relative flex h-full w-full items-center justify-center will-change-transform"
          >
            {/* 3D Perspective Viewport (strictly no overflow:hidden or opacity<1 here) */}
            <div
              style={{ perspective: "1200px", perspectiveOrigin: "50% 50%" }}
              className="relative flex h-full w-full items-center justify-center"
            >
              {/* Camera Orbit Rig */}
              <div
                ref={cameraRigRef}
                style={{
                  transformStyle: "preserve-3d",
                  transform:
                    "translate3d(54px, -34px, -225px) rotateZ(-4.5deg) rotateY(-24deg) rotateX(-35deg)",
                }}
                className="relative h-0 w-0 will-change-transform"
              >
                <MacBook3DModel />
              </div>
            </div>
          </div>
        </div>

        {/* PHASE 2 & 3: Inside Computer Screen -> Brightness/+Z "PROBLEMS??" + Route-66 Reveal */}
        <div
          ref={insideDarkRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden bg-[#06070B]"
        >
          <div className="isolate relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#06070B]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${accentHex}1A 0%, rgba(0,0,0,0) 60%)`,
              }}
            />

            <svg
              ref={wipeSvgRef}
              viewBox="0 0 100 120"
              preserveAspectRatio="none"
              style={{ transform: "translate3d(0, 104%, 0)" }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] h-[125%] w-full will-change-transform"
            >
              <path d={jaggedPath} fill="#EDE7D6" />
            </svg>

            <div
              style={{ perspective: "1100px", mixBlendMode: "difference" }}
              className="relative z-[5] flex max-w-4xl flex-col items-center justify-center px-6 text-center"
            >
              <div
                ref={eyebrowRef}
                style={{ opacity: 0 }}
                className="mb-4 font-mono text-xs font-bold tracking-[0.26em] text-[#FFFFFF] uppercase"
              >
                {hero.eyebrow}
              </div>

              <div
                ref={problemsRef}
                style={{
                  opacity: 0,
                  filter: "brightness(0%)",
                  transform: "translate3d(0, 0, -460px)",
                }}
                className="will-change-transform"
              >
                <h2 className="font-display text-[11vw] leading-[0.88] font-black tracking-tight text-[#FFFFFF] uppercase select-none lg:text-[8.5rem] xl:text-[10rem]">
                  {hero.mainHeadline}
                </h2>
              </div>
            </div>
          </div>

          {/* 8 Problem Cards */}
          <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
            {SIDE_PROBLEM_CARDS.map((card, idx) => (
              <div
                key={card.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{ opacity: 0 }}
                className={cn(
                  "absolute inline-flex max-w-[245px] items-start gap-2.5 rounded-2xl border border-white/15 bg-[#0B0E14] px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)] will-change-transform",
                  card.posClass
                )}
              >
                <span
                  className="mt-0.5 font-mono text-[11px] font-bold"
                  style={{ color: accentHex }}
                >
                  {card.num}
                </span>
                <span className="font-avant text-sm leading-snug font-bold text-white">
                  {hero.problems[idx] ?? card.text}
                </span>
              </div>
            ))}

            {/* 3 Staggered 3D Yellow Response Signs */}
            <div className="pointer-events-none absolute inset-0 z-40">
              <div className="absolute inset-y-0 right-[10%] flex items-center">
                <div
                  ref={signRightRef}
                  style={{ opacity: 0 }}
                  className="will-change-transform"
                >
                  <div className="relative max-w-[230px] rounded-[22px] border-[4px] border-[#FFF5AD] bg-gradient-to-b from-[#FFE347] via-[#FFD21F] to-[#F5B700] px-6 py-5 text-center shadow-[0_22px_50px_rgba(0,0,0,0.42),0_9px_0_#B38200]">
                    <div className="pointer-events-none absolute inset-2 rounded-[14px] border-2 border-black/80" />
                    <p className="relative font-display text-2xl leading-tight font-black tracking-wide text-[#0D0E11] uppercase">
                      {hero.rightSign}
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  ref={signBoxRef}
                  style={{ opacity: 0 }}
                  className="relative will-change-transform"
                >
                  <div className="relative max-w-xl rounded-[28px] border-[5px] border-[#FFF5AD] bg-gradient-to-b from-[#FFE347] via-[#FFD21F] to-[#F5B700] px-10 py-8 text-center shadow-[0_28px_70px_rgba(0,0,0,0.48),0_12px_0_#B38200] sm:px-14 sm:py-10">
                    <div className="pointer-events-none absolute inset-2.5 rounded-[18px] border-[2.5px] border-black/80" />
                    <h3 className="relative font-display text-5xl leading-none font-black tracking-wide text-[#0D0E11] uppercase sm:text-6xl xl:text-7xl">
                      {hero.centerSign}
                    </h3>
                    <p className="relative mt-3 font-mono text-[11px] font-bold tracking-wider text-black/85 uppercase">
                      {hero.centerSub}
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute inset-y-0 left-[10%] flex items-center">
                <div
                  ref={signLeftRef}
                  style={{ opacity: 0 }}
                  className="will-change-transform"
                >
                  <div className="relative max-w-[240px] rounded-[22px] border-[4px] border-[#FFF5AD] bg-gradient-to-b from-[#FFE347] via-[#FFD21F] to-[#F5B700] px-6 py-5 text-center shadow-[0_22px_50px_rgba(0,0,0,0.42),0_9px_0_#B38200]">
                    <div className="pointer-events-none absolute inset-2 rounded-[14px] border-2 border-black/80" />
                    <p className="relative font-display text-2xl leading-tight font-black tracking-wide text-[#0D0E11] uppercase">
                      {hero.leftSign}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Condensed 3D Preview + Problems */}
      <div className="lg:hidden">
        <div className="relative flex h-[430px] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#EDEAE2] to-[#D6D1C7]">
          <div style={{ transform: "scale(0.56)" }} className="flex items-center justify-center">
            <div style={{ perspective: "1200px" }} className="relative flex items-center justify-center">
              <div
                style={{
                  transformStyle: "preserve-3d",
                  transform:
                    "translate3d(16px, -16px, -120px) rotateZ(-3deg) rotateY(-18deg) rotateX(-30deg)",
                }}
                className="relative h-0 w-0"
              >
                <MacBook3DModel compact />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#EDE7D6] px-5 py-14 text-center text-[#121620]">
          <p className="font-mono text-[10px] font-bold tracking-[0.24em] text-slate-600 uppercase">
            {hero.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-5xl font-black tracking-tight uppercase">
            {hero.mainHeadline}
          </h2>

          <div className="mx-auto mt-6 inline-block -rotate-2 rounded-2xl border-4 border-[#FFF5AD] bg-[#FFD21F] px-7 py-5 shadow-[0_14px_30px_rgba(0,0,0,0.22),0_7px_0_#B38200]">
            <p className="font-display text-3xl font-black text-black uppercase">
              {hero.centerSign}
            </p>
          </div>

          <div className="mt-8 grid gap-2.5 text-left sm:grid-cols-2">
            {SIDE_PROBLEM_CARDS.map((card, idx) => (
              <div
                key={card.id}
                className="flex items-start gap-2.5 rounded-xl border border-white/12 bg-[#0B0E14] px-3.5 py-3 shadow-md"
              >
                <span
                  className="mt-0.5 font-mono text-[10px] font-bold"
                  style={{ color: accentHex }}
                >
                  {card.num}
                </span>
                <p className="font-avant text-xs leading-snug font-bold text-white">
                  {hero.problems[idx] ?? card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
