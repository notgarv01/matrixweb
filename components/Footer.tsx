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
import { REGION_HUBS, SITE_CONFIG } from "@/lib/data";
import { cn } from "@/lib/utils";

const SOLUTION_LINKS = [
  { label: "Web & Apps", href: "/services#web-engineering" },
  { label: "Business Tools", href: "/services#enterprise-systems" },
  { label: "Digital Growth", href: "/services#digital-engagement" },
  { label: "IT Consulting", href: "/services#it-consulting" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/contact" },
];

const WORDMARK_LETTERS = ["M", "a", "t", "r", "i", "x", "."];

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const wrapperRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const targetRef = useRef({ x: 72, y: 38 });
  const currentRef = useRef({ x: 72, y: 38 });
  const rafRef = useRef<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const outer = wrapperRef.current;
    const inner = footerRef.current;
    if (!outer || !inner) return;

    if (!isHome) {
      inner.style.transform = "translate3d(0, 0, 0)";
      inner.style.pointerEvents = "auto";
      return;
    }

    let scrollRaf: number | null = null;
    let currentTx = 100;
    let targetTx = 100;
    let initialized = false;

    const computeTarget = () => {
      if (window.innerWidth < 768) {
        currentTx = 0;
        targetTx = 0;
        inner.style.transform = "translate3d(0, 0, 0)";
        inner.style.pointerEvents = "auto";
        return false;
      }
      const vh = window.innerHeight || 1;
      const rect = outer.getBoundingClientRect();
      const runway = Math.max(1, vh * 0.55);
      const raw = rect.top > 0 ? 0 : Math.min(1, Math.max(0, -rect.top / runway));
      const eased = 1 - Math.pow(1 - raw, 3);
      targetTx = (1 - eased) * 100;
      if (!initialized) {
        currentTx = targetTx;
        initialized = true;
      }
      inner.style.pointerEvents = raw > 0.05 ? "auto" : "none";
      return true;
    };

    const tickWipe = () => {
      if (!computeTarget()) {
        scrollRaf = null;
        return;
      }
      const diff = targetTx - currentTx;
      if (Math.abs(diff) < 0.05) {
        currentTx = targetTx;
        inner.style.transform = `translate3d(${currentTx.toFixed(3)}%, 0, 0)`;
        scrollRaf = null;
        return;
      }
      currentTx += diff * 0.14;
      inner.style.transform = `translate3d(${currentTx.toFixed(3)}%, 0, 0)`;
      scrollRaf = requestAnimationFrame(tickWipe);
    };

    const onScroll = () => {
      if (scrollRaf === null) {
        scrollRaf = requestAnimationFrame(tickWipe);
      }
    };

    tickWipe();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
    };
  }, [isHome]);

  const startLerp = () => {
    if (rafRef.current !== null) return;
    const tick = () => {
      const el = footerRef.current;
      if (!el) {
        rafRef.current = null;
        return;
      }
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      currentRef.current.x += dx * 0.025;
      currentRef.current.y += dy * 0.025;

      el.style.setProperty("--beam-x", `${currentRef.current.x.toFixed(2)}%`);
      el.style.setProperty("--beam-y", `${currentRef.current.y.toFixed(2)}%`);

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
        "relative z-[80] overflow-x-clip",
        isHome && "md:-mt-[155vh] md:min-h-[155vh]"
      )}
    >
      <footer
        ref={footerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          {
            "--beam-x": "72%",
            "--beam-y": "38%",
            willChange: isHome ? "transform" : undefined,
          } as React.CSSProperties
        }
        className={cn(
          "relative overflow-hidden border-t border-white/[0.08] bg-[#040712] text-slate-300",
          isHome &&
            "max-md:!transform-none md:sticky md:top-0 md:flex md:min-h-screen md:flex-col md:justify-between md:rounded-l-[36px] md:shadow-[-24px_0_60px_rgba(2,6,23,0.45)]"
        )}
      >
      {/* Subtle fluted vertical glass backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 48px), linear-gradient(180deg, var(--footer-backdrop-tint) 0%, rgba(4, 7, 18, 0.96) 100%)",
        }}
      />

      {/* Ambient top radiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 55% at 50% -5%, var(--footer-glow-top), transparent 72%)",
        }}
      />

      {/* Interactive pointer spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(560px circle at var(--beam-x) var(--beam-y), var(--footer-beam-primary), var(--footer-beam-soft) 45%, transparent 75%)",
        }}
      />

      {/* Cursor-following diagonal light beam shaft */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[30%] h-[175%] w-[280px] sm:w-[380px]"
        style={{
          left: "var(--beam-x)",
          transform: "translate3d(-50%, 0, 0) rotate(-28deg)",
          background:
            "linear-gradient(90deg, transparent 0%, var(--footer-beam-soft) 20%, var(--footer-beam-primary) 50%, var(--footer-beam-soft) 80%, transparent 100%)",
          filter: "blur(24px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[28%] h-[170%] w-[100px] sm:w-[140px]"
        style={{
          left: "var(--beam-x)",
          transform: "translate3d(-50%, 0, 0) rotate(-28deg)",
          background:
            "linear-gradient(90deg, transparent 0%, var(--footer-beam-core) 50%, transparent 100%)",
          filter: "blur(12px)",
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
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-slate-300 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-pill-border)] hover:bg-[var(--brand-pill-bg)] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={`tel:${SITE_CONFIG.salesPhone}`}
                aria-label="Call Matrix Web Infotech"
                title={SITE_CONFIG.salesPhone}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-slate-300 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-pill-border)] hover:bg-[var(--brand-pill-bg)] hover:text-white"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Matrix Web Infotech"
                title="WhatsApp Us"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-slate-300 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-pill-border)] hover:bg-[var(--brand-pill-bg)] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.payOnlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pay Online"
                title="Pay Online"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-slate-300 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-pill-border)] hover:bg-[var(--brand-pill-bg)] hover:text-white"
              >
                <CreditCard className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 space-y-1.5 text-[14px] leading-relaxed text-slate-400">
              <p>
                Built in{" "}
                <span className="font-medium text-slate-200">
                  {SITE_CONFIG.address}
                </span>{" "}
                since 2014
              </p>
              <p>
                Websites, custom CRM tools &amp;{" "}
                <Link
                  href="/services"
                  className="font-medium text-slate-200 transition-colors hover:text-white"
                >
                  digital growth
                </Link>
              </p>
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
              <h3 className="font-sans text-[13px] font-medium tracking-wide text-[var(--footer-accent)]">
                Our Solutions
              </h3>
              <div
                className="mt-3 h-px w-full"
                style={{
                  background:
                    "linear-gradient(to right, var(--footer-divider-start), var(--footer-divider-mid), transparent)",
                }}
              />
              <ul className="mt-6 space-y-3 text-[15px]">
                {SOLUTION_LINKS.map((item) => (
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
              <h3 className="font-sans text-[13px] font-medium tracking-wide text-[var(--footer-accent)]">
                Company
              </h3>
              <div
                className="mt-3 h-px w-full"
                style={{
                  background:
                    "linear-gradient(to right, var(--footer-divider-start), var(--footer-divider-mid), transparent)",
                }}
              />
              <ul className="mt-6 space-y-3 text-[15px]">
                {COMPANY_LINKS.map((item) => (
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
                    <span>Pay Online</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--footer-accent)]" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-sans text-[13px] font-medium tracking-wide text-[var(--footer-accent)]">
                Global Delivery
              </h3>
              <div
                className="mt-3 h-px w-full"
                style={{
                  background:
                    "linear-gradient(to right, var(--footer-divider-start), var(--footer-divider-mid), transparent)",
                }}
              />
              <ul className="mt-6 space-y-3 text-[14px]">
                {REGION_HUBS.map((hub) => (
                  <li key={hub.region} className="text-slate-400">
                    <span className="font-medium text-slate-200">
                      {hub.region}
                    </span>{" "}
                    · {hub.city}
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
                  className="relative inline-block cursor-default transition-all duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#040712] via-[#040712]/55 to-transparent"
        />
      </div>
      </footer>
    </div>
  );
}
