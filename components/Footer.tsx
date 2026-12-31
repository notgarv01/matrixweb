"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  CreditCard,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { useBrandPalette } from "@/lib/brand-palette";
import { useLanguage } from "@/lib/language";
import { getCopy } from "@/lib/site-copy";
import { cn } from "@/lib/utils";

const WORDMARK_LETTERS = ["M", "a", "t", "r", "i", "x", "."];

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { mode } = useBrandPalette();
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  const f = copy.footer;
  const regions = copy.morphShowcase.regions;
  const isMono = mode === "mono";
  const wrapperRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const spotGlowRef = useRef<HTMLDivElement>(null);
  const beamWideRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 72, y: 38 });
  const currentRef = useRef({ x: 72, y: 38 });
  const rafRef = useRef<number | null>(null);
  const footerSizeRef = useRef({ w: 1280, h: 900 });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const applyTransform = (xPct: number, yPct: number) => {
      const { w, h } = footerSizeRef.current;
      const xPx = (xPct / 100) * w;
      const yPx = (yPct / 100) * h;
      if (spotGlowRef.current) {
        spotGlowRef.current.style.transform = `translate3d(${(xPx - 560).toFixed(1)}px, ${(yPx - 560).toFixed(1)}px, 0)`;
      }
      if (beamWideRef.current) {
        beamWideRef.current.style.transform = `translate3d(${xPx.toFixed(1)}px, 0, 0) translateX(-50%) rotate(-28deg)`;
      }
    };

    const measure = () => {
      const el = footerRef.current;
      if (!el) return;
      footerSizeRef.current = {
        w: el.clientWidth || window.innerWidth || 1280,
        h: el.clientHeight || window.innerHeight || 900,
      };
      applyTransform(currentRef.current.x, currentRef.current.y);
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const outer = wrapperRef.current;
    const inner = footerRef.current;
    if (!outer || !inner) return;

    const setFooterCoverFlag = (covers: boolean, wiping: boolean) => {
      const coverVal = covers ? "1" : "0";
      const wipingVal = wiping ? "1" : "0";
      let changed = false;
      if (document.documentElement.dataset.footerCovers !== coverVal) {
        document.documentElement.dataset.footerCovers = coverVal;
        changed = true;
      }
      if (document.documentElement.dataset.footerWiping !== wipingVal) {
        document.documentElement.dataset.footerWiping = wipingVal;
        changed = true;
      }
      if (changed) {
        window.dispatchEvent(new Event("matrix:footer-cover-change"));
      }
    };

    /* Horizontal footer wipe temporarily commented out — render vertically
    if (!isHome) {
      inner.style.transform = "translate3d(0, 0, 0)";
      inner.style.pointerEvents = "auto";
      setFooterCoverFlag(false, false);
      return;
    }

    let scrollRaf: number | null = null;
    ...
    */
    inner.style.transform = "translate3d(0, 0, 0)";
    inner.style.pointerEvents = "auto";
    setFooterCoverFlag(false, false);
    return;
  }, [isHome]);

  const startLerp = () => {
    if (rafRef.current !== null) return;
    const tick = () => {
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      currentRef.current.x += dx * 0.04;
      currentRef.current.y += dy * 0.04;

      const { w, h } = footerSizeRef.current;
      const xPx = (currentRef.current.x / 100) * w;
      const yPx = (currentRef.current.y / 100) * h;

      if (spotGlowRef.current) {
        spotGlowRef.current.style.transform = `translate3d(${(xPx - 560).toFixed(1)}px, ${(yPx - 560).toFixed(1)}px, 0)`;
      }
      if (beamWideRef.current) {
        beamWideRef.current.style.transform = `translate3d(${xPx.toFixed(1)}px, 0, 0) translateX(-50%) rotate(-28deg)`;
      }

      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = footerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    footerSizeRef.current = { w: rect.width, h: rect.height };
    targetRef.current.x = ((e.clientX - rect.left) / rect.width) * 100;
    targetRef.current.y = ((e.clientY - rect.top) / rect.height) * 100;
    startLerp();
  };

  const handleMouseLeave = () => {
    targetRef.current.x = 72;
    targetRef.current.y = 38;
    startLerp();
  };

  return (
    <div
      ref={wrapperRef}
      className={cn(
        "relative z-[80] overflow-x-clip"
        /* Horizontal footer wipe temporarily commented out:
        isHome && "pointer-events-none md:-mt-[155vh] md:min-h-[155vh]"
        */
      )}
    >
      <footer
        ref={footerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          /* Horizontal wipe transform temporarily disabled:
          willChange: isHome ? "transform" : undefined,
          */
        }}
        className={cn(
          "relative overflow-hidden border-t border-white/[0.08] text-slate-300",
          isMono ? "bg-[#050505]" : "bg-[#040712]"
          /* Horizontal footer wipe rounded-left temporarily commented out:
          isHome &&
            "max-md:!transform-none md:sticky md:top-0 md:flex md:min-h-screen md:flex-col md:justify-between md:rounded-l-[36px] md:border-l md:border-white/[0.08]"
          */
        )}
      >
      {/* Unified fluted backdrop + top ambient radiance (single layer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: isMono
            ? "radial-gradient(ellipse 85% 55% at 50% -5%, var(--footer-glow-top), transparent 72%), repeating-linear-gradient(90deg, rgba(255,255,255,0.011) 0px, rgba(255,255,255,0.011) 1px, transparent 1px, transparent 48px), linear-gradient(180deg, var(--footer-backdrop-tint) 0%, rgba(5, 5, 5, 0.96) 100%)"
            : "radial-gradient(ellipse 85% 55% at 50% -5%, var(--footer-glow-top), transparent 72%), repeating-linear-gradient(90deg, rgba(255,255,255,0.011) 0px, rgba(255,255,255,0.011) 1px, transparent 1px, transparent 48px), linear-gradient(180deg, var(--footer-backdrop-tint) 0%, rgba(4, 7, 18, 0.96) 100%)",
        }}
      />

      {/* Interactive pointer spotlight glow */}
      <div
        ref={spotGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[1120px] w-[1120px]"
        style={{
          transform: "translate3d(360px, -218px, 0)",
          willChange: "transform",
          background:
            "radial-gradient(circle at center, var(--footer-beam-primary) 0%, var(--footer-beam-soft) 45%, transparent 72%)",
        }}
      />

      {/* Cursor-following diagonal light beam shaft (single mask-free volumetric ellipse) */}
      <div
        ref={beamWideRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-[30%] left-0 h-[175%] w-[360px] sm:w-[460px]"
        style={{
          transform: "translate3d(921px, 0, 0) translateX(-50%) rotate(-28deg)",
          willChange: "transform",
          backgroundImage:
            "radial-gradient(ellipse 18% 44% at 50% 50%, var(--footer-beam-core) 0%, transparent 72%), radial-gradient(ellipse 48% 46% at 50% 50%, var(--footer-beam-primary) 0%, var(--footer-beam-soft) 46%, transparent 74%)",
        }}
      />

      {/* Top Grid */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-16 sm:px-10 lg:px-12 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Brand / Meta Column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="mb-4 inline-flex items-center transition-opacity duration-200 hover:opacity-90"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/LOGO-R-white.png"
                alt="Matrix Web Infotech"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>
            <p className="text-[13px] font-medium tracking-wide text-[var(--footer-accent)]">
              © {new Date().getFullYear()} {SITE_CONFIG.name}
            </p>
            <div
              className="mt-3 h-px w-full"
              style={{
                background:
                  "linear-gradient(to right, var(--footer-divider-start), var(--footer-divider-mid), transparent)",
              }}
            />

            {/* Glassy action / social buttons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email Matrix Web Infotech"
                title={SITE_CONFIG.email}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.06] text-slate-300 transition-[transform,colors,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-pill-border)] hover:bg-[var(--brand-pill-bg)] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={`tel:${SITE_CONFIG.salesPhone}`}
                aria-label="Call Matrix Web Infotech"
                title={SITE_CONFIG.salesPhone}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.06] text-slate-300 transition-[transform,colors,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-pill-border)] hover:bg-[var(--brand-pill-bg)] hover:text-white"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Matrix Web Infotech"
                title="WhatsApp Us"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.06] text-slate-300 transition-[transform,colors,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-pill-border)] hover:bg-[var(--brand-pill-bg)] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.payOnlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pay Online"
                title="Pay Online"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.06] text-slate-300 transition-[transform,colors,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-pill-border)] hover:bg-[var(--brand-pill-bg)] hover:text-white"
              >
                <CreditCard className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 space-y-1.5 text-[14px] leading-relaxed text-slate-400">
              <p>{f.brandDesc}</p>
              <p className="pt-1 font-mono text-xs text-slate-400/80">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>{" "}
                ·{" "}
                <a
                  href={`tel:${SITE_CONFIG.salesPhone}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.salesPhone}
                </a>
              </p>
            </div>
          </div>

          {/* Right Link Columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-sans text-[13px] font-medium tracking-normal text-[var(--footer-accent)]">
                {f.solutionsTitle}
              </h2>
              <div
                className="mt-3 h-px w-full"
                style={{
                  background:
                    "linear-gradient(to right, var(--footer-divider-start), var(--footer-divider-mid), transparent)",
                }}
              />
              <ul className="mt-6 space-y-3 text-[15px]">
                {f.solutionsLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-300/90 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-[13px] font-medium tracking-normal text-[var(--footer-accent)]">
                {f.companyTitle}
              </h2>
              <div
                className="mt-3 h-px w-full"
                style={{
                  background:
                    "linear-gradient(to right, var(--footer-divider-start), var(--footer-divider-mid), transparent)",
                }}
              />
              <ul className="mt-6 space-y-3 text-[15px]">
                {f.companyLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-300/90 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={SITE_CONFIG.payOnlineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-300/90 transition-colors hover:text-white"
                  >
                    <span>{f.payOnline}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--footer-accent)]" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-sans text-[13px] font-medium tracking-normal text-[var(--footer-accent)]">
                {f.regionsTitle}
              </h2>
              <div
                className="mt-3 h-px w-full"
                style={{
                  background:
                    "linear-gradient(to right, var(--footer-divider-start), var(--footer-divider-mid), transparent)",
                }}
              />
              <ul className="mt-6 space-y-3 text-[14px]">
                {regions.map((hub) => (
                  <li key={hub.region} className="text-slate-400">
                    <span className="font-medium text-slate-200">
                      {hub.region}
                    </span>{" "}
                    — {hub.city}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Cropped Wordmark */}
      <div
        onMouseLeave={() => setHoveredIdx(null)}
        style={{ perspective: "900px" }}
        className="relative z-10 mt-4 select-none overflow-hidden pt-8 sm:mt-8 sm:pt-10"
      >
        <div
          className="relative mx-auto flex w-full max-w-7xl items-end justify-center px-6 sm:px-10 lg:px-12"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="font-sans flex w-full items-baseline justify-center text-center font-bold tracking-[-0.04em] leading-[0.82] -mb-[0.12em]"
            style={{
              fontSize: "clamp(4rem, 18.5vw, 17.5rem)",
              transformStyle: "preserve-3d",
            }}
          >
            {WORDMARK_LETTERS.map((char, idx) => {
              const isHovered = hoveredIdx === idx;
              const isNeighbor =
                hoveredIdx !== null && Math.abs(hoveredIdx - idx) === 1;

              const backgroundImage = isHovered
                ? "linear-gradient(180deg, var(--footer-letter-hot-top) 0%, var(--footer-letter-hot-mid) 52%, var(--footer-letter-hot-bot) 100%)"
                : isNeighbor
                  ? "linear-gradient(180deg, var(--footer-letter-near-top) 0%, var(--footer-letter-near-mid) 54%, var(--footer-letter-near-bot) 100%)"
                  : "linear-gradient(180deg, var(--footer-letter-idle-top) 0%, var(--footer-letter-idle-mid) 54%, var(--footer-letter-idle-bot) 100%)";

              const transform = isHovered
                ? "translate3d(0, -14px, 72px) scale(1.07)"
                : isNeighbor
                  ? "translate3d(0, -4px, 24px) scale(1.02)"
                  : "translate3d(0, 0, 0) scale(1)";

              return (
                <span
                  key={`${char}-${idx}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className="relative inline-block cursor-default transition-[transform,filter] duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                  style={{
                    zIndex: isHovered ? 20 : isNeighbor ? 10 : 1,
                    transform,
                    backgroundImage,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    filter: isHovered
                      ? "drop-shadow(0 18px 28px var(--footer-letter-shadow))"
                      : "none",
                  }}
                >
                  {char}
                </span>
              );
            })}
          </div>
        </div>

        {/* Bottom edge fade for clean crop */}
        <div
          aria-hidden="true"
          className={
            isMono
              ? "pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-transparent"
              : "pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#040712] via-[#040712]/55 to-transparent"
          }
        />
      </div>
      </footer>
    </div>
  );
}
