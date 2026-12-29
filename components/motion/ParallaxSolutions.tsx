"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Maximize2,
  X,
} from "lucide-react";
import { useBrandPalette } from "@/lib/brand-palette";

interface SolutionCardItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  shortLine: string;
  bullets: string[];
  image: string;
  href: string;
  accentHex: string;
  logoAccentHex: string;
  /** [col (-1 | 0 | 1), row (0 | 1)] in the 3x2 Juna wall */
  spot: [number, number];
}

// Center card [0, 0] ("Business Websites") starts full-bleed zoomed in,
// then shrinks inward to reveal all 6 cards in a 3x2 architectural grid.
const SOLUTIONS: SolutionCardItem[] = [
  {
    id: "systems",
    index: "02",
    tag: "Systems",
    title: "Smart Work Tools",
    shortLine: "Billing, stock, and customer CRM in one place.",
    bullets: ["CRM & Billing", "Auto Reports", "Cloud Sync"],
    image: "/images/custom/matrix-erp-showcase.jpg",
    href: "/services#enterprise-systems",
    accentHex: "#22D3EE",
    logoAccentHex: "#30BBFB",
    spot: [-1, 0],
  },
  {
    id: "websites",
    index: "01",
    tag: "Websites",
    title: "Business Websites",
    shortLine: "Fast sites that open clean on every phone.",
    bullets: ["Mobile Friendly", "Fast Load", "SEO Ready"],
    image: "/images/custom/matrix-hero-showcase.jpg",
    href: "/services#web-engineering",
    accentHex: "#38BDF8",
    logoAccentHex: "#F9AB19",
    spot: [0, 0],
  },
  {
    id: "marketing",
    index: "03",
    tag: "Growth",
    title: "More Customers",
    shortLine: "Google rank and ads that bring real calls.",
    bullets: ["Google SEO", "Ad Campaigns", "Social Reach"],
    image: "/images/custom/matrix-crm-showcase.jpg",
    href: "/services#digital-engagement",
    accentHex: "#F472B6",
    logoAccentHex: "#FF5A65",
    spot: [1, 0],
  },
  {
    id: "stores",
    index: "04",
    tag: "Stores",
    title: "Online Stores",
    shortLine: "Simple shops with UPI and card checkout.",
    bullets: ["Easy Cart", "UPI & Cards", "Order Alerts"],
    image: "/images/custom/matrix-shop-showcase.jpg",
    href: "/services#web-engineering",
    accentHex: "#38BDF8",
    logoAccentHex: "#F9AB19",
    spot: [-1, 1],
  },
  {
    id: "design",
    index: "05",
    tag: "Branding",
    title: "Clean Design",
    shortLine: "Modern screens and logos people trust.",
    bullets: ["UI Screens", "Logo & Kit", "Motion Polish"],
    image: "/images/custom/matrix-brand-identity.jpg",
    href: "/services#digital-engagement",
    accentHex: "#A78BFA",
    logoAccentHex: "#FF5A65",
    spot: [0, 1],
  },
  {
    id: "support",
    index: "06",
    tag: "24/7 Care",
    title: "24/7 Support",
    shortLine: "Daily backups, speed updates, and direct support anytime.",
    bullets: ["Daily Backup", "Security Lock", "Direct Phone"],
    image: "/images/custom/matrix-udaipur-studio.jpg",
    href: "/services#it-consulting",
    accentHex: "#22D3EE",
    logoAccentHex: "#30BBFB",
    spot: [1, 1],
  },
];

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function ParallaxSolutions() {
  const { mode } = useBrandPalette();
  const isLogo = mode === "logo";
  const wallRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [previewItem, setPreviewItem] = useState<SolutionCardItem | null>(null);

  // Juna Ardoise wall scroll engine: log-scale zoom-out + opposing column parallax
  useEffect(() => {

    const wall = wallRef.current;
    const grid = gridRef.current;
    if (!wall || !grid) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let targetX = 0;
    let currentX = 0;
    let rafId = 0;
    let lastTime = performance.now();
    let metrics = {
      gw: 0,
      gh: 0,
      cardW: 0,
      paneH: 0,
      captionH: 62,
      rowStep: 0,
      initZoom: 1,
      maxScroll: 1,
      isDesktop: false,
    };

    const measureMetrics = () => {
      const gw = grid.clientWidth;
      const gh = grid.clientHeight;
      const isDesktop = window.innerWidth >= 768;
      if (!gw || !gh || !isDesktop) {
        metrics.isDesktop = false;
        return;
      }

      const gap = 28;
      const padX = Math.min(80, gw * 0.05);
      const maxCardWByHeight = ((gh - 220) / 2) / 0.625;
      const cardW = Math.min((gw - padX * 2 - gap * 2) / 3, maxCardWByHeight);
      const paneH = cardW * 0.625;
      const captionH = 62;
      const rowStep = paneH + captionH + 22;
      const initZoom = Math.max(gw / cardW, gh / paneH) * 1.004;
      const maxScroll = Math.max(1, wall.offsetHeight - grid.offsetHeight);

      metrics = {
        gw,
        gh,
        cardW,
        paneH,
        captionH,
        rowStep,
        initZoom,
        maxScroll,
        isDesktop: true,
      };

      SOLUTIONS.forEach((_, i) => {
        const el = cardRefs.current[i];
        if (el) el.style.width = `${cardW}px`;
      });
    };

    const applyWallTransforms = (x: number) => {
      if (!metrics.isDesktop || !metrics.gw || !metrics.gh) return;
      const { gw, gh, cardW, paneH, captionH, rowStep, initZoom } = metrics;
      const gap = 28;

      // Phase 1 (x = 0..0.52): Exponential log-space zoom-out from full-bleed to 1:1
      const e = clamp(x / 0.52, 0, 1);
      const smoothE = e * e * (3 - 2 * e);
      const cubicE = 1 - Math.pow(1 - e, 3);
      const zoomOutMix = smoothE * 0.55 + cubicE * 0.45;
      const scale = prefersReduced
        ? 1
        : Math.exp(Math.log(initZoom) * (1 - zoomOutMix));

      // Keep Card 01 centered (u=0) while zoomed in, then settle into 3x2 rows as it zooms out
      const centerLift = prefersReduced ? 0 : 0.5 * (1 - zoomOutMix);

      // Phase 2 (x = 0.34..1.0): Bounded opposing vertical column parallax
      const driftRaw = clamp((x - 0.34) / 0.66, 0, 1);
      const drift = driftRaw * driftRaw * (3 - 2 * driftRaw);
      const captionOpacity = prefersReduced ? 1 : smoothstep(1.5, 1.04, scale);

      SOLUTIONS.forEach((item, i) => {
        const el = cardRefs.current[i];
        const cap = captionRefs.current[i];
        if (!el) return;

        const [col, row] = item.spot;
        const baseRow = row - 0.5 + centerLift;
        const colX = col * (cardW + gap);

        const parallaxOffset = prefersReduced
          ? 0
          : col === 0
            ? (-28 + drift * 44) * zoomOutMix
            : (32 - drift * 52) * zoomOutMix;

        const u = baseRow * rowStep + parallaxOffset - captionH * 0.45 * zoomOutMix;
        const tx = gw / 2 + scale * (colX - cardW / 2);
        const ty = gh / 2 + scale * (u - paneH / 2);

        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(
          2
        )}px, 0) scale(${scale.toFixed(5)})`;

        if (cap) {
          cap.style.opacity = captionOpacity.toFixed(3);
        }
      });
    };

    const syncTarget = () => {
      const rect = wall.getBoundingClientRect();
      targetX = clamp(-rect.top / metrics.maxScroll, 0, 1);
    };

    const scheduleTick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    function tick(now: number) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      syncTarget();
      if (prefersReduced) {
        currentX = 1;
        applyWallTransforms(currentX);
        rafId = 0;
        return;
      }

      const diff = targetX - currentX;
      currentX += diff * (1 - Math.exp(-dt * 7.5));
      applyWallTransforms(currentX);

      if (Math.abs(diff) > 0.00025) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        applyWallTransforms(currentX);
        rafId = 0;
      }
    }

    measureMetrics();
    syncTarget();
    currentX = prefersReduced ? 1 : targetX;
    applyWallTransforms(currentX);

    const handleResize = () => {
      measureMetrics();
      syncTarget();
      applyWallTransforms(currentX);
    };

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!previewItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewItem(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [previewItem]);

  const handleQuickPreview = useCallback((item: SolutionCardItem) => {
    setPreviewItem(item);
  }, []);

  return (
    <section
      id="solutions"
      className="relative rounded-t-[28px] bg-[#0A111E] pt-14 pb-8 text-white sm:rounded-t-[36px] sm:pt-16"
    >
      {/* Top Header */}
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="max-w-xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-[var(--brand-dark-accent)] uppercase">
            Our Work
          </p>
          <h2 className="mt-2 font-display text-4xl tracking-wide text-white uppercase sm:text-5xl lg:text-6xl">
            What We Make{" "}
            <span className="font-editorial font-normal tracking-normal text-[var(--brand-dark-accent)] lowercase italic">
              for your business
            </span>
          </h2>
        </div>
      </div>

      {/* Desktop Juna Ardoise Sticky Zoom-Out Wall (3x2 Cards) */}
          <div ref={wallRef} className="relative mt-4 hidden md:block md:h-[290svh]">
            <div
              ref={gridRef}
              className="sticky top-0 h-screen w-full overflow-hidden"
            >
              {SOLUTIONS.map((item, i) => (
                <div
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  style={{
                    transformOrigin: "0 0",
                    willChange: "transform",
                    backfaceVisibility: "hidden",
                    contain: "layout style",
                  }}
                  className="group absolute top-0 left-0"
                >
                  <div className="relative aspect-[8/5] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#121B2E] shadow-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover brightness-105 transition-transform duration-700 group-hover:scale-105"
                    />

                    <button
                      type="button"
                      onClick={() => handleQuickPreview(item)}
                      aria-label={`Quick preview ${item.title}`}
                      className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-slate-950/60 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 hover:bg-slate-950"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Caption fades in smoothly as scale nears 1.0 */}
                  <div
                    ref={(el) => {
                      captionRefs.current[i] = el;
                    }}
                    className="mt-3 flex items-start justify-between gap-3 px-1"
                  >
                    <div className="min-w-0">
                      <span
                        className="font-mono text-[10px] font-semibold tracking-wider uppercase"
                        style={{ color: isLogo ? item.logoAccentHex : item.accentHex }}
                      >
                        {item.index} · {item.tag}
                      </span>
                      <h3 className="mt-0.5 truncate font-display text-2xl tracking-wide text-white uppercase">
                        {item.title}
                      </h3>
                    </div>

                    <Link
                      href={item.href}
                      aria-label={`Explore ${item.title}`}
                      className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:border-[var(--brand-dark-accent)] hover:bg-[var(--brand-dark-accent)] hover:text-[var(--brand-dark-accent-ink)]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="mx-auto mt-10 grid max-w-7xl gap-6 px-6 pb-10 sm:grid-cols-2 md:hidden">
            {SOLUTIONS.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-white/15 bg-[#121B2E] p-3"
              >
                <div className="relative aspect-[8/5] overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover brightness-105"
                  />
                  <button
                    type="button"
                    onClick={() => handleQuickPreview(item)}
                    aria-label={`Quick preview ${item.title}`}
                    className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/65 text-white backdrop-blur-md"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex items-end justify-between gap-3 px-2 pt-4 pb-2">
                  <div>
                    <span
                      className="font-mono text-[10px] font-semibold uppercase"
                      style={{ color: isLogo ? item.logoAccentHex : item.accentHex }}
                    >
                      {item.index} · {item.tag}
                    </span>
                    <h3 className="mt-0.5 font-display text-2xl text-white uppercase">
                      {item.title}
                    </h3>
                  </div>
                  <Link
                    href={item.href}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-[#121B2E] text-white shadow-2xl"
            >
              <div className="relative h-60 w-full overflow-hidden sm:h-68">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewItem.image}
                  alt={previewItem.title}
                  className="h-full w-full object-cover brightness-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121B2E] via-[#121B2E]/50 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close preview"
                  className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/70 text-white backdrop-blur-md hover:bg-slate-950"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[var(--brand-dark-accent)] uppercase">
                    {previewItem.index} · {previewItem.tag}
                  </span>
                  <h3 className="mt-0.5 font-display text-4xl tracking-wide text-white uppercase">
                    {previewItem.title}
                  </h3>
                </div>
              </div>

              <div className="p-7">
                <p className="font-grotesk text-base leading-relaxed text-slate-300">
                  {previewItem.shortLine}
                </p>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                  {previewItem.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5"
                    >
                      <Check
                        className="h-4 w-4 shrink-0"
                        style={{
                          color: isLogo ? previewItem.logoAccentHex : previewItem.accentHex,
                        }}
                      />
                      <span className="font-avant text-xs font-bold text-white">
                        {bullet}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <Link
                    href="/contact"
                    onClick={() => setPreviewItem(null)}
                    className="rounded-full border border-white/20 px-4 py-2 font-avant text-xs font-bold text-white hover:bg-white/10"
                  >
                    Talk to Team
                  </Link>
                  <Link
                    href={previewItem.href}
                    onClick={() => setPreviewItem(null)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-dark-accent)] px-5 py-2 font-avant text-xs font-bold text-[var(--brand-dark-accent-ink)] hover:bg-[var(--brand-dark-accent-hover)]"
                  >
                    <span>Open Service</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
