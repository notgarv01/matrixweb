"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  MoorlineParticleStage,
  type MoorlinePalette,
  type MoorlineShape,
} from "@/components/motion/MoorlineParticleStage";
import {
  ForgeMatrixMark,
  WebGLScrollWalls,
} from "@/components/motion/PreIntroScrollWalls";
import Loader4 from "@/components/ui/loader-4";
import { useBrandPalette } from "@/lib/brand-palette";
import { GMS_BRAND_PALETTES, type GmsPalette } from "@/lib/gms-palettes";
import { cn } from "@/lib/utils";

interface MoorlineScene {
  id: MoorlineShape;
  label: string;
  badge: string;
  headlineLines: [string, string, string];
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  accentHex: string;
  accentInk: string;
  palette: MoorlinePalette;
}

const CLASSIC_MOORLINE_SCENES: MoorlineScene[] = [
  {
    id: "tree",
    label: "Websites",
    badge: "WEB & SOFTWARE",
    headlineLines: ["Websites", "& Stores", "Made Fast"],
    subtitle:
      "Fast company websites, online stores, and custom tools built for your business.",
    ctaLabel: "Explore Work",
    ctaHref: "/services#web-engineering",
    accentHex: "#218EFF",
    accentInk: "#FFFFFF",
    palette: {
      bg: "#01040A",
      coreRgb: "33, 142, 255",
      highlightRgb: "31, 209, 255",
      waterRgb: "31, 209, 255",
    },
  },
  {
    id: "mountain",
    label: "Growth · SEO",
    badge: "DIGITAL GROWTH",
    headlineLines: ["More Leads", "Every", "Week"],
    subtitle:
      "Better Google rankings and search ads that bring real buyer calls.",
    ctaLabel: "See Growth",
    ctaHref: "/services#digital-engagement",
    accentHex: "#FF9D45",
    accentInk: "#0A0604",
    palette: {
      bg: "#0A0604",
      coreRgb: "255, 157, 69",
      highlightRgb: "255, 246, 234",
      waterRgb: "255, 157, 69",
    },
  },
  {
    id: "helix",
    label: "CRM · Tools",
    badge: "OFFICE SYSTEMS",
    headlineLines: ["Leads, Stock", "& Billing", "Together"],
    subtitle:
      "Replace messy spreadsheets with custom CRM, billing, and WhatsApp alerts.",
    ctaLabel: "See Systems",
    ctaHref: "/services#enterprise-systems",
    accentHex: "#2EE59A",
    accentInk: "#020806",
    palette: {
      bg: "#020806",
      coreRgb: "46, 229, 154",
      highlightRgb: "234, 255, 245",
      waterRgb: "46, 229, 154",
    },
  },
  {
    id: "cube",
    label: "24/7 Care",
    badge: "ALWAYS READY",
    headlineLines: ["Support", "When You", "Need Us"],
    subtitle:
      "Direct Udaipur team, daily backups, and 24/7 support when issues come up.",
    ctaLabel: "Start a Project",
    ctaHref: "/contact",
    accentHex: "#38BDF8",
    accentInk: "#030712",
    palette: {
      bg: "#030612",
      coreRgb: "56, 189, 248",
      highlightRgb: "199, 210, 254",
      waterRgb: "99, 102, 241",
    },
  },
];

// Logo Palette Hero Scenes anchored to #2AA4DD/#30BBFB (Cyan), #F9AB19 (Gold), #EC1D3D/#F52029 (Red)
const LOGO_MOORLINE_SCENES: MoorlineScene[] = [
  {
    ...CLASSIC_MOORLINE_SCENES[0],
    accentHex: "#30BBFB",
    accentInk: "#04060A",
    palette: {
      bg: "#02060D",
      coreRgb: "42, 164, 221",
      highlightRgb: "249, 171, 25",
      waterRgb: "48, 187, 251",
    },
  },
  {
    ...CLASSIC_MOORLINE_SCENES[1],
    accentHex: "#F9AB19",
    accentInk: "#070B14",
    palette: {
      bg: "#0A0703",
      coreRgb: "249, 171, 25",
      highlightRgb: "255, 244, 214",
      waterRgb: "236, 29, 61",
    },
  },
  {
    ...CLASSIC_MOORLINE_SCENES[2],
    accentHex: "#EC1D3D",
    accentInk: "#FFFFFF",
    palette: {
      bg: "#0C0407",
      coreRgb: "245, 32, 41",
      highlightRgb: "249, 171, 25",
      waterRgb: "42, 164, 221",
    },
  },
  {
    ...CLASSIC_MOORLINE_SCENES[3],
    accentHex: "#F9AB19",
    accentInk: "#070B14",
    palette: {
      bg: "#05070D",
      coreRgb: "48, 187, 251",
      highlightRgb: "249, 171, 25",
      waterRgb: "245, 32, 41",
    },
  },
];

const ORBIT_PILLS = [
  "Websites",
  "CRM & Leads",
  "ERP & Billing",
  "Online Stores",
  "Google SEO",
  "WhatsApp Alerts",
  "UI Design",
  "24/7 Care",
];

type IntroPhase = "preloader" | "dropping" | "merging" | "done";

export function FullScreenScrollFX({
  showOpeningCurtain = true,
}: {
  palette?: GmsPalette;
  showOpeningCurtain?: boolean;
}) {
  const { mode } = useBrandPalette();
  const scenes = mode === "logo" ? LOGO_MOORLINE_SCENES : CLASSIC_MOORLINE_SCENES;

  const outerTrackRef = useRef<HTMLElement | null>(null);
  const lastScrollSceneRef = useRef<number>(-1);
  const lastScrollTsRef = useRef<number>(0);

  const [viewport, setViewport] = useState({ w: 1280, h: 760 });
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [phase, setPhase] = useState<IntroPhase>(
    showOpeningCurtain ? "preloader" : "done"
  );
  const [sceneIndex, setSceneIndex] = useState(0);

  const openProgress = useMotionValue(showOpeningCurtain ? 0 : 1);

  useLayoutEffect(() => {
    if (showOpeningCurtain) {
      document.documentElement.setAttribute("data-intro-phase", phase);
    } else {
      document.documentElement.removeAttribute("data-intro-phase");
    }
    return () => {
      document.documentElement.removeAttribute("data-intro-phase");
    };
  }, [phase, showOpeningCurtain]);

  // Automatic timed intro sequence:
  // 0.0s - 1.35s: Single-pass Loader 4 only (pure black, header & chatbot hidden)
  // 1.35s - 3.30s: Curved 3D walls fade in while Matrix. drops & Pixar "i" bounces
  // 3.30s - 5.00s: Hold completed Matrix. + curved walls cleanly on screen (~1.7s)
  // 5.00s - 6.50s: Smooth 1.5s dissolve + diagonal fly-merge into Hero
  useEffect(() => {
    if (!showOpeningCurtain) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      openProgress.set(1);
      const t0 = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(t0);
    }

    const t1 = window.setTimeout(() => {
      setPhase("dropping");
    }, 1350);

    let flyControls: ReturnType<typeof animate> | null = null;
    const t2 = window.setTimeout(() => {
      setPhase("merging");
      flyControls = animate(openProgress, 1, {
        duration: 1.5,
        ease: [0.22, 1, 0.36, 1],
        onComplete: () => {
          setPhase("done");
        },
      });
    }, 5000);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      flyControls?.stop();
    };
  }, [openProgress, showOpeningCurtain]);

  // Track viewport and advance Moorline animations cleanly as the user scrolls the Hero
  useEffect(() => {
    const onScroll = () => {
      const track = outerTrackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const maxScroll = Math.max(1, rect.height - vh);
      const p = Math.max(0, Math.min(1, -rect.top / maxScroll));

      if (rect.bottom > 0 && rect.top <= 0) {
        const scrollScene = Math.min(
          scenes.length - 1,
          Math.floor(p * scenes.length)
        );
        if (scrollScene !== lastScrollSceneRef.current) {
          lastScrollSceneRef.current = scrollScene;
          lastScrollTsRef.current = Date.now();
          setSceneIndex(scrollScene);
        }
      } else if (rect.top > 0) {
        lastScrollSceneRef.current = -1;
      }
    };

    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
      onScroll();
    };

    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [scenes.length]);

  // Continuous multi-animation auto-morph every 4.2s when idle
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      if (Date.now() - lastScrollTsRef.current < 3000) return;
      setSceneIndex((prev) => (prev + 1) % scenes.length);
    }, 4200);

    return () => window.clearInterval(id);
  }, [scenes.length]);

  // Automatic Forge dissolve + diagonal corner fly-merge curves
  const curtainOpacity = useTransform(openProgress, [0, 0.25, 0.9], [1, 1, 0]);
  const metaFadeOpacity = useTransform(openProgress, [0, 0.35], [1, 0]);
  const heroRevealOpacity = useTransform(openProgress, [0.15, 0.85], [0, 1]);
  const heroRevealScale = useTransform(openProgress, [0.15, 0.92], [1.05, 1]);
  const badgeOpacity = useTransform(openProgress, [0.84, 1], [0, 1]);

  const isDesktop = viewport.w >= 1024;
  const containerW = Math.min(
    1280,
    Math.max(320, viewport.w - (viewport.w >= 1280 ? 80 : 48))
  );
  const badgeCenterX = isDesktop
    ? -(containerW / 2 - 48)
    : -(viewport.w / 2 - 44);
  const badgeCenterY = isDesktop
    ? -(viewport.h / 2 - 110)
    : -(viewport.h / 2 - 112);

  const flyX = useTransform(openProgress, [0, 0.92], [0, badgeCenterX]);
  const flyY = useTransform(openProgress, [0, 0.92], [0, badgeCenterY]);
  const flyScale = useTransform(openProgress, [0, 0.92], [1, 0.22]);
  const flyOpacity = useTransform(openProgress, [0, 0.78, 0.94], [1, 1, 0]);

  const activeScene = scenes[sceneIndex] ?? scenes[0];
  void GMS_BRAND_PALETTES;

  return (
    <section
      ref={outerTrackRef}
      aria-label="Agency Intro Showcase"
      style={{
        backgroundColor: activeScene.palette.bg,
        color: "#FFFFFF",
      }}
      className={cn(
        "relative overflow-x-clip border-b border-white/10 transition-colors duration-700",
        showOpeningCurtain ? "h-[240vh]" : ""
      )}
    >
      <div
        className={cn(
          showOpeningCurtain ? "sticky top-0 h-screen overflow-hidden" : "relative"
        )}
      >
        {/* Main Moorline Multi-Shape 3D Particle Hero Stage */}
        <motion.div
          style={
            showOpeningCurtain
              ? {
                  opacity: heroRevealOpacity,
                  scale: heroRevealScale,
                  willChange: "transform, opacity",
                }
              : undefined
          }
          className="relative z-10 flex min-h-screen w-full flex-col justify-between overflow-hidden px-6 pt-24 pb-8 select-none sm:px-10 lg:pb-10 xl:px-12"
        >
          <MoorlineParticleStage
            shape={activeScene.id}
            palette={activeScene.palette}
            className="absolute inset-0 z-0 h-full w-full"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/85 via-transparent to-black/40"
          />

          {/* Orbiting Frosted-Glass Capability Pills Around Center Sculpture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] hidden items-center justify-center overflow-hidden lg:flex"
          >
            <div className="relative h-72 w-[780px]">
              {ORBIT_PILLS.map((pill, idx) => {
                const delay = -(idx * (18 / ORBIT_PILLS.length));
                return (
                  <motion.span
                    key={pill}
                    animate={{
                      x: [-340, 0, 340, 0, -340],
                      y: [0, 44, 0, -36, 0],
                      scale: [0.78, 1.05, 0.78, 0.65, 0.78],
                      opacity: [0.35, 0.9, 0.35, 0.16, 0.35],
                    }}
                    transition={{
                      duration: 18,
                      repeat: Infinity,
                      ease: "linear",
                      delay,
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-white/90 uppercase shadow-lg backdrop-blur-md"
                  >
                    {pill}
                  </motion.span>
                );
              })}
            </div>
          </div>

          {/* Top Bar */}
          <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start justify-start">
            <motion.div
              style={{
                opacity: showOpeningCurtain ? badgeOpacity : 1,
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="inline-flex items-center gap-1.5 font-avant text-xs font-extrabold tracking-tight text-white">
                <span>Matrix Web Infotech</span>
                <span
                  className="inline-block h-1.5 w-1.5 rounded-[2px] transition-colors duration-500"
                  style={{ backgroundColor: activeScene.accentHex }}
                />
              </span>
            </motion.div>
          </div>

          {/* Bottom Split + Moorline Multi-Animation Switcher */}
          <div className="relative z-10 mx-auto mt-auto flex w-full max-w-7xl flex-col gap-6">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScene.id}
                    initial={{ opacity: 0, filter: "blur(8px)", x: -12 }}
                    animate={{ opacity: 1, filter: "blur(0px)", x: 0 }}
                    exit={{ opacity: 0, filter: "blur(6px)", x: 10 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3.5 py-1.5 backdrop-blur-md">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: activeScene.accentHex,
                          boxShadow: `0 0 8px ${activeScene.accentHex}`,
                        }}
                      />
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-slate-100 uppercase">
                        {activeScene.badge}
                      </span>
                    </div>

                    <h1 className="font-editorial text-5xl leading-[0.94] tracking-tight text-white sm:text-7xl xl:text-[5rem]">
                      {activeScene.headlineLines[0]}
                      <br />
                      {activeScene.headlineLines[1]}
                      <br />
                      <span style={{ color: activeScene.accentHex }}>
                        {activeScene.headlineLines[2]}
                      </span>
                    </h1>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="max-w-sm space-y-4">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeScene.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                    className="text-sm leading-relaxed text-slate-200/90 sm:text-[15px]"
                  >
                    {activeScene.subtitle}
                  </motion.p>
                </AnimatePresence>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={activeScene.ctaHref}
                    style={{
                      backgroundColor: activeScene.accentHex,
                      color: activeScene.accentInk,
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <span>{activeScene.ctaLabel}</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-slate-100"
                  >
                    <span>Talk to Us</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-start gap-2 border-t border-white/10 pt-4">
              {scenes.map((scene, idx) => {
                const isActive = idx === sceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setSceneIndex(idx)}
                    style={
                      isActive
                        ? {
                            borderColor: scene.accentHex,
                            backgroundColor: `${scene.accentHex}22`,
                            color: "#FFFFFF",
                          }
                        : undefined
                    }
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all",
                      isActive
                        ? "shadow-sm"
                        : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
                    )}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: scene.accentHex }}
                    />
                    <span>{scene.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Automatic Preloader + Dissolving Black Curtain + Curved 3D Walls + Matrix. Fly-Merge (portaled to body above Header/Chatbot) */}
        {showOpeningCurtain &&
          phase !== "done" &&
          (isClient
            ? createPortal(
                <div
                  aria-hidden="true"
                  className={cn(
                    "fixed inset-0 z-[200] overflow-hidden",
                    phase === "merging"
                      ? "pointer-events-none"
                      : "pointer-events-auto"
                  )}
                >
                  {/* Solid Black Curtain + Floodesign-Style Curved 3D WebGL Scroll Walls */}
                  <motion.div
                    style={{ opacity: curtainOpacity }}
                    className="absolute inset-0 bg-[#04060A]"
                  >
                    <WebGLScrollWalls
                      openProgress={openProgress}
                      visible={phase !== "preloader"}
                    />

                    <motion.div
                      style={{ opacity: metaFadeOpacity }}
                      className="pointer-events-none relative z-20 flex h-full w-full flex-col items-center justify-center px-6 pt-36 sm:pt-44"
                    >
                      <p className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[var(--brand-dark-accent)] uppercase sm:text-xs">
                        Web · Systems · Growth
                      </p>
                    </motion.div>
                  </motion.div>

                  {/* Stage 1 (0s - 1.35s): Pure Black Screen with Large Loader-4 Grid Only */}
                  <AnimatePresence>
                    {phase === "preloader" && (
                      <motion.div
                        key="loader4"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.25 }}
                        className="absolute inset-0 z-40 flex items-center justify-center bg-[#04060A]"
                      >
                        <Loader4 />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Stage 2 (1.35s+): Matrix. Drops Visibly From Top Y-Axis & Merges Into Hero Corner */}
                  {phase !== "preloader" && (
                    <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
                      <motion.div
                        style={{
                          x: flyX,
                          y: flyY,
                          scale: flyScale,
                          opacity: flyOpacity,
                          willChange: "transform, opacity",
                        }}
                      >
                        <ForgeMatrixMark
                          paused={phase !== "dropping"}
                          loop={false}
                        />
                      </motion.div>
                    </div>
                  )}
                </div>,
                document.body
              )
            : (
              /* SSR pre-hydration black screen matching Stage 1 so nothing flashes before mount */
              <div
                aria-hidden="true"
                className="fixed inset-0 z-[200] flex items-center justify-center bg-[#04060A]"
              >
                <Loader4 />
              </div>
            ))}
      </div>
    </section>
  );
}
