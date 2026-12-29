"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { MEGA_MENU_COLUMNS, SITE_CONFIG } from "@/lib/data";
import { LOGO_BRAND_SWATCHES, useBrandPalette } from "@/lib/brand-palette";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  const { mode, setMode, toggleMode } = useBrandPalette();

  const isOverlayPage = pathname === "/" || pathname === "/gms-preview";

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY <= 80 || mobileOpen) {
        setHidden(false);
      } else {
        setHidden(true);
        setMegaOpen(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "top-0 z-50 w-full border-b backdrop-blur-xl transition-transform duration-300 ease-out will-change-transform",
        isOverlayPage
          ? "fixed inset-x-0 border-white/15 bg-slate-950/25 text-white"
          : "sticky border-slate-900/10 bg-white/60 text-slate-900",
        hidden && "-translate-y-full"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center focus:outline-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={isOverlayPage ? "/images/LOGO-R-white.png" : "/images/LOGO-R-black.png"}
            alt="Matrix Web Infotech"
            className="h-11 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((prev) => !prev)}
              className={cn(
                "inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
                isOverlayPage
                  ? "text-white/90 hover:bg-white/10 hover:text-white"
                  : "text-slate-700 hover:bg-slate-900/5 hover:text-slate-950"
              )}
            >
              <span>Services</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-150",
                  megaOpen && "rotate-180"
                )}
              />
            </button>

            {megaOpen && (
              <div
                className={cn(
                  "fixed inset-x-0 top-18 z-50 border-b shadow-2xl backdrop-blur-2xl",
                  isOverlayPage
                    ? "border-white/15 bg-slate-950/75 text-white"
                    : "border-slate-900/10 bg-white/85 text-slate-900"
                )}
              >
                <div className="mx-auto grid max-w-7xl grid-cols-4 gap-6 px-8 py-7">
                  {MEGA_MENU_COLUMNS.map((col) => (
                    <div key={col.title} className="space-y-3">
                      <p
                        className={cn(
                          "font-mono text-xs font-semibold tracking-wider uppercase",
                          isOverlayPage
                            ? "text-[var(--brand-dark-accent)]"
                            : "text-[var(--brand-light-primary)]"
                        )}
                      >
                        {col.title}
                      </p>
                      <ul className="space-y-2">
                        {col.items.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setMegaOpen(false)}
                              className={cn(
                                "group block rounded-lg p-2 transition-colors",
                                isOverlayPage
                                  ? "hover:bg-white/10"
                                  : "hover:bg-slate-900/5"
                              )}
                            >
                              <div
                                className={cn(
                                  "text-sm font-semibold",
                                  isOverlayPage
                                    ? "text-white group-hover:text-[var(--brand-dark-accent)]"
                                    : "text-slate-900 group-hover:text-[var(--brand-light-primary)]"
                                )}
                              >
                                {item.label}
                              </div>
                              <div
                                className={cn(
                                  "text-xs",
                                  isOverlayPage
                                    ? "text-slate-300"
                                    : "text-slate-600"
                                )}
                              >
                                {item.desc}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
                isOverlayPage
                  ? pathname === link.href
                    ? "bg-white/15 text-white"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                  : pathname === link.href
                  ? "text-[var(--brand-light-primary)]"
                  : "text-slate-700 hover:bg-slate-900/5 hover:text-slate-950"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Color Palette Toggle + CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <div
            role="group"
            aria-label="Switch color theme"
            className={cn(
              "inline-flex items-center rounded-full border p-0.5 backdrop-blur-md",
              isOverlayPage
                ? "border-white/20 bg-white/[0.06]"
                : "border-slate-900/12 bg-slate-100/90"
            )}
          >
            <button
              type="button"
              aria-pressed={mode === "logo"}
              onClick={() => setMode("logo")}
              title="Logo Brand Colors (Amber, Red & Cyan)"
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold transition-all",
                mode === "logo"
                  ? isOverlayPage
                    ? "bg-white/18 text-white shadow-xs"
                    : "bg-white text-slate-900 shadow-xs"
                  : isOverlayPage
                    ? "text-white/65 hover:text-white"
                    : "text-slate-500 hover:text-slate-900"
              )}
            >
              <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: LOGO_BRAND_SWATCHES.gold }}
                />
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: LOGO_BRAND_SWATCHES.red }}
                />
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: LOGO_BRAND_SWATCHES.cyan }}
                />
              </span>
              <span>Logo</span>
            </button>
            <button
              type="button"
              aria-pressed={mode === "classic"}
              onClick={() => setMode("classic")}
              title="Classic Blue Colors"
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold transition-all",
                mode === "classic"
                  ? isOverlayPage
                    ? "bg-white/18 text-white shadow-xs"
                    : "bg-white text-slate-900 shadow-xs"
                  : isOverlayPage
                    ? "text-white/65 hover:text-white"
                    : "text-slate-500 hover:text-slate-900"
              )}
            >
              <span
                className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#0B74B0] to-[#38BDF8]"
                aria-hidden="true"
              />
              <span>Classic</span>
            </button>
          </div>

          <a
            href={SITE_CONFIG.payOnlineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3 text-sm font-medium transition-colors",
              isOverlayPage
                ? "text-white/85 hover:text-white"
                : "text-slate-600 hover:text-slate-950"
            )}
          >
            <span>Pay Online</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/contact"
            className={cn(
              "inline-flex min-h-[44px] items-center justify-center rounded-lg px-5 text-sm font-semibold transition-all",
              isOverlayPage
                ? "border border-white/25 bg-white/15 text-white backdrop-blur-md hover:bg-white/25"
                : "bg-[var(--brand-light-primary)] text-white shadow-xs hover:bg-[var(--brand-light-primary-hover)]"
            )}
          >
            Start a Project
          </Link>
        </div>

        {/* Mobile Quick Color Toggle & Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={`Switch to ${mode === "logo" ? "Classic Blue" : "Logo Brand"} colors`}
            title={mode === "logo" ? "Using Logo Colors (tap for Classic)" : "Using Classic Colors (tap for Logo)"}
            className={cn(
              "inline-flex h-11 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold backdrop-blur-md transition-colors",
              isOverlayPage
                ? "border-white/20 bg-white/10 text-white"
                : "border-slate-900/15 bg-white/80 text-slate-900"
            )}
          >
            {mode === "logo" ? (
              <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: LOGO_BRAND_SWATCHES.gold }} />
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: LOGO_BRAND_SWATCHES.red }} />
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: LOGO_BRAND_SWATCHES.cyan }} />
              </span>
            ) : (
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#0B74B0] to-[#38BDF8]" aria-hidden="true" />
            )}
            <span>{mode === "logo" ? "Logo" : "Classic"}</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-lg border backdrop-blur-md",
              isOverlayPage
                ? "border-white/20 bg-white/10 text-white"
                : "border-slate-900/15 bg-white/70 text-slate-900"
            )}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Translucent Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          className={cn(
            "border-t px-4 py-5 backdrop-blur-2xl lg:hidden",
            isOverlayPage
              ? "border-white/15 bg-slate-950/80 text-white"
              : "border-slate-900/10 bg-white/90 text-slate-900"
          )}
        >
          <nav aria-label="Mobile Navigation" className="space-y-2">
            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={cn(
                  "flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-base font-semibold",
                  isOverlayPage ? "hover:bg-white/10" : "hover:bg-slate-900/5"
                )}
              >
                <span>Services</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
                    mobileServicesOpen && "rotate-180"
                  )}
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 space-y-3 pl-4 pb-2">
                  {MEGA_MENU_COLUMNS.map((col) => (
                    <div key={col.title}>
                      <p
                        className={cn(
                          "font-mono text-[11px] font-semibold tracking-wider uppercase",
                          isOverlayPage
                            ? "text-[var(--brand-dark-accent)]"
                            : "text-[var(--brand-light-primary)]"
                        )}
                      >
                        {col.title}
                      </p>
                      <div className="mt-1 space-y-1">
                        {col.items.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "block rounded-md py-1.5 text-sm",
                              isOverlayPage
                                ? "text-slate-300 hover:text-white"
                                : "text-slate-600 hover:text-slate-900"
                            )}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex min-h-[44px] items-center rounded-lg px-3 text-base font-semibold",
                  isOverlayPage ? "hover:bg-white/10" : "hover:bg-slate-900/5"
                )}
              >
                {link.label}
              </Link>
            ))}

            <div
              className={cn(
                "flex flex-col gap-2.5 border-t pt-3",
                isOverlayPage ? "border-white/15" : "border-slate-900/10"
              )}
            >
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--brand-light-primary)] px-4 text-sm font-semibold text-white hover:bg-[var(--brand-light-primary-hover)]"
              >
                Start a Project
              </Link>
              <a
                href={SITE_CONFIG.payOnlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border px-4 text-sm font-semibold",
                  isOverlayPage
                    ? "border-white/20 text-white"
                    : "border-slate-900/15 text-slate-900"
                )}
              >
                <span>Pay Online</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
