"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Compass, Globe2 } from "lucide-react";
import { useBrandPalette } from "@/lib/brand-palette";
import { useLanguage } from "@/lib/language";
import { getCopy } from "@/lib/site-copy";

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
    title: "Technical SEO",
    category: "Search",
    workBuilt: "Schema & crawl tuning for page-one local queries",
    href: "/services#digital-engagement",
    image: "/images/custom/matrix-seo-analytics.jpg",
    scatter: { x: -390, y: -175, rotate: -12, scale: 0.94 },
    floor: { leftPct: 8, bottomPx: 18, rotate: -4 },
  },
  {
    id: "cro-funnels",
    title: "Conversion Pages",
    category: "Web UI",
    workBuilt: "Dedicated campaign landing screens built for phone inquiries",
    href: "/services#web-engineering",
    image: "/images/custom/matrix-product-launch.jpg",
    scatter: { x: -165, y: -225, rotate: 7, scale: 0.96 },
    floor: { leftPct: 20, bottomPx: 30, rotate: 3 },
  },
  {
    id: "paid-media",
    title: "Paid Campaigns",
    category: "Ads",
    workBuilt: "Search & social budgets tied directly to booked sales calls",
    href: "/services#digital-engagement",
    image: "/images/custom/matrix-saas-uikit.jpg",
    scatter: { x: 145, y: -225, rotate: -6, scale: 0.98 },
    floor: { leftPct: 32, bottomPx: 16, rotate: -3 },
  },
  {
    id: "brand-systems",
    title: "Visual Identity",
    category: "Design",
    workBuilt: "Typography rules, brand marks, and reusable UI libraries",
    href: "/services#digital-engagement",
    image: "/images/custom/matrix-brand-identity.jpg",
    scatter: { x: 375, y: -170, rotate: 10, scale: 0.95 },
    floor: { leftPct: 44, bottomPx: 32, rotate: 4 },
  },
  {
    id: "commerce-cro",
    title: "Shopify & UPI",
    category: "Shop",
    workBuilt: "Mobile catalog checkouts supporting Razorpay and UPI links",
    href: "/services#web-engineering",
    image: "/images/custom/matrix-shop-showcase.jpg",
    scatter: { x: -395, y: 120, rotate: 9, scale: 0.94 },
    floor: { leftPct: 56, bottomPx: 16, rotate: -4 },
  },
  {
    id: "crm-pipelines",
    title: "WhatsApp Alerts",
    category: "Automation",
    workBuilt: "Instant lead notifications pushed from web forms to sales reps",
    href: "/services#enterprise-systems",
    image: "/images/custom/matrix-crm-showcase.jpg",
    scatter: { x: -165, y: 205, rotate: -8, scale: 0.96 },
    floor: { leftPct: 68, bottomPx: 30, rotate: 3 },
  },
  {
    id: "web-flagships",
    title: "Main Platform",
    category: "Engineering",
    workBuilt: "Server-rendered Next.js architecture tuned for global edge latency",
    href: "/services#web-engineering",
    image: "/images/custom/matrix-hero-showcase.jpg",
    scatter: { x: 155, y: 205, rotate: 6, scale: 0.97 },
    floor: { leftPct: 80, bottomPx: 18, rotate: -3 },
  },
  {
    id: "global-gtm",
    title: "Five-Region Delivery",
    category: "Global",
    workBuilt: "Rajasthan engineering studio serving clients across India, Gulf & UK",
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

function getArcCardState(index: number, total: number, p: number) {
  const arcSpin = clamp01((p - 0.22) / 0.36) * 0.78 - 0.38;
  const norm = index / (total - 1) - 0.5 + arcSpin;
  const angle = norm * Math.PI * 0.84;
  const arcRadius = 480;
  return {
    x: Math.sin(angle) * arcRadius,
    y: 530 - Math.cos(angle) * arcRadius,
    rotate: norm * 70,
  };
}

function interpolateStops(
  p: number,
  stops: readonly [number, number][],
) {
  if (p <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    const [x1, y1] = stops[i];
    if (p <= x1) {
      const [x0, y0] = stops[i - 1];
      return lerp(y0, y1, (p - x0) / Math.max(0.0001, x1 - x0));
    }
  }
  return stops[stops.length - 1][1];
}

function UnifiedMorphCard({
  card,
  wrapperRef,
  floorBoundsRef,
  isSelected,
  onInspect,
  inspectLabel,
}: {
  card: GrowthWorkCard;
  wrapperRef: (el: HTMLDivElement | null) => void;
  floorBoundsRef: React.RefObject<HTMLDivElement | null>;
  isSelected: boolean;
  onInspect: (card: GrowthWorkCard) => void;
  inspectLabel: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      ref={wrapperRef}
      style={{
        perspective: 900,
        willChange: "transform",
        contain: "layout style",
      }}
      className={`pointer-events-auto absolute top-1/2 left-1/2 -mt-20 -ml-16 h-40 w-32 select-none sm:-mt-22 sm:-ml-18 sm:h-44 sm:w-36 ${
        isSelected ? "z-40" : "z-30"
      }`}
    >
      <motion.div
        drag
        dragConstraints={floorBoundsRef}
        dragElastic={0.22}
        whileDrag={{ scale: 1.08, zIndex: 60, cursor: "grabbing" }}
        onMouseEnter={() => {
          setFlipped(true);
          onInspect(card);
        }}
        onMouseLeave={() => setFlipped(false)}
        onClick={() => {
          setFlipped((prev) => !prev);
          onInspect(card);
        }}
        className="group h-full w-full cursor-pointer"
      >
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
          className="relative h-full w-full transition-transform duration-300 ease-out"
        >
        {/* Front Face */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className={`absolute inset-0 overflow-hidden rounded-2xl border border-white/25 bg-slate-950 shadow-lg ${
            isSelected ? "ring-2 ring-[var(--brand-dark-accent)]" : ""
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={card.image}
            alt={card.title}
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-1.5 bottom-1.5 rounded-xl border border-white/20 bg-slate-950/88 p-2.5 text-white">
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
          className="mono-surface-card absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--brand-pill-border)] bg-[#0D1626] p-3.5 text-left shadow-2xl"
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
            <span>{inspectLabel}</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ScrollMorphShowcase() {
  const { mode } = useBrandPalette();
  const { lang } = useLanguage();
  const mCopy = getCopy(lang).morphShowcase;
  const isMono = mode === "mono";
  const isLogo = mode === "logo";
  const sectionRef = useRef<HTMLElement | null>(null);
  const floorBoundsRef = useRef<HTMLDivElement | null>(null);
  const introRef = useRef<HTMLDivElement | null>(null);
  const arcHeaderRef = useRef<HTMLDivElement | null>(null);
  const udaipurBandRef = useRef<HTMLDivElement | null>(null);
  const cardWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const localizedCards: GrowthWorkCard[] = GROWTH_CARDS.map((card) => {
    const t = mCopy.cards.find((c) => c.id === card.id);
    return t ? { ...card, ...t } : card;
  });
  const [activeCardId, setActiveCardId] = useState<string>(GROWTH_CARDS[0].id);
  const activeCard =
    localizedCards.find((c) => c.id === activeCardId) ?? localizedCards[0];
  const [mobileFlippedId, setMobileFlippedId] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let targetP = 0;
    let activeP = 0;
    let targetMx = 0;
    let targetMy = 0;
    let activeMx = 0;
    let activeMy = 0;
    let vw = window.innerWidth || 1280;
    let vh = window.innerHeight || 760;
    let rafId = 0;
    let lastTime = performance.now();

    const applyStage = (p: number, mx: number, my: number) => {
      const intro = introRef.current;
      if (intro) {
        const iOp = p <= 0.1 ? 1 : p >= 0.22 ? 0 : 1 - (p - 0.1) / 0.12;
        const iY = clamp01(p / 0.22) * -24;
        intro.style.opacity = iOp.toFixed(3);
        intro.style.transform = `translate3d(0, ${iY.toFixed(2)}px, 0)`;
      }

      const arcHead = arcHeaderRef.current;
      if (arcHead) {
        let aOp = 0;
        if (p > 0.2 && p < 0.3) aOp = (p - 0.2) / 0.1;
        else if (p >= 0.3 && p <= 0.48) aOp = 1;
        else if (p > 0.48 && p < 0.58) aOp = 1 - (p - 0.48) / 0.1;
        const aY = (1 - clamp01((p - 0.2) / 0.1)) * 24;
        arcHead.style.opacity = aOp.toFixed(3);
        arcHead.style.transform = `translate3d(0, ${aY.toFixed(2)}px, 0)`;
        arcHead.style.pointerEvents = aOp > 0.05 ? "auto" : "none";
      }

      const band = udaipurBandRef.current;
      if (band) {
        const uT = clamp01((p - 0.46) / 0.16);
        const uY = (1 - uT) * vh;
        band.style.transform = `translate3d(0, ${uY.toFixed(2)}px, 0)`;
      }

      if (vw < 768) return;

      const total = GROWTH_CARDS.length;
      const trayWidth = Math.min(1120, Math.max(760, vw - 160));
      const pFade = 1 - clamp01((p - 0.5) / 0.12);

      for (let i = 0; i < total; i++) {
        const el = cardWrapRefs.current[i];
        if (!el) continue;
        const card = GROWTH_CARDS[i];
        const dropOrder = ((i * 5 + 3) % total) / Math.max(1, total - 1);
        const dropStart = 0.44 + dropOrder * 0.16;
        const dropEnd = dropStart + 0.14;
        const floorX = ((card.floor.leftPct - 50) / 100) * trayWidth;
        const floorY = vh * 0.5 - 126 - card.floor.bottomPx * 0.45;

        let bx: number;
        let by: number;
        let rot: number;

        if (p < 0.22) {
          const arc = getArcCardState(i, total, 0.22);
          const t = 1 - Math.pow(1 - p / 0.22, 3);
          bx = lerp(card.scatter.x, arc.x, t);
          by = lerp(card.scatter.y, arc.y, t);
          rot = lerp(card.scatter.rotate, arc.rotate, t);
        } else if (p <= dropStart) {
          const arc = getArcCardState(i, total, p);
          bx = arc.x;
          by = arc.y;
          rot = arc.rotate;
        } else {
          const arcAtDrop = getArcCardState(i, total, dropStart);
          const t = clamp01((p - dropStart) / (dropEnd - dropStart));
          bx = lerp(arcAtDrop.x, floorX, t);
          by = lerp(arcAtDrop.y, floorY, dropBounceCurve(t));
          const tumble = Math.sin(t * Math.PI) * (i % 2 === 0 ? 14 : -14);
          rot = lerp(arcAtDrop.rotate, card.floor.rotate, t) + tumble;
        }

        const sc = interpolateStops(p, [
          [0, card.scatter.scale],
          [0.22, 0.96],
          [0.54, 0.94],
          [1, 0.78],
        ]);

        const fx = bx + mx * (0.45 + (i % 3) * 0.18) * pFade;
        const fy = by + my * (0.4 + (i % 2) * 0.2) * pFade;

        el.style.transform = `translate3d(${fx.toFixed(2)}px, ${fy.toFixed(
          2
        )}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      }
    };

    const syncTarget = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const entranceRunway = vw >= 768 ? vh * 0.6 : 0;
      const maxScroll = Math.max(1, rect.height - vh - entranceRunway);
      targetP = prefersReduced ? 1 : clamp01((-rect.top - entranceRunway) / maxScroll);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      syncTarget();

      const pDiff = targetP - activeP;
      const mxDiff = targetMx - activeMx;
      const myDiff = targetMy - activeMy;

      activeP += pDiff * (1 - Math.exp(-dt * 15));
      activeMx += mxDiff * (1 - Math.exp(-dt * 10));
      activeMy += myDiff * (1 - Math.exp(-dt * 10));
      applyStage(activeP, activeMx, activeMy);

      if (
        !prefersReduced &&
        (Math.abs(pDiff) > 0.0002 ||
          Math.abs(mxDiff) > 0.05 ||
          Math.abs(myDiff) > 0.05)
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        activeP = targetP;
        activeMx = targetMx;
        activeMy = targetMy;
        applyStage(activeP, activeMx, activeMy);
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateSize = () => {
      vw = window.innerWidth || 1280;
      vh = window.innerHeight || 760;
      syncTarget();
      activeP = targetP;
      applyStage(activeP, activeMx, activeMy);
    };

    const onMove = (e: PointerEvent) => {
      const el = sectionRef.current;
      if (!el || vw < 768) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMx = ((e.clientX - rect.left) / rect.width - 0.5) * -18;
      targetMy = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
      scheduleTick();
    };

    let initRaf = 0;
    const initTimer = window.setTimeout(() => {
      initRaf = window.requestAnimationFrame(updateSize);
    }, window.scrollY < 100 ? 240 : 0);

    const decodeTimer = window.setTimeout(() => {
      [...GROWTH_CARDS.map((c) => c.image), "/images/legacy/mwi-4_1.jpg"].forEach((src) => {
        const pre = new window.Image();
        pre.src = src;
        if (typeof pre.decode === "function") {
          pre.decode().catch(() => {});
        }
      });
    }, 3900);

    const el = sectionRef.current;
    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", updateSize, { passive: true });
    el?.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.clearTimeout(initTimer);
      window.clearTimeout(decodeTimer);
      if (initRaf) window.cancelAnimationFrame(initRaf);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", updateSize);
      el?.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section
      id="growth"
      ref={sectionRef}
      className={`relative rounded-l-[28px] text-white sm:rounded-l-[36px] ${
        isMono ? "bg-[#050505]" : "bg-[#08101C]"
      }`}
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
            className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${
              isMono ? "bg-[#050505]" : "bg-[#08101C]"
            }`}
          >
            <div
              className="absolute inset-0"
              style={{
                background: isMono
                  ? "radial-gradient(circle at 50% 26%, rgba(255, 255, 255, 0.08), transparent 56%), radial-gradient(circle at 78% 72%, rgba(59, 130, 246, 0.08), transparent 50%)"
                  : isLogo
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
          <div
            ref={introRef}
            className="pointer-events-none relative z-10 max-w-md px-6 text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--brand-pill-border)] bg-[var(--brand-pill-bg)] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--brand-dark-accent)] uppercase">
              <Compass className="h-3.5 w-3.5" />
              {mCopy.badge}
            </span>
            <h2 className="mt-3 font-display text-4xl tracking-wide text-white uppercase lg:text-5xl">
              {mCopy.headlinePrefix}{" "}
              <span className="font-editorial font-normal tracking-normal text-[var(--brand-dark-accent)] lowercase italic">
                {mCopy.headlineAccent}
              </span>
            </h2>
            <p className="mt-2 font-mono text-xs text-slate-300">
              {mCopy.subtext}
            </p>
          </div>

          {/* Dark Growth Arc Header */}
          <div
            ref={arcHeaderRef}
            style={{ opacity: 0 }}
            className="pointer-events-auto absolute top-12 z-20 mx-auto max-w-2xl px-4 text-center lg:top-14"
          >
            <span className="inline-flex items-center rounded-full border border-[var(--brand-pill-border)] bg-[var(--brand-pill-bg)] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--brand-dark-accent)] uppercase">
              {mCopy.badge}
            </span>
            <h2 className="mt-3 font-display text-4xl tracking-wide text-white uppercase lg:text-6xl">
              {mCopy.headlinePrefix}{" "}
              <span className="font-editorial font-normal tracking-normal text-[var(--brand-dark-accent)] lowercase italic">
                {mCopy.headlineAccent}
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
                <span>{mCopy.viewLabelPrefix} {activeCard.title}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[42px] items-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10"
              >
                {mCopy.talkLabel}
              </Link>
            </div>
          </div>

          {/* Rising Light "Engineered in Udaipur" Layer (z-20, BELOW the z-30 cards!) */}
          <div
            ref={udaipurBandRef}
            style={{ transform: "translate3d(0, 100%, 0)", willChange: "transform" }}
            className={`absolute inset-0 z-20 flex flex-col justify-between rounded-t-[28px] border-t border-slate-200/80 px-6 pt-12 pb-6 text-slate-900 shadow-[0_-10px_28px_rgba(2,6,23,0.14)] sm:rounded-t-[36px] sm:px-8 lg:px-10 ${
              isMono ? "bg-[#FAFAFA]" : "bg-[#F4F8FB]"
            }`}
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
                  decoding="async"
                  className="h-full w-full object-cover opacity-55"
                />
              <div
                className={
                  isMono
                    ? "absolute inset-0 bg-gradient-to-b from-[#FAFAFA]/90 via-[#FAFAFA]/65 to-[#FAFAFA]/92"
                    : "absolute inset-0 bg-gradient-to-b from-[#F4F8FB]/88 via-[#F4F8FB]/55 to-[#F4F8FB]/88"
                }
              />
            </div>

            <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-10 lg:grid-cols-12">
              <div className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm lg:col-span-5">
                <p className="font-mono text-xs font-semibold tracking-wider text-[var(--brand-light-primary)] uppercase">
                  {mCopy.homeBaseEyebrow}
                </p>
                <h2 className="mt-2 font-display text-4xl tracking-wide text-slate-950 uppercase lg:text-5xl">
                  {mCopy.homeBaseHeadlinePrefix}{" "}
                  <span className="font-editorial font-normal tracking-normal text-[var(--brand-light-primary)] lowercase italic">
                    {mCopy.homeBaseHeadlineAccent}
                  </span>
                </h2>
                <p className="mt-2 font-grotesk text-sm text-slate-700">
                  {mCopy.homeBaseCopy}
                </p>
              </div>

              <div className="grid gap-x-8 gap-y-5 rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm sm:grid-cols-2 lg:col-span-7">
                {mCopy.regions.map((hub) => (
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
            <div className="relative z-10 mx-auto mt-3 h-[268px] w-full max-w-7xl rounded-3xl border border-slate-200/85 bg-white/95 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                <div className="flex items-center gap-2.5 text-xs">
                  <span
                    className={
                      isMono
                        ? "rounded-full bg-zinc-950 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white uppercase"
                        : isLogo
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
                  <span>{mCopy.viewLabelPrefix} {activeCard.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Single Shared 12-Card Overlay (z-30) Spanning Arc -> Drop -> Udaipur Floor */}
          <div className="pointer-events-none absolute inset-0 z-30">
            {localizedCards.map((card, index) => (
              <UnifiedMorphCard
                key={card.id}
                card={card}
                wrapperRef={(el) => {
                  cardWrapRefs.current[index] = el;
                }}
                floorBoundsRef={floorBoundsRef}
                isSelected={activeCard.id === card.id}
                onInspect={(c) => setActiveCardId(c.id)}
                inspectLabel={lang === "hi" ? "Build Dekhein" : "Inspect Build"}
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
              {mCopy.badge}
            </span>
            <h2 className="mt-3 font-display text-4xl tracking-wide text-white uppercase">
              {mCopy.headlinePrefix}{" "}
              <span className="font-editorial font-normal tracking-normal text-[var(--brand-dark-accent)] lowercase italic">
                {mCopy.headlineAccent}
              </span>
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3">
            {localizedCards.slice(0, 8).map((card) => {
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
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover brightness-105"
                  />
                  <div className="relative z-10 m-2.5 rounded-xl border border-white/25 bg-slate-950/85 p-3 text-white">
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

        <div
          className={`rounded-t-[28px] px-6 py-16 text-slate-900 ${
            isMono ? "bg-[#FAFAFA]" : "bg-[#F4F8FB]"
          }`}
        >
          <div className="relative flex h-[240px] flex-col justify-end overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/legacy/mwi-4_1.jpg"
              alt="Engineered in Udaipur"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover brightness-105"
            />
            <div className="relative z-10 m-3 rounded-2xl border border-white/70 bg-white/95 p-5 text-slate-950">
              <p className="font-mono text-[10px] font-semibold text-[var(--brand-light-primary)] uppercase">
                {mCopy.homeBaseEyebrow}
              </p>
              <h2 className="mt-1 font-display text-3xl tracking-wide uppercase">
                {mCopy.homeBaseHeadlinePrefix}{" "}
                <span className="font-editorial font-normal tracking-normal text-[var(--brand-light-primary)] lowercase italic">
                  {mCopy.homeBaseHeadlineAccent}
                </span>
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
