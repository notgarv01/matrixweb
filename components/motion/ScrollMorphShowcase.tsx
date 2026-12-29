"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, Compass, Globe2 } from "lucide-react";
import { useBrandPalette } from "@/lib/brand-palette";
import { REGION_HUBS } from "@/lib/data";

export interface GrowthWorkCard {
  id: string;
  title: string;
  category: string;
  workBuilt: string;
  href: string;
  image: string;
  scatter: { x: number; y: number; rotate: number; scale: number };
  floor: { leftPct: number; bottomPx: number; rotate: number };
}

export const GROWTH_CARDS: GrowthWorkCard[] = [
  {
    id: "technical-seo",
    title: "Google Search",
    category: "SEO",
    workBuilt: "Rank higher on Google.",
    href: "/services#digital-engagement",
    image: "/images/custom/matrix-seo-analytics.jpg",
    scatter: { x: -390, y: -175, rotate: -12, scale: 0.94 },
    floor: { leftPct: 8, bottomPx: 18, rotate: -4 },
  },
  {
    id: "cro-funnels",
    title: "Fast Pages",
    category: "Web UI",
    workBuilt: "Pages that bring real calls.",
    href: "/services#web-engineering",
    image: "/images/custom/matrix-product-launch.jpg",
    scatter: { x: -165, y: -225, rotate: 7, scale: 0.96 },
    floor: { leftPct: 20, bottomPx: 30, rotate: 3 },
  },
  {
    id: "paid-media",
    title: "Google Ads",
    category: "Ads",
    workBuilt: "Ads that bring daily leads.",
    href: "/services#digital-engagement",
    image: "/images/custom/matrix-saas-uikit.jpg",
    scatter: { x: 145, y: -225, rotate: -6, scale: 0.98 },
    floor: { leftPct: 32, bottomPx: 16, rotate: -3 },
  },
  {
    id: "brand-systems",
    title: "Brand Look",
    category: "Design",
    workBuilt: "Clean logo & page design.",
    href: "/services#digital-engagement",
    image: "/images/custom/matrix-brand-identity.jpg",
    scatter: { x: 375, y: -170, rotate: 10, scale: 0.95 },
    floor: { leftPct: 44, bottomPx: 32, rotate: 4 },
  },
  {
    id: "commerce-cro",
    title: "Online Store",
    category: "Shop",
    workBuilt: "Easy checkout on phone.",
    href: "/services#web-engineering",
    image: "/images/custom/matrix-shop-showcase.jpg",
    scatter: { x: -395, y: 120, rotate: 9, scale: 0.94 },
    floor: { leftPct: 56, bottomPx: 16, rotate: -4 },
  },
  {
    id: "crm-pipelines",
    title: "Lead Alerts",
    category: "WhatsApp",
    workBuilt: "Instant alerts on WhatsApp.",
    href: "/services#enterprise-systems",
    image: "/images/custom/matrix-crm-showcase.jpg",
    scatter: { x: -165, y: 205, rotate: -8, scale: 0.96 },
    floor: { leftPct: 68, bottomPx: 30, rotate: 3 },
  },
  {
    id: "web-flagships",
    title: "Main Website",
    category: "Website",
    workBuilt: "Fast site on all screens.",
    href: "/services#web-engineering",
    image: "/images/custom/matrix-hero-showcase.jpg",
    scatter: { x: 155, y: 205, rotate: 6, scale: 0.97 },
    floor: { leftPct: 80, bottomPx: 18, rotate: -3 },
  },
  {
    id: "global-gtm",
    title: "Udaipur Base",
    category: "Global",
    workBuilt: "Built in Udaipur for the world.",
    href: "/contact",
    image: "/images/custom/matrix-udaipur-studio.jpg",
    scatter: { x: 385, y: 125, rotate: -9, scale: 0.93 },
    floor: { leftPct: 92, bottomPx: 28, rotate: 4 },
  },
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function dropBounceCurve(t: number) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  if (t < 0.62) {
    const u = t / 0.62;
    return u * u;
  }
  if (t < 0.84) {
    const u = (t - 0.62) / 0.22;
    return 1 - Math.sin(u * Math.PI) * 0.16;
  }
  const u = (t - 0.84) / 0.16;
  return 1 - Math.sin(u * Math.PI) * 0.045;
}

function UnifiedMorphCard({
  card,
  index,
  total,
  progress,
  parallaxX,
  parallaxY,
  viewport,
  floorBoundsRef,
  isSelected,
  onInspect,
}: {
  card: GrowthWorkCard;
  index: number;
  total: number;
  progress: MotionValue<number>;
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  viewport: { w: number; h: number };
  floorBoundsRef: React.RefObject<HTMLDivElement | null>;
  isSelected: boolean;
  onInspect: (card: GrowthWorkCard) => void;
}) {
  const [flipped, setFlipped] = useState(false);

  const getArcState = (p: number) => {
    const arcSpin = clamp01((p - 0.22) / 0.36) * 0.78 - 0.38;
    const norm = index / (total - 1) - 0.5 + arcSpin;
    const angle = norm * Math.PI * 0.84;
    const arcRadius = 480;
    return {
      x: Math.sin(angle) * arcRadius,
      y: 530 - Math.cos(angle) * arcRadius,
      rotate: norm * 70,
    };
  };

  // Floor target inside the sticky Udaipur bottom drop tray (centered coordinates)
  const trayWidth = Math.min(1120, Math.max(760, viewport.w - 160));
  const floorX = ((card.floor.leftPct - 50) / 100) * trayWidth;
  const floorY = viewport.h * 0.5 - 120 - card.floor.bottomPx;

  // Pseudo-random Pulse-It cascade order so cards shower naturally across the tray
  const dropOrder = ((index * 5 + 3) % total) / Math.max(1, total - 1);
  const dropStart = 0.44 + dropOrder * 0.16;
  const dropEnd = dropStart + 0.14;

  const baseX = useTransform(progress, (p) => {
    if (p < 0.22) {
      const arc = getArcState(0.22);
      const t = 1 - Math.pow(1 - p / 0.22, 3);
      return lerp(card.scatter.x, arc.x, t);
    }
    if (p <= dropStart) return getArcState(p).x;
    const arcAtDrop = getArcState(dropStart);
    const t = clamp01((p - dropStart) / (dropEnd - dropStart));
    return lerp(arcAtDrop.x, floorX, t);
  });

  const baseY = useTransform(progress, (p) => {
    if (p < 0.22) {
      const arc = getArcState(0.22);
      const t = 1 - Math.pow(1 - p / 0.22, 3);
      return lerp(card.scatter.y, arc.y, t);
    }
    if (p <= dropStart) return getArcState(p).y;
    const arcAtDrop = getArcState(dropStart);
    const t = clamp01((p - dropStart) / (dropEnd - dropStart));
    const eased = dropBounceCurve(t);
    return lerp(arcAtDrop.y, floorY, eased);
  });

  const rotate = useTransform(progress, (p) => {
    if (p < 0.22) {
      const arc = getArcState(0.22);
      const t = 1 - Math.pow(1 - p / 0.22, 3);
      return lerp(card.scatter.rotate, arc.rotate, t);
    }
    if (p <= dropStart) return getArcState(p).rotate;
    const arcAtDrop = getArcState(dropStart);
    const t = clamp01((p - dropStart) / (dropEnd - dropStart));
    const tumble = Math.sin(t * Math.PI) * (index % 2 === 0 ? 14 : -14);
    return lerp(arcAtDrop.rotate, card.floor.rotate, t) + tumble;
  });

  const scale = useTransform(
    progress,
    [0, 0.22, 0.54, 1],
    [card.scatter.scale, 0.98, 0.96, 0.88]
  );

  const finalX = useTransform([baseX, parallaxX, progress], ([x, px, p]) => {
    const pFade = 1 - clamp01(((p as number) - 0.5) / 0.12);
    return (
      (x as number) +
      (px as number) * (0.45 + (index % 3) * 0.18) * pFade
    );
  });

  const finalY = useTransform([baseY, parallaxY, progress], ([y, py, p]) => {
    const pFade = 1 - clamp01(((p as number) - 0.5) / 0.12);
    return (
      (y as number) +
      (py as number) * (0.4 + (index % 2) * 0.2) * pFade
    );
  });

  return (
    <motion.div
      drag
      dragConstraints={floorBoundsRef}
      dragElastic={0.22}
      whileDrag={{ scale: 1.08, zIndex: 60, cursor: "grabbing" }}
      style={{
        x: finalX,
        y: finalY,
        rotate,
        scale,
        perspective: 900,
        willChange: "transform",
        contain: "layout style",
      }}
      onMouseEnter={() => {
        setFlipped(true);
        onInspect(card);
      }}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => {
        setFlipped((prev) => !prev);
        onInspect(card);
      }}
      className={`group pointer-events-auto absolute top-1/2 left-1/2 -mt-20 -ml-16 h-40 w-32 cursor-pointer select-none sm:-mt-22 sm:-ml-18 sm:h-44 sm:w-36 ${
        isSelected ? "z-40" : "z-30"
      }`}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.7 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-full w-full"
      >
        {/* Front Face */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className={`absolute inset-0 overflow-hidden rounded-2xl border border-white/25 bg-slate-950 shadow-2xl ${
            isSelected ? "ring-2 ring-[var(--brand-dark-accent)]" : ""
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={card.image}
            alt={card.title}
            className="h-full w-full object-cover brightness-105"
          />
          <div className="absolute inset-x-1.5 bottom-1.5 rounded-xl border border-white/25 bg-slate-950/70 p-2.5 text-white backdrop-blur-md">
            <span className="font-mono text-[9px] font-semibold tracking-wider text-[var(--brand-dark-accent)] uppercase">
              {card.category}
            </span>
            <h3 className="mt-0.5 font-avant text-xs font-bold leading-tight text-white">
              {card.title}
            </h3>
          </div>
        </div>

        {/* Back Face */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--brand-pill-border)] bg-[#0D1626] p-3.5 text-left shadow-2xl"
        >
          <div>
            <span className="font-mono text-[9px] font-semibold tracking-wider text-[var(--brand-dark-accent)] uppercase">
              {card.category}
            </span>
            <p className="mt-1.5 text-xs font-semibold leading-snug text-white">
              {card.workBuilt}
            </p>
          </div>

          <Link
            href={card.href}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--brand-dark-secondary)] hover:text-white"
          >
            <span>See work</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ScrollMorphShowcase() {
  const { mode } = useBrandPalette();
  const isLogo = mode === "logo";
  const sectionRef = useRef<HTMLElement | null>(null);
  const floorBoundsRef = useRef<HTMLDivElement | null>(null);
  const [activeCard, setActiveCard] = useState<GrowthWorkCard>(GROWTH_CARDS[0]);
  const [mobileFlippedId, setMobileFlippedId] = useState<string | null>(null);
  const [viewport, setViewport] = useState({ w: 1280, h: 760 });

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.7,
  });

  useEffect(() => {
    const updateScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const entranceRunway = window.innerWidth >= 768 ? vh * 0.6 : 0;
      const maxScroll = Math.max(1, rect.height - vh - entranceRunway);
      rawProgress.set(clamp01((-rect.top - entranceRunway) / maxScroll));
    };

    const updateSize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
      updateScroll();
    };

    updateSize();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateSize, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateSize);
    };
  }, [rawProgress]);

  const introOpacity = useTransform(smoothProgress, [0, 0.1, 0.22], [1, 1, 0]);
  const introY = useTransform(smoothProgress, [0, 0.22], [0, -24]);

  const arcHeaderOpacity = useTransform(
    smoothProgress,
    [0.2, 0.3, 0.48, 0.58],
    [0, 1, 1, 0]
  );
  const arcHeaderY = useTransform(smoothProgress, [0.2, 0.3], [24, 0]);

  // Light Udaipur section rises directly inside the same sticky stage (p = 0.46 -> 0.62)
  // while the 12 cards (z-30) stay ABOVE it and drop straight into its bottom floor!
  const udaipurBandY = useTransform(
    smoothProgress,
    [0.46, 0.62],
    [viewport.h, 0]
  );

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const parallaxX = useSpring(rawMouseX, { stiffness: 120, damping: 20 });
  const parallaxY = useSpring(rawMouseY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rawMouseX.set(nx * -18);
      rawMouseY.set(ny * -14);
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    return () => el.removeEventListener("pointermove", onMove);
  }, [rawMouseX, rawMouseY]);

  return (
    <section
      id="growth"
      ref={sectionRef}
      className="relative rounded-l-[28px] bg-[#08101C] text-white sm:rounded-l-[36px]"
    >
      {/* Desktop Unified Sticky Stage: Dark Growth Arc + Rising Light Udaipur + Same 12 Cards On Top */}
      <div className="hidden md:block md:h-[260vh]">
        <div
          ref={floorBoundsRef}
          className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden rounded-t-[28px] sm:rounded-t-[36px]"
        >
          {/* Static Dark Studio Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#08101C]"
          >
            <div
              className="absolute inset-0"
              style={{
                background: isLogo
                  ? "radial-gradient(circle at 50% 28%, rgba(249, 171, 25, 0.2), transparent 58%), radial-gradient(circle at 18% 78%, rgba(245, 32, 41, 0.16), transparent 52%), radial-gradient(circle at 82% 72%, rgba(42, 164, 221, 0.18), transparent 50%)"
                  : "radial-gradient(circle at 50% 28%, rgba(22, 116, 148, 0.26), transparent 58%), radial-gradient(circle at 18% 78%, rgba(11, 116, 176, 0.16), transparent 52%), radial-gradient(circle at 82% 72%, rgba(117, 71, 156, 0.16), transparent 50%)",
              }}
            />
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
          </div>

          {/* Dark Growth Intro Copy */}
          <motion.div
            style={{ opacity: introOpacity, y: introY }}
            className="pointer-events-none relative z-10 max-w-md px-6 text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--brand-pill-border)] bg-[var(--brand-pill-bg)] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--brand-dark-accent)] uppercase">
              <Compass className="h-3.5 w-3.5" />
              See Our Real Work
            </span>
            <h2 className="mt-3 font-display text-4xl tracking-wide text-white uppercase lg:text-5xl">
              We Grow by Showing Our Work,{" "}
              <span className="font-editorial font-normal tracking-normal text-[var(--brand-dark-accent)] lowercase italic">
                not just numbers.
              </span>
            </h2>
            <p className="mt-2 font-mono text-xs text-slate-300">
              Scroll to see all our work spin &amp; drop below
            </p>
          </motion.div>

          {/* Dark Growth Arc Header */}
          <motion.div
            style={{ opacity: arcHeaderOpacity, y: arcHeaderY }}
            className="pointer-events-auto absolute top-12 z-20 mx-auto max-w-2xl px-4 text-center lg:top-14"
          >
            <span className="inline-flex items-center rounded-full border border-[var(--brand-pill-border)] bg-[var(--brand-pill-bg)] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--brand-dark-accent)] uppercase">
              Real Projects
            </span>
            <h2 className="mt-3 font-display text-4xl tracking-wide text-white uppercase lg:text-6xl">
              We Grow by Showing Our Work,{" "}
              <span className="font-editorial font-normal tracking-normal text-[var(--brand-dark-accent)] lowercase italic">
                not just numbers.
              </span>
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-200">
              <span className="font-semibold text-white">
                {activeCard.title}:
              </span>{" "}
              {activeCard.workBuilt}
            </p>

            <div className="mt-4 flex items-center justify-center gap-3">
              <Link
                href={activeCard.href}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[var(--brand-dark-accent)] px-5 py-2 text-xs font-semibold text-[var(--brand-dark-accent-ink)] shadow-lg transition-colors hover:bg-[var(--brand-dark-accent-hover)]"
              >
                <span>See {activeCard.title}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[42px] items-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10"
              >
                Talk to Us
              </Link>
            </div>
          </motion.div>

          {/* Rising Light "Engineered in Udaipur" Layer (z-20, BELOW the z-30 cards!) */}
          <motion.div
            style={{ y: udaipurBandY }}
            className="absolute inset-0 z-20 flex flex-col justify-between rounded-t-[28px] bg-[#F4F8FB] px-6 pt-14 pb-8 text-slate-900 shadow-[0_-24px_60px_rgba(2,6,23,0.28)] sm:rounded-t-[36px] sm:px-8 lg:px-10"
          >
            {/* Bright Daylight Udaipur Photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-t-[28px] sm:rounded-t-[36px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/legacy/mwi-4_1.jpg"
                alt=""
                className="h-full w-full object-cover opacity-55 brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#F4F8FB]/88 via-[#F4F8FB]/55 to-[#F4F8FB]/88" />
            </div>

            <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-10 lg:grid-cols-12">
              <div className="rounded-3xl border border-white/75 bg-white/82 p-6 shadow-sm backdrop-blur-md lg:col-span-5">
                <p className="font-mono text-xs font-semibold tracking-wider text-[var(--brand-light-primary)] uppercase">
                  Our Home Base
                </p>
                <h2 className="mt-2 font-display text-4xl tracking-wide text-slate-950 uppercase lg:text-5xl">
                  Engineered in Udaipur.{" "}
                  <span className="font-editorial font-normal tracking-normal text-[var(--brand-light-primary)] lowercase italic">
                    trusted everywhere.
                  </span>
                </h2>
                <p className="mt-2 font-grotesk text-sm text-slate-700">
                  We work for businesses in India, Dubai, Africa, UK, and US.
                </p>
              </div>

              <div className="grid gap-x-8 gap-y-5 rounded-3xl border border-white/75 bg-white/82 p-6 shadow-sm backdrop-blur-md sm:grid-cols-2 lg:col-span-7">
                {REGION_HUBS.map((hub) => (
                  <div
                    key={hub.region}
                    className="border-t border-slate-200 pt-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--brand-light-secondary)]">
                        <Globe2 className="h-3.5 w-3.5" />
                        {hub.region}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        {hub.timezone}
                      </span>
                    </div>
                    <h3 className="mt-1 font-avant text-base font-bold text-slate-900">
                      {hub.city}
                    </h3>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Drop Floor Tray where the 12 cards land */}
            <div className="relative z-10 mx-auto mt-4 h-[250px] w-full max-w-7xl rounded-3xl border border-white/85 bg-white/75 shadow-lg backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                <div className="flex items-center gap-2.5 text-xs">
                  <span
                    className={
                      isLogo
                        ? "rounded-full bg-[#FFF3DB] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#9A4D00] uppercase"
                        : "rounded-full bg-[#0B74B0]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0B74B0] uppercase"
                    }
                  >
                    {activeCard.category}
                  </span>
                  <span className="font-avant font-bold text-slate-900">
                    {activeCard.title}
                  </span>
                  <span className="hidden text-slate-600 sm:inline">
                    - {activeCard.workBuilt}
                  </span>
                </div>
                <Link
                  href={activeCard.href}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--brand-light-primary)] hover:text-[var(--brand-light-primary-hover)]"
                >
                  <span>See {activeCard.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Single Shared 12-Card Overlay (z-30) Spanning Arc -> Drop -> Udaipur Floor */}
          <div className="pointer-events-none absolute inset-0 z-30">
            {GROWTH_CARDS.map((card, index) => (
              <UnifiedMorphCard
                key={card.id}
                card={card}
                index={index}
                total={GROWTH_CARDS.length}
                progress={smoothProgress}
                parallaxX={parallaxX}
                parallaxY={parallaxY}
                viewport={viewport}
                floorBoundsRef={floorBoundsRef}
                isSelected={activeCard.id === card.id}
                onInspect={setActiveCard}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile View: Growth Cards + Light Udaipur Section */}
      <div className="md:hidden">
        <div className="px-4 py-14">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-[var(--brand-pill-border)] bg-[var(--brand-pill-bg)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--brand-dark-accent)] uppercase">
              Real Projects
            </span>
            <h2 className="mt-3 font-display text-4xl tracking-wide text-white uppercase">
              We Grow by Showing Our Work,{" "}
              <span className="font-editorial font-normal tracking-normal text-[var(--brand-dark-accent)] lowercase italic">
                not just numbers.
              </span>
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3">
            {GROWTH_CARDS.slice(0, 8).map((card) => {
              const isFlipped = mobileFlippedId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() =>
                    setMobileFlippedId(isFlipped ? null : card.id)
                  }
                  className="relative flex min-h-[160px] flex-col justify-end overflow-hidden rounded-2xl border border-white/15 bg-slate-950 text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 h-full w-full object-cover brightness-105"
                  />
                  <div className="relative z-10 m-2.5 rounded-xl border border-white/25 bg-slate-950/65 p-3 text-white backdrop-blur-md">
                    {!isFlipped ? (
                      <>
                        <p className="font-mono text-[10px] text-[var(--brand-dark-accent)]">
                          {card.category}
                        </p>
                        <p className="font-avant text-sm font-bold">
                          {card.title}
                        </p>
                      </>
                    ) : (
                      <p className="text-xs font-medium text-slate-100">
                        {card.workBuilt}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-t-[28px] bg-[#F4F8FB] px-6 py-16 text-slate-900">
          <div className="relative flex h-[240px] flex-col justify-end overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/legacy/mwi-4_1.jpg"
              alt="Engineered in Udaipur"
              className="absolute inset-0 h-full w-full object-cover brightness-105"
            />
            <div className="relative z-10 m-3 rounded-2xl border border-white/70 bg-white/88 p-5 text-slate-950 backdrop-blur-md">
              <p className="font-mono text-[10px] font-semibold text-[var(--brand-light-primary)] uppercase">
                Our Home Base
              </p>
              <h2 className="mt-1 font-display text-3xl tracking-wide uppercase">
                Engineered in Udaipur.{" "}
                <span className="font-editorial font-normal tracking-normal text-[var(--brand-light-primary)] lowercase italic">
                  trusted everywhere.
                </span>
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
