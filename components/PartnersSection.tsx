"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type MutableRefObject,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "motion/react";
import { useLanguage } from "@/lib/language";
import { getCopy } from "@/lib/site-copy";

function PartnerFacebook() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#3B5998] font-sans text-xl font-extrabold text-white">
        f
      </span>
      <div className="leading-tight">
        <p className="text-xs font-bold text-slate-900">Marketing</p>
        <p className="text-xs font-medium text-slate-600">Partner</p>
      </div>
    </div>
  );
}

function PartnerShopify() {
  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 36 42" className="h-9 w-8 shrink-0" aria-hidden="true">
        <path
          d="M30.8 8.3c-.1-.5-.5-.8-.9-.8-.4 0-3.3-.2-3.3-.2s-2.2-2.2-2.4-2.4c-.3-.3-.8-.2-1-.1l-1.4.4c-.8-2.4-2.3-4.6-4.9-4.6h-.7C15.5.2 14.5 0 13.7 0 9.6 0 7.6 5.1 7 7.7l-4.2 1.3c-1.3.4-1.3.5-1.5 1.7C1.1 11.7 0 33.4 0 33.4L25.4 38l10.6-2.3S30.9 8.8 30.8 8.3z"
          fill="#95BF47"
        />
        <path
          d="M29.9 7.5c-.4 0-3.3-.2-3.3-.2s-2.2-2.2-2.4-2.4c-.1-.1-.2-.1-.4-.2v33.3L36 35.7S30.9 8.8 30.8 8.3c-.1-.5-.5-.8-.9-.8z"
          fill="#5E8E3E"
        />
        <text
          x="11"
          y="28"
          fill="#FFFFFF"
          fontSize="16"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          S
        </text>
      </svg>
      <span className="font-sans text-xl font-extrabold tracking-tight text-slate-900 italic">
        shopify
      </span>
    </div>
  );
}

function PartnerGoogle() {
  return (
    <div className="flex items-center gap-2.5 border-l-4 border-[#0089D0] pl-2.5">
      <div className="leading-none">
        <p className="text-[13px] font-semibold tracking-tight">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
        </p>
        <p className="mt-0.5 text-lg font-normal text-slate-600">Partner</p>
      </div>
    </div>
  );
}

function PartnerAdWords() {
  return (
    <div className="flex items-center gap-2.5">
      <svg viewBox="0 0 36 32" className="h-8 w-9 shrink-0" aria-hidden="true">
        <path
          d="M2.5 29.5L13 4.5a4 4 0 0 1 7.3 0l-10.5 25a4 4 0 0 1-7.3 0z"
          fill="#4285F4"
        />
        <path
          d="M15.7 4.5L26.2 29.5a4 4 0 0 0 7.3 0L23 4.5a4 4 0 0 0-7.3 0z"
          fill="#34A853"
        />
        <circle cx="6.2" cy="27.2" r="3.8" fill="#FBBC04" />
      </svg>
      <div className="leading-none">
        <p className="text-base font-semibold tracking-tight">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
        </p>
        <p className="mt-0.5 text-sm font-normal text-slate-600">AdWords</p>
      </div>
    </div>
  );
}

function PartnerLinkedIn() {
  return (
    <div className="leading-tight">
      <div className="flex items-center gap-1">
        <span className="font-sans text-base font-bold tracking-tight text-[#0A66C2]">
          Linked
        </span>
        <span className="rounded-[3px] bg-[#0A66C2] px-1 py-0.5 font-sans text-xs font-extrabold leading-none text-white">
          in
        </span>
      </div>
      <p className="mt-0.5 text-[11px] font-medium text-[#0A66C2]">
        Marketing Solutions
      </p>
    </div>
  );
}

function PartnerInstagram() {
  return (
    <div className="flex items-center gap-2.5 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-3.5 py-2 text-white shadow-xs">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-white">
        <span className="h-2.5 w-2.5 rounded-full border-2 border-white" />
      </span>
      <div className="leading-tight">
        <p className="text-[11px] font-bold">Instagram</p>
        <p className="text-[10px] font-medium text-white/90">Partner</p>
      </div>
    </div>
  );
}

type PartnerItem = {
  id: string;
  label: string;
  orbitRank: number;
  node: ReactNode;
};

// Single continuous left-starting circle ribbon aligned column-by-column into the 3x2 grid
const PARTNERS: PartnerItem[] = [
  { id: "fb", label: "Facebook Marketing Partner", orbitRank: 0, node: <PartnerFacebook /> },
  { id: "shopify", label: "Shopify Partner", orbitRank: 2, node: <PartnerShopify /> },
  { id: "google", label: "Google Partner", orbitRank: 4, node: <PartnerGoogle /> },
  { id: "adwords", label: "Google AdWords Partner", orbitRank: 1, node: <PartnerAdWords /> },
  { id: "linkedin", label: "LinkedIn Marketing Solutions", orbitRank: 3, node: <PartnerLinkedIn /> },
  { id: "instagram", label: "Instagram Partner", orbitRank: 5, node: <PartnerInstagram /> },
];

type Point2D = { x: number; y: number };
type GridSize = { width: number; height: number };

const ORBIT_THETA_STEP = 0.44;
const CENTER_THETA_START = 0.05;
const CENTER_THETA_RATE = 8.95;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function PartnerOrbitCard({
  item,
  index,
  progress,
  layoutTick,
  gridSizeRef,
  slotOffsetsRef,
  registerCardRef,
  reducedMotion,
}: {
  item: PartnerItem;
  index: number;
  progress: MotionValue<number>;
  layoutTick: MotionValue<number>;
  gridSizeRef: MutableRefObject<GridSize>;
  slotOffsetsRef: MutableRefObject<Point2D[]>;
  registerCardRef: (index: number, el: HTMLDivElement | null) => void;
  reducedMotion: boolean;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const rotate = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const opacity = useMotionValue(1);
  const zIndex = useMotionValue(1);

  const recompute = useCallback(
    (p: number) => {
      if (reducedMotion) {
        x.set(0);
        y.set(0);
        scale.set(1);
        rotate.set(0);
        rotateX.set(0);
        rotateY.set(0);
        opacity.set(1);
        zIndex.set(1);
        return;
      }

      const slotOffset = slotOffsetsRef.current[index];
      if (!slotOffset) return;

      const gridSize = gridSizeRef.current;
      const vh = window.innerHeight || 800;
      const rank = item.orbitRank;

      // Start on the left side of the circle (theta = 0.05), sweep once round, and settle column-wise
      const dockStart = 0.65 + rank * 0.012;
      const dockSpan = 0.22;
      const dockRaw = Math.min(1, Math.max(0, (p - dockStart) / dockSpan));
      const dockBlend = 1 - Math.pow(1 - dockRaw, 3);

      const theta = CENTER_THETA_START + p * CENTER_THETA_RATE - rank * ORBIT_THETA_STEP;

      const rx = Math.min(340, Math.max(110, gridSize.width * 0.44));
      const tiltY = Math.min(64, Math.max(40, vh * 0.08));

      const orbitWorldX = -rx * Math.cos(theta) + 28;
      const orbitWorldY = Math.sin(theta) * tiltY - 0.14 * orbitWorldX + 12;

      const depthNorm = (-Math.sin(theta) + 1) * 0.5;
      const orbitScale = 0.58 + Math.pow(depthNorm, 1.35) * 0.74;
      const orbitRotateY = -Math.cos(theta) * 36;
      const orbitRotateZ = Math.cos(theta) * 14 - (1 - depthNorm) * 4;
      const orbitRotateX = -Math.sin(theta) * 8 + (1 - depthNorm) * 6;
      const orbitOpacity = smoothstep(-0.85, 0.05, theta);

      const dxOrbit = orbitWorldX - slotOffset.x;
      const dyOrbit = orbitWorldY - slotOffset.y;

      x.set(dxOrbit * (1 - dockBlend));
      y.set(dyOrbit * (1 - dockBlend));
      scale.set(orbitScale + (1 - orbitScale) * dockBlend);
      rotate.set(orbitRotateZ * (1 - dockBlend));
      rotateY.set(orbitRotateY * (1 - dockBlend));
      rotateX.set(orbitRotateX * (1 - dockBlend));
      opacity.set(orbitOpacity + (1 - orbitOpacity) * Math.min(1, dockRaw * 2));
      zIndex.set(Math.round((depthNorm * (1 - dockBlend) + 0.15 * dockBlend) * 30));
    },
    [
      gridSizeRef,
      index,
      item.orbitRank,
      opacity,
      reducedMotion,
      rotate,
      rotateX,
      rotateY,
      scale,
      slotOffsetsRef,
      x,
      y,
      zIndex,
    ],
  );

  useMotionValueEvent(progress, "change", recompute);
  useMotionValueEvent(layoutTick, "change", () => recompute(progress.get()));

  useEffect(() => {
    recompute(progress.get());
  }, [progress, recompute]);

  return (
    <motion.div
      ref={(el) => registerCardRef(index, el)}
      aria-label={item.label}
      style={
        reducedMotion
          ? undefined
          : {
              x,
              y,
              scale,
              rotate,
              rotateX,
              rotateY,
              opacity,
              zIndex,
              transformStyle: "preserve-3d",
              willChange: "transform, opacity",
            }
      }
      className="relative h-24 sm:h-28"
    >
      <div
        data-partner-logo="true"
        className="flex h-full w-full items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-4 shadow-xs transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:px-5"
      >
        {item.node}
      </div>
    </motion.div>
  );
}

export default function PartnersSection() {
  const { lang } = useLanguage();
  const partnersCopy = getCopy(lang).partners;
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gridSizeRef = useRef<GridSize>({ width: 760, height: 240 });
  const slotOffsetsRef = useRef<Point2D[]>([]);

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 195,
    damping: 26,
    mass: 0.34,
  });
  const layoutTick = useMotionValue(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const registerCardRef = useCallback((index: number, el: HTMLDivElement | null) => {
    cardRefs.current[index] = el;
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const gridEl = gridRef.current;
    if (!sectionEl || !gridEl) return;

    let rafId = 0;

    const measureSlotsAndProgress = () => {
      // Batch ALL layout reads before ANY MotionValue writes so Chromium never forces a sync reflow
      const vh = window.innerHeight || 800;
      const rect = sectionEl.getBoundingClientRect();
      const gw = gridEl.offsetWidth || 760;
      const gh = gridEl.offsetHeight || 240;
      const cx = gw / 2;
      const cy = gh / 2;

      const nextOffsets: Point2D[] = [];
      PARTNERS.forEach((_, idx) => {
        const node = cardRefs.current[idx];
        if (!node) return;
        nextOffsets[idx] = {
          x: node.offsetLeft + node.offsetWidth / 2 - cx,
          y: node.offsetTop + node.offsetHeight / 2 - cy,
        };
      });

      const isTallRunway = rect.height > vh * 1.15;
      const startTop = isTallRunway ? vh * 0.76 : vh * 0.92;
      const endTop = isTallRunway ? -(rect.height - vh) * 0.88 : vh * 0.08;
      const range = Math.max(260, startTop - endTop);
      const nextProgress = Math.min(1, Math.max(0, (startTop - rect.top) / range));

      // Now apply writes
      gridSizeRef.current = { width: gw, height: gh };
      nextOffsets.forEach((pt, idx) => {
        if (pt) slotOffsetsRef.current[idx] = pt;
      });
      rawProgress.set(nextProgress);
      layoutTick.set(layoutTick.get() + 1);
    };

    const updateProgress = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const rect = sectionEl.getBoundingClientRect();
      const isTallRunway = rect.height > vh * 1.15;
      const startTop = isTallRunway ? vh * 0.76 : vh * 0.92;
      const endTop = isTallRunway ? -(rect.height - vh) * 0.88 : vh * 0.08;
      const range = Math.max(260, startTop - endTop);
      const next = Math.min(1, Math.max(0, (startTop - rect.top) / range));
      rawProgress.set(next);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    const ro = new ResizeObserver(() => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measureSlotsAndProgress();
      });
    });
    ro.observe(gridEl);
    ro.observe(sectionEl);

    const initRaf = window.requestAnimationFrame(measureSlotsAndProgress);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      ro.disconnect();
      window.cancelAnimationFrame(initRaf);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [layoutTick, rawProgress]);

  return (
    <section
      ref={sectionRef}
      aria-label="Platform Partnerships"
      className="relative rounded-t-[28px] border-b border-slate-200/80 bg-white py-20 sm:rounded-t-[36px] md:h-[145vh] md:py-0"
    >
      <div className="md:sticky md:top-0 md:flex md:min-h-screen md:items-center md:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-10">
          {/* Left Copy */}
          <div className="relative z-10 lg:col-span-4">
            <p className="font-mono text-xs font-semibold tracking-wider text-[var(--brand-light-primary)] uppercase">
              {partnersCopy.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl tracking-wide text-slate-900 uppercase sm:text-5xl">
              {partnersCopy.headlinePrefix}{" "}
              <span className="font-editorial font-normal tracking-normal text-[var(--brand-light-primary)] lowercase italic">
                {partnersCopy.headlineAccent}
              </span>
            </h2>
            <p className="mt-3 font-grotesk text-sm leading-relaxed text-slate-600">
              {partnersCopy.description}
            </p>
            <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
              <span className="h-1 w-6 rounded-full bg-[var(--brand-light-warm)]" />
              <span className="h-1 w-3 rounded-full bg-[var(--brand-light-primary)]" />
              <span className="h-1 w-3 rounded-full bg-[var(--brand-light-secondary)]" />
            </div>
          </div>

          {/* Right 3x2 Partner Grid with Kitefold 3D Orbital-Ribbon-to-Grid Settling */}
          <div className="relative z-20 py-2 lg:col-span-8 [perspective:1200px]">
            <div
              ref={gridRef}
              className="relative grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4"
            >
              {PARTNERS.map((item, idx) => (
                <PartnerOrbitCard
                  key={item.id}
                  item={item}
                  index={idx}
                  progress={smoothProgress}
                  layoutTick={layoutTick}
                  gridSizeRef={gridSizeRef}
                  slotOffsetsRef={slotOffsetsRef}
                  registerCardRef={registerCardRef}
                  reducedMotion={prefersReducedMotion}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
