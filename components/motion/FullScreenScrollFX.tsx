"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ForgeMatrixMark,
  WebGLScrollWalls,
} from "@/components/motion/PreIntroScrollWalls";
import { GranolaRouteIntro } from "@/components/motion/GranolaRouteIntro";
import { LaptopZoomShowcase } from "@/components/motion/LaptopZoomShowcase";
import Loader4 from "@/components/ui/loader-4";
import { useBrandPalette } from "@/lib/brand-palette";
import type { GmsPalette } from "@/lib/gms-palettes";
import { cn } from "@/lib/utils";

/*
  COMMENTED OUT PER REQUEST: 3D Particle Carousel Hero imports (restore when re-enabling 3D hero models)
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  MoorlineParticleStage,
  type MoorlinePalette,
  type MoorlineShape,
} from "@/components/motion/MoorlineParticleStage";
import { GMS_BRAND_PALETTES, type GmsPalette } from "@/lib/gms-palettes";
*/

/*
  COMMENTED OUT PER REQUEST: 3D Carousel scenes & state preserved cleanly for easy restore
interface MoorlineScene {
  id: MoorlineShape;
  index: string;
  label: string;
  badge: string;
  proofChip: string;
  headlineLines: [string, string, string];
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  accentHex: string;
  accentInk: string;
  palette: MoorlinePalette;
}

const CLASSIC_MOORLINE_SCENES: MoorlineScene[] = [ ... ];
const LOGO_MOORLINE_SCENES: MoorlineScene[] = [ ... ];
const MONO_MOORLINE_SCENES: MoorlineScene[] = [ ... ];
const ORBIT_PILLS = [ ... ];
*/

type IntroPhase = "preloader" | "dropping" | "ripping" | "vanish" | "done";

export function FullScreenScrollFX({
  showOpeningCurtain = true,
}: {
  palette?: GmsPalette;
  showOpeningCurtain?: boolean;
}) {
  const { mode } = useBrandPalette();

  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [phase, setPhase] = useState<IntroPhase>(
    showOpeningCurtain ? "preloader" : "done"
  );
  const [snapshotReady, setSnapshotReady] = useState(false);
  const matrixStageRef = useRef<HTMLDivElement | null>(null);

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
  // 0.00s - 1.30s: Loader 4 preloader only (black screen)
  // 1.30s - 4.30s: Matrix. drop + bouncing "i" + Web Infotech + curved 3D WebGL scroll walls
  // 4.30s - 6.70s: Granola-style right-to-left physical rolled paper tear revealing live Hero inside
  // 6.70s - 8.65s: Expedia Route 66 crisp fractal archipelago vanish into full live Hero
  useEffect(() => {
    if (!showOpeningCurtain) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const t0 = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(t0);
    }

    const t1 = window.setTimeout(() => setPhase("dropping"), 1300);
    const t2 = window.setTimeout(() => setPhase("ripping"), 4300);
    const t3 = window.setTimeout(() => setPhase("vanish"), 6700);
    const t4 = window.setTimeout(() => setPhase("done"), 8650);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [showOpeningCurtain]);

  return (
    <section
      aria-label="Agency Intro Showcase"
      className="relative overflow-x-clip bg-[#050505] text-white"
    >
      {/* Active Juna-Inspired Laptop Zoom Showcase (Replaces 3D Particle Carousel) */}
      <LaptopZoomShowcase enabled={showOpeningCurtain} />

      {/* COMMENTED OUT PER REQUEST: 3D Particle Carousel Hero (MoorlineParticleStage + 4 Scene Morphs)
        <MoorlineParticleStage
          shape={activeScene.id}
          palette={activeScene.palette}
          className="absolute inset-0 z-0 h-full w-full"
        />
      */}

      {/* Automatic Preloader + Matrix Drop + Torn-Paper Tear + Archipelago Vanish */}
        {showOpeningCurtain &&
          phase !== "done" &&
          (isClient
            ? createPortal(
                <>
                  {(!snapshotReady ||
                    phase === "preloader" ||
                    phase === "dropping") && (
                    <div
                      ref={matrixStageRef}
                      aria-hidden="true"
                      className={cn(
                        "fixed inset-0 z-[195] overflow-hidden select-none",
                        mode !== "logo" ? "bg-[#050505]" : "bg-[#04060A]"
                      )}
                    >
                      <WebGLScrollWalls visible={phase !== "preloader"} />

                      <div className="pointer-events-none relative z-20 flex h-full w-full flex-col items-center justify-center px-6 pt-36 sm:pt-44">
                        <p
                          data-snapshot-text="true"
                          className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[var(--brand-dark-accent)] uppercase sm:text-xs"
                        >
                          Web · Systems · Growth
                        </p>
                      </div>

                      {/* Stage 1 (0s - 1.30s): Pure Black Screen with Loader-4 Grid Only */}
                      <AnimatePresence>
                        {phase === "preloader" && (
                          <motion.div
                            key="loader4"
                            initial={{ opacity: 1 }}
                            exit={{ opacity: 0, scale: 0.92 }}
                            transition={{ duration: 0.25 }}
                            className={
                              mode !== "logo"
                                ? "absolute inset-0 z-40 flex items-center justify-center bg-[#050505]"
                                : "absolute inset-0 z-40 flex items-center justify-center bg-[#04060A]"
                            }
                          >
                            <Loader4 />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Stage 2 (1.30s - 4.30s): Matrix. Drops Along Y-Axis & Settles */}
                      {phase !== "preloader" && (
                        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
                          <ForgeMatrixMark
                            paused={phase !== "dropping"}
                            loop={false}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {phase !== "preloader" && (
                    <GranolaRouteIntro
                      phase={phase}
                      stageRef={matrixStageRef}
                      onSnapshotReady={() => setSnapshotReady(true)}
                    />
                  )}
                </>,
                document.body
              )
            : (
              /* SSR pre-hydration black screen matching Stage 1 so nothing flashes before mount */
              <div
                aria-hidden="true"
                className="fixed inset-0 z-[200] flex items-center justify-center bg-[#050505]"
              >
                <Loader4 />
              </div>
            ))}
    </section>
  );
}
