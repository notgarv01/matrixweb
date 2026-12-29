"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Maximize2,
  X,
} from "lucide-react";

interface SimpleStage {
  number: string;
  title: string;
  cadence: string;
  shortLine: string;
  image: string;
  deliverables: string[];
}

const SIMPLE_STAGES: SimpleStage[] = [
  {
    number: "01",
    title: "We Plan",
    cadence: "Week 1",
    shortLine:
      "A quick call to understand your business, what your customers ask for, and a clear step-by-step plan.",
    image: "/images/legacy/header.jpg",
    deliverables: [
      "Understand what your business needs",
      "Check your old site",
      "Clear plan & timeline",
    ],
  },
  {
    number: "02",
    title: "We Design",
    cadence: "Week 2",
    shortLine:
      "Clean pages easy to tap on any phone, paired with a live preview link you approve before coding.",
    image: "/images/legacy/graphic-designerp.jpg",
    deliverables: [
      "Clean pages easy on phone",
      "Right colors & buttons",
      "Live preview to test",
    ],
  },
  {
    number: "03",
    title: "We Build",
    cadence: "Weeks 2 - 4",
    shortLine:
      "Fast website, online store, and work tools like leads, billing, and WhatsApp tested on every screen.",
    image: "/images/legacy/Slider-1.jpg",
    deliverables: [
      "Fast website & smooth motion",
      "Leads, billing & WhatsApp sync",
      "Tested on every screen",
    ],
  },
  {
    number: "04",
    title: "We Grow",
    cadence: "Ongoing",
    shortLine:
      "Safe launch, Google search and ads setup, daily backups, and fast 24/7 help on call or WhatsApp.",
    image: "/images/legacy/Digital-Marketing.jpg",
    deliverables: [
      "Safe launch",
      "Google search & ads setup",
      "Daily backups & fast help",
    ],
  },
];

interface LutPoint {
  x: number;
  y: number;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export function ProcessCanvasSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const ghostRef = useRef<SVGPathElement | null>(null);
  const inkRef = useRef<SVGPathElement | null>(null);
  const tipRef = useRef<SVGCircleElement | null>(null);
  const knotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [selectedStage, setSelectedStage] = useState<SimpleStage | null>(null);

  const measureAndSync = useCallback(() => {
    const track = trackRef.current;
    const ghost = ghostRef.current;
    const ink = inkRef.current;
    const tip = tipRef.current;
    if (!track || !ghost || !ink || !tip) return null;

    const width = track.offsetWidth;
    const height = track.offsetHeight;
    if (!width || !height) return null;

    const isNarrow =
      window.innerWidth <= 760 ||
      window.innerWidth / Math.max(1, window.innerHeight) < 1.05;
    const inset = isNarrow ? 14 : width * 0.07;

    const knots: [number, number][] = stepRefs.current.map((stepEl, i) => {
      const x = i % 2 === 1 ? width - inset : inset;
      const y = stepEl
        ? stepEl.offsetTop + stepEl.offsetHeight / 2
        : (height / 4) * (i + 0.5);
      const circle = knotRefs.current[i];
      if (circle) {
        circle.setAttribute("cx", String(x));
        circle.setAttribute("cy", String(y));
      }
      return [x, y];
    });

    const waypoints: [number, number][] = [
      [width / 2, 0],
      ...knots,
      [width / 2, height],
    ];

    let d = `M${waypoints[0][0]},${waypoints[0][1]}`;
    for (let i = 1; i < waypoints.length; i++) {
      const [x0, y0] = waypoints[i - 1];
      const [x1, y1] = waypoints[i];
      const dy = (y1 - y0) * 0.72;
      d += `C${x0},${y0 + dy} ${x1},${y1 - dy} ${x1},${y1}`;
    }

    ghost.setAttribute("d", d);
    ink.setAttribute("d", d);

    const totalLen = ink.getTotalLength();
    ink.style.strokeDasharray = String(totalLen);

    const samples = 300;
    const lut: LutPoint[] = Array.from({ length: samples + 1 }, (_, i) => {
      const pt = ink.getPointAtLength((totalLen * i) / samples);
      return { x: pt.x, y: pt.y };
    });

    const numMetrics = stepRefs.current.map((stepEl, i) => {
      const numEl = numRefs.current[i];
      return {
        top: (stepEl?.offsetTop ?? 0) + (numEl?.offsetTop ?? 0),
        height: numEl?.offsetHeight || 1,
      };
    });

    return { height, knots, totalLen, lut, numMetrics };
  }, []);

  useEffect(() => {
    let geometry = measureAndSync();
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let targetY = 0;
    let activeY = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const applyY = (y: number) => {
      if (!geometry) return;
      const ink = inkRef.current;
      const tip = tipRef.current;
      if (!ink || !tip) return;

      const { knots, totalLen, lut, numMetrics } = geometry;
      const idx = lut.findIndex((pt) => pt.y >= y);
      const pIdx = idx < 0 ? lut.length - 1 : idx;
      const prevPt = lut[Math.max(0, pIdx - 1)];
      const nextPt = lut[pIdx];
      const frac =
        nextPt.y > prevPt.y
          ? clamp((y - prevPt.y) / (nextPt.y - prevPt.y), 0, 1)
          : 0;
      const progress = (Math.max(0, pIdx - 1) + frac) / (lut.length - 1);

      ink.style.strokeDashoffset = String(totalLen * (1 - progress));
      tip.setAttribute("cx", String(prevPt.x + (nextPt.x - prevPt.x) * frac));
      tip.setAttribute("cy", String(y));

      knots.forEach(([, ky], i) => {
        const knot = knotRefs.current[i];
        if (knot) {
          const isOn = y >= ky - 6;
          knot.style.fill = isOn ? "var(--brand-light-primary)" : "#FFFFFF";
          knot.style.stroke = isOn ? "var(--brand-light-primary)" : "#CBD5E1";
        }

        const stepEl = stepRefs.current[i];
        if (stepEl) {
          stepEl.dataset.active = y >= ky - 120 ? "1" : "0";
        }

        const numEl = numRefs.current[i];
        const metric = numMetrics[i];
        if (numEl && metric) {
          const q = prefersReduced
            ? 1
            : clamp((y - metric.top + metric.height * 0.5) / metric.height, 0, 1);
          numEl.style.setProperty("--q", q.toFixed(3));
        }
      });
    };

    const syncTarget = () => {
      if (!geometry) {
        geometry = measureAndSync();
        if (!geometry) return;
      }
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      targetY = prefersReduced
        ? geometry.height
        : clamp(window.innerHeight * 0.66 - rect.top, 0, geometry.height);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      syncTarget();

      if (prefersReduced) {
        activeY = targetY;
        applyY(activeY);
        rafId = 0;
        return;
      }

      const diff = targetY - activeY;
      activeY += diff * (1 - Math.exp(-dt * 9.5));
      applyY(activeY);

      if (Math.abs(diff) > 0.25) {
        rafId = requestAnimationFrame(tick);
      } else {
        activeY = targetY;
        applyY(activeY);
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      geometry = measureAndSync();
      syncTarget();
      activeY = targetY;
      applyY(activeY);
    };

    syncTarget();
    activeY = targetY;
    applyY(activeY);
    document.fonts?.ready.then(handleResize);

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", handleResize);
    };
  }, [measureAndSync]);

  useEffect(() => {
    if (!selectedStage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedStage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedStage]);

  const currentIdx = selectedStage
    ? SIMPLE_STAGES.findIndex((s) => s.number === selectedStage.number)
    : -1;

  return (
    <section
      id="process"
      className="relative rounded-t-[28px] bg-white pt-24 pb-20 text-slate-900 sm:rounded-t-[36px] sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-[var(--brand-light-primary)] uppercase">
            How We Work
          </p>
          <h2 className="mt-2 font-display text-5xl tracking-wide text-slate-950 uppercase sm:text-6xl lg:text-7xl">
            4 Simple Steps{" "}
            <span className="font-editorial font-normal tracking-normal text-[var(--brand-light-primary)] lowercase italic">
              to go live
            </span>
          </h2>
        </div>

        {/* Juna Winding Cubic Bezier Track + Alternating Left/Right Steps */}
        <div ref={trackRef} className="relative mt-10 sm:mt-14">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <path
              ref={ghostRef}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth={3}
              strokeLinecap="round"
            />
            <path
              ref={inkRef}
              fill="none"
              stroke="var(--brand-light-primary)"
              strokeWidth={3}
              strokeLinecap="round"
            />
            {SIMPLE_STAGES.map((stage, i) => (
              <circle
                key={stage.number}
                ref={(el) => {
                  knotRefs.current[i] = el;
                }}
                r={8}
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth={3}
                style={{ transition: "fill 0.45s ease, stroke 0.45s ease" }}
              />
            ))}
            <circle ref={tipRef} r={9} fill="var(--brand-light-primary)" />
          </svg>

          {SIMPLE_STAGES.map((stage, i) => {
            const isEven = i % 2 === 1;
            const words = stage.title.split(" ");

            return (
              <div
                key={stage.number}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-active="0"
                className={`group/step relative flex min-h-[420px] items-center md:h-[68svh] md:min-h-[460px] ${
                  isEven
                    ? "justify-end pr-10 pl-4 md:pr-[calc(7%+76px)] md:pl-0"
                    : "justify-start pr-4 pl-10 md:pr-0 md:pl-[calc(7%+76px)]"
                }`}
              >
                {/* Text Block Revealed on Scroll */}
                <div className="relative z-10 w-full max-w-[490px] pt-16 md:pt-0">
                  <small className="block font-mono text-xs font-semibold tracking-wider text-[var(--brand-light-primary)] uppercase opacity-0 translate-y-3.5 transition-all duration-700 delay-100 ease-[cubic-bezier(0.2,0.7,0.1,1)] group-data-[active=1]/step:translate-y-0 group-data-[active=1]/step:opacity-100">
                    {stage.cadence}
                  </small>

                  <h3
                    aria-label={stage.title}
                    className="mt-2 font-display text-5xl tracking-wide text-slate-950 uppercase sm:text-6xl lg:text-7xl"
                  >
                    {words.map((word, wIdx) => (
                      <span
                        key={`${stage.number}-${wIdx}`}
                        aria-hidden="true"
                        className="mr-[0.22em] inline-block overflow-hidden py-[0.04em] align-bottom"
                      >
                        <span
                          style={{ transitionDelay: `${wIdx * 70}ms` }}
                          className="inline-block translate-y-[125%] transition-transform duration-900 ease-[cubic-bezier(0.16,0.84,0.2,1)] group-data-[active=1]/step:translate-y-0"
                        >
                          {word}
                        </span>
                      </span>
                    ))}
                  </h3>

                  <p className="mt-3 font-grotesk text-base leading-relaxed text-slate-600 opacity-0 translate-y-3.5 transition-all duration-700 delay-250 ease-[cubic-bezier(0.2,0.7,0.1,1)] group-data-[active=1]/step:translate-y-0 group-data-[active=1]/step:opacity-100 sm:text-lg">
                    {stage.shortLine}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedStage(stage)}
                    className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 font-avant text-xs font-bold text-slate-800 opacity-0 translate-y-3 shadow-xs transition-all duration-700 delay-300 hover:border-[var(--brand-light-primary)] hover:text-[var(--brand-light-primary)] group-data-[active=1]/step:translate-y-0 group-data-[active=1]/step:opacity-100"
                  >
                    <span>See Step {stage.number} details</span>
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Giant Step Numeral with Top-to-Bottom Clip-Path Scroll Wipe */}
                <div
                  ref={(el) => {
                    numRefs.current[i] = el;
                  }}
                  aria-hidden="true"
                  style={{ "--q": "0" } as React.CSSProperties}
                  className={`pointer-events-none absolute select-none font-display text-[92px] leading-[0.8] font-normal tracking-tight md:top-1/2 md:-translate-y-1/2 md:text-[clamp(150px,18vw,280px)] ${
                    isEven
                      ? "top-8 left-10 md:right-auto md:left-[12%]"
                      : "top-8 right-10 md:right-[12%] md:left-auto"
                  }`}
                >
                  <span className="block text-slate-200">{stage.number}</span>
                  <span
                    style={{
                      clipPath:
                        "inset(0 0 calc(100% - var(--q, 0) * 100%) 0)",
                    }}
                    className="absolute inset-0 block text-[var(--brand-light-primary)]"
                  >
                    {stage.number}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stage Details Modal */}
      <AnimatePresence>
        {selectedStage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="stage-popup-title"
            style={{ perspective: "1000px" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSelectedStage(null)}
              className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm"
            />

            <motion.div
              key={selectedStage.number}
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="relative h-48 w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedStage.image}
                  alt={selectedStage.title}
                  className="h-full w-full object-cover brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                <button
                  type="button"
                  aria-label="Close stage details"
                  onClick={() => setSelectedStage(null)}
                  className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-sm hover:bg-white"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="font-mono text-[11px] font-semibold text-[var(--brand-dark-accent)] uppercase">
                    Step {selectedStage.number} · {selectedStage.cadence}
                  </span>
                  <h3
                    id="stage-popup-title"
                    className="font-avant text-2xl font-bold"
                  >
                    {selectedStage.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-4 p-6">
                <p className="font-grotesk text-sm text-slate-600">
                  {selectedStage.shortLine}
                </p>

                <ul className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  {selectedStage.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-900"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-light-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={currentIdx <= 0}
                      onClick={() => {
                        if (currentIdx > 0) {
                          setSelectedStage(SIMPLE_STAGES[currentIdx - 1]);
                        }
                      }}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      disabled={currentIdx >= SIMPLE_STAGES.length - 1}
                      onClick={() => {
                        if (currentIdx < SIMPLE_STAGES.length - 1) {
                          setSelectedStage(SIMPLE_STAGES[currentIdx + 1]);
                        }
                      }}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
                    >
                      <span>Next</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <Link
                    href="/contact"
                    onClick={() => setSelectedStage(null)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--brand-light-primary)] px-4 text-xs font-semibold text-white shadow-sm hover:bg-[var(--brand-light-primary-hover)]"
                  >
                    <span>Start Step {selectedStage.number}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
