"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useBrandPalette } from "@/lib/brand-palette";
import { useLanguage } from "@/lib/language";
import { getCopy } from "@/lib/site-copy";

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(e0: number, e1: number, x: number) {
  const t = clamp01((x - e0) / Math.max(0.0001, e1 - e0));
  return t * t * (3 - 2 * t);
}

export function CompanyWorthShowcase() {
  const { mode } = useBrandPalette();
  const { lang } = useLanguage();
  const w = getCopy(lang).companyWorth;
  const worthBeats = w.proofBeats;
  const isMono = mode === "mono";
  const isLogo = mode === "logo";

  const trackRef = useRef<HTMLDivElement | null>(null);
  const bgImgRef = useRef<HTMLDivElement | null>(null);
  const beat1Ref = useRef<HTMLDivElement | null>(null);
  const beat2Ref = useRef<HTMLDivElement | null>(null);
  const beat3Ref = useRef<HTMLDivElement | null>(null);
  const beat4Ref = useRef<HTMLDivElement | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const userPickedRef = useRef(false);
  const lastIdxRef = useRef(-1);

  const accentHex = isMono ? "#3B82F6" : isLogo ? "#F9AB19" : "#38BDF8";

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (window.innerWidth < 1024 || prefersReduced) return;

      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const maxScroll = Math.max(1, rect.height - vh);
      const p = clamp01(-rect.top / maxScroll);

      // Slow cinematic dolly-zoom across the architectural studio backdrop (Stone House pattern)
      if (bgImgRef.current) {
        const scale = 1 + p * 0.14;
        const yOff = -p * 24;
        bgImgRef.current.style.transform = `translate3d(0, ${yOff.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }

      // Beat 1: Opening Statement (0 -> 0.28)
      const b1Out = smoothstep(0.18, 0.30, p);
      if (beat1Ref.current) {
        beat1Ref.current.style.opacity = String(1 - b1Out);
        beat1Ref.current.style.transform = `translate3d(0, ${-b1Out * 22}px, 0)`;
      }

      // Beat 2: 3-Column Glass Architectural Grid (0.22 -> 0.54)
      const b2In = smoothstep(0.20, 0.31, p);
      const b2Out = smoothstep(0.45, 0.56, p);
      if (beat2Ref.current) {
        beat2Ref.current.style.opacity = String(b2In * (1 - b2Out));
      }

      // Beat 3: Ownership Handover (0.48 -> 0.72)
      const b3In = smoothstep(0.48, 0.57, p);
      const b3Out = smoothstep(0.65, 0.74, p);
      if (beat3Ref.current) {
        beat3Ref.current.style.opacity = String(b3In * (1 - b3Out));
        beat3Ref.current.style.transform = `translate3d(0, ${(1 - b3In) * 18}px, 0)`;
      }

      // Beat 4: Split 50/50 Worth Gallery (0.68 -> 1.00)
      const b4In = smoothstep(0.66, 0.76, p);
      if (beat4Ref.current) {
        beat4Ref.current.style.opacity = String(b4In);
        beat4Ref.current.style.pointerEvents = p > 0.68 ? "auto" : "none";
      }

      if (p > 0.74 && !userPickedRef.current) {
        const sub = clamp01((p - 0.74) / 0.24);
        const nextIdx = Math.min(worthBeats.length - 1, Math.floor(sub * worthBeats.length));
        if (nextIdx !== lastIdxRef.current) {
          lastIdxRef.current = nextIdx;
          setActiveIdx(nextIdx);
        }
      } else if (p < 0.65) {
        userPickedRef.current = false;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [worthBeats.length]);

  const activeBeat = worthBeats[activeIdx] ?? worthBeats[0];

  return (
    <section
      ref={trackRef}
      aria-label="Company Worth and Proven Track Record"
      className="relative w-full overflow-x-clip bg-[#07090E] text-white lg:h-[340vh]"
    >
      {/* Desktop Sticky Stone-House-Style Cinematic Stage */}
      <div className="hidden lg:block lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden">
        {/* Continuous Parallax Studio Backdrop */}
        <div
          ref={bgImgRef}
          className="absolute inset-0 z-0 will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/custom/matrix-udaipur-studio.jpg"
            alt="Matrix Web Infotech Udaipur Engineering Studio"
            className="h-full w-full object-cover brightness-[0.55]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050609] via-[#050609]/45 to-[#050609]/70" />
        </div>

        {/* Beat 1: Cinematic Architectural Entry */}
        <div
          ref={beat1Ref}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-12 pt-24 pb-12"
        >
          <div className="flex items-start justify-between border-b border-white/15 pb-4 font-mono text-[11px] tracking-[0.2em] text-slate-300 uppercase">
            <span>{w.topLeft}</span>
            <span>{w.topMid}</span>
            <span>{w.topRight}</span>
          </div>
          <div className="max-w-3xl">
            <span
              className="font-mono text-xs font-semibold tracking-widest uppercase"
              style={{ color: accentHex }}
            >
              {w.badge}
            </span>
            <h2 className="mt-3 font-editorial text-6xl leading-[0.95] tracking-tight text-white xl:text-7xl">
              {w.mainHeadline}
            </h2>
          </div>
        </div>

        {/* Beat 2: 3-Column Glass Architectural Worth Grid (450+ | 98% | 11+ YRS) */}
        <div
          ref={beat2Ref}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-20 grid grid-cols-3 pt-16"
        >
          {w.metrics.map((m, idx) => (
            <div
              key={m.label}
              className={`flex flex-col justify-between bg-black/25 p-10 backdrop-blur-[2px] ${
                idx < 2 ? "border-r border-white/20" : ""
              }`}
            >
              <div>
                <span className="font-mono text-[11px] tracking-widest text-slate-300 uppercase">
                  {m.kicker}
                </span>
                <h3 className="mt-4 font-display text-7xl tracking-wide text-white xl:text-8xl">
                  {m.value}
                </h3>
                <p
                  className="mt-2 font-mono text-xs font-bold tracking-widest uppercase"
                  style={{ color: accentHex }}
                >
                  {m.label}
                </p>
              </div>
              <p className="max-w-xs font-grotesk text-sm leading-relaxed text-slate-200">
                {m.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Beat 3: Ownership Exposure Handover */}
        <div
          ref={beat3Ref}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-30 flex items-end bg-black/45 px-12 pb-16"
        >
          <div className="flex w-full items-end justify-between gap-8">
            <div className="max-w-2xl">
              <span
                className="font-mono text-xs font-semibold tracking-widest uppercase"
                style={{ color: accentHex }}
              >
                {w.ownershipBadge}
              </span>
              <h2 className="mt-3 font-editorial text-6xl leading-[0.95] text-white">
                {w.ownershipHeadline}
              </h2>
            </div>
            <p className="max-w-sm font-grotesk text-sm leading-relaxed text-slate-200">
              {w.ownershipBody}
            </p>
          </div>
        </div>

        {/* Beat 4: Split 50/50 Worth Proof Gallery */}
        <div
          ref={beat4Ref}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-40 grid grid-cols-12 items-center gap-12 bg-[#090B10] px-12 pt-16 pb-10"
        >
          <div className="col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeBeat.image}
                alt={activeBeat.title}
                className="h-full w-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6">
                <span
                  className="font-mono text-[11px] font-bold tracking-widest uppercase"
                  style={{ color: accentHex }}
                >
                  {activeBeat.metric}
                </span>
                <p className="mt-1 font-avant text-2xl font-extrabold text-white">
                  {activeBeat.title}
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-center space-y-6">
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                {w.proofLabel}
              </span>
              <div className="mt-4 space-y-1.5">
                {worthBeats.map((beat, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={beat.id}
                      type="button"
                      onClick={() => {
                        userPickedRef.current = true;
                        setActiveIdx(idx);
                      }}
                      className="flex w-full items-baseline gap-4 py-1 text-left transition-opacity"
                      style={{ opacity: isActive ? 1 : 0.35 }}
                    >
                      <span
                        className="font-mono text-xs font-bold"
                        style={{ color: isActive ? accentHex : "#94A3B8" }}
                      >
                        {beat.num}
                      </span>
                      <span className="font-avant text-3xl font-extrabold tracking-tight text-white xl:text-4xl">
                        {beat.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="max-w-lg border-t border-white/15 pt-5 font-grotesk text-sm leading-relaxed text-slate-300">
              {activeBeat.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white px-6 py-2.5 text-xs font-bold text-slate-950 transition-transform hover:-translate-y-0.5"
              >
                <span>{w.ctaPrimary}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/about"
                className="font-mono text-xs font-semibold text-slate-300 underline-offset-4 hover:text-white hover:underline"
              >
                {w.ctaSecondary} →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Clean Company Worth Section */}
      <div className="px-5 py-16 lg:hidden">
        <div className="mx-auto max-w-xl">
          <span
            className="font-mono text-[11px] font-semibold tracking-widest uppercase"
            style={{ color: accentHex }}
          >
            {w.badge}
          </span>
          <h2 className="mt-2 font-editorial text-4xl text-white">
            {w.mainHeadline}
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {worthBeats.map((beat) => (
              <div
                key={beat.id}
                className="rounded-2xl border border-white/12 bg-white/[0.04] p-4"
              >
                <span
                  className="font-mono text-[10px] font-bold uppercase"
                  style={{ color: accentHex }}
                >
                  {beat.metric}
                </span>
                <p className="mt-1 font-avant text-lg font-extrabold text-white">
                  {beat.title}
                </p>
                <p className="mt-1.5 font-grotesk text-xs text-slate-400">
                  {beat.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
