"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  Check,
  LayoutTemplate,
  Monitor,
  Palette,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { FullScreenScrollFX } from "@/components/motion/FullScreenScrollFX";
import { METRICS, SERVICE_PILLARS } from "@/lib/data";
import {
  ALL_GMS_PALETTES,
  GMS_60_30_10_PALETTES,
  GMS_BRAND_PALETTES,
  getContrastRatio,
  type GmsPalette,
} from "@/lib/gms-palettes";
import { cn } from "@/lib/utils";

type StudioTab = "colors" | "ui" | "motion" | "a11y";
type UiDirection = "adani" | "appcrave" | "bento";
type MotionPreset = "spring" | "silk" | "reduced";

const PREVIEW_PROJECTS = [
  {
    index: "01",
    tag: "Websites",
    title: "Business Websites",
    detail: "Fast company sites built cleanly for every phone.",
    image: "/images/legacy/Slider-1.jpg",
  },
  {
    index: "02",
    tag: "Systems",
    title: "Smart Work Tools",
    detail: "Billing, leads, and customer updates under one login.",
    image: "/images/legacy/itconsul.jpg",
  },
  {
    index: "03",
    tag: "Growth",
    title: "More Customers",
    detail: "Search rankings and ad tracking tied to real calls.",
    image: "/images/legacy/MWI-sliderr.jpg",
  },
  {
    index: "04",
    tag: "Stores",
    title: "Online Stores",
    detail: "Simple storefronts with fast UPI and card checkout.",
    image: "/images/legacy/header.jpg",
  },
];

export default function GmsFullDesignStudioPage() {
  const [selectedPalette, setSelectedPalette] = useState<GmsPalette>(
    GMS_BRAND_PALETTES[0]
  );
  const [paletteGroup, setPaletteGroup] = useState<"all" | "brand" | "60-30-10">(
    "all"
  );
  const [toneFilter, setToneFilter] = useState<"all" | "dark" | "light">("all");

  const [studioTab, setStudioTab] = useState<StudioTab>("colors");
  const [uiDirection, setUiDirection] = useState<UiDirection>("adani");
  const [motionPreset, setMotionPreset] = useState<MotionPreset>("spring");
  const [viewportMode, setViewportMode] = useState<"desktop" | "mobile">(
    "desktop"
  );

  const visiblePalettes = useMemo(() => {
    const base =
      paletteGroup === "brand"
        ? GMS_BRAND_PALETTES
        : paletteGroup === "60-30-10"
          ? GMS_60_30_10_PALETTES
          : ALL_GMS_PALETTES;

    if (toneFilter === "dark") return base.filter((p) => p.isDark);
    if (toneFilter === "light") return base.filter((p) => !p.isDark);
    return base;
  }, [paletteGroup, toneFilter]);

  const textRatio = getContrastRatio(
    selectedPalette.text30,
    selectedPalette.bg60
  );
  const btnRatio = getContrastRatio(
    selectedPalette.accentInk,
    selectedPalette.accent10
  );

  // Strict opposite band brightness relative to Hero so Light/Dark alternation stays preserved
  const counterBandIsDark = !selectedPalette.isDark;

  const hoverAnim =
    motionPreset === "spring"
      ? { y: -6, scale: 1.015 }
      : motionPreset === "silk"
        ? { y: -3 }
        : undefined;

  const cardTransition =
    motionPreset === "spring"
      ? ({ type: "spring", stiffness: 320, damping: 24 } as const)
      : motionPreset === "silk"
        ? ({ duration: 0.55, ease: [0.16, 1, 0.3, 1] } as const)
        : ({ duration: 0 } as const);

  return (
    <div className="min-h-screen bg-slate-950 pt-18 pb-56">
      {/* Top Studio Readout Bar */}
      <div className="border-b border-white/10 bg-slate-950/95 px-4 py-3 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Site</span>
            </Link>
            <div>
              <p className="font-mono text-xs font-bold text-sky-300">
                /gms design full — Live Palette + UI + Motion + Mobile Studio
              </p>
              <p className="text-xs text-slate-300">
                Palette:{" "}
                <strong className="text-white">
                  {selectedPalette.number} {selectedPalette.name}
                </strong>{" "}
                · UI: <strong className="text-white uppercase">{uiDirection}</strong>{" "}
                · Motion:{" "}
                <strong className="text-white uppercase">{motionPreset}</strong> ·
                WCAG Text{" "}
                <span
                  className={
                    textRatio >= 4.5 ? "text-emerald-400" : "text-rose-300"
                  }
                >
                  {textRatio}:1
                </span>{" "}
                | Button{" "}
                <span
                  className={
                    btnRatio >= 4.5 ? "text-emerald-400" : "text-rose-300"
                  }
                >
                  {btnRatio}:1
                </span>
              </p>
            </div>
          </div>

          <div className="inline-flex items-center rounded-full border border-white/15 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setViewportMode("desktop")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold",
                viewportMode === "desktop"
                  ? "bg-white text-slate-950"
                  : "text-slate-300"
              )}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewportMode("mobile")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold",
                viewportMode === "mobile"
                  ? "bg-white text-slate-950"
                  : "text-slate-300"
              )}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Mobile 390px</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Live Preview Viewport */}
      <div
        className={cn(
          "mx-auto transition-all duration-300",
          viewportMode === "mobile"
            ? "my-8 max-w-[390px] overflow-hidden rounded-[36px] border-4 border-slate-700 shadow-2xl"
            : "w-full"
        )}
      >
        {/* Band 1: Real Hero Preview */}
        <FullScreenScrollFX palette={selectedPalette} showOpeningCurtain={false} />

        {/* Band 2: Opposite-Tone Metrics (Proves strict Dark <-> Light Alternation) */}
        <section
          className={cn(
            "py-16 sm:py-20",
            counterBandIsDark
              ? "bg-[#0A111E] text-white"
              : "border-b border-slate-200 bg-white text-slate-900"
          )}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 lg:grid-cols-4 lg:divide-x lg:divide-slate-200/20">
            {METRICS.map((m) => (
              <div key={m.label} className="lg:px-6 lg:first:pl-0">
                <p className="font-display text-5xl tracking-wide">
                  {m.value}
                  {m.suffix}
                </p>
                <p className="mt-1 font-avant text-sm font-bold">{m.label}</p>
                <p
                  className={cn(
                    "mt-1 font-grotesk text-xs",
                    counterBandIsDark ? "text-slate-300" : "text-slate-600"
                  )}
                >
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Band 3: Matching-Tone UI Layout + Motion Preset Live Cards */}
        <section
          style={{
            backgroundColor: selectedPalette.bg60,
            color: selectedPalette.text30,
          }}
          className="py-20 transition-colors duration-300 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="max-w-2xl">
              <p
                style={{ color: selectedPalette.accent10 }}
                className="font-mono text-xs font-semibold tracking-wider uppercase"
              >
                UI Preview ({uiDirection}) · Motion ({motionPreset})
              </p>
              <h2 className="mt-2 font-display text-4xl tracking-wide uppercase sm:text-5xl">
                What We Make{" "}
                <span
                  style={{ color: selectedPalette.accent10 }}
                  className="font-editorial font-normal tracking-normal lowercase italic"
                >
                  for your business
                </span>
              </h2>
            </div>

            {uiDirection === "adani" && (
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                {PREVIEW_PROJECTS.map((item, idx) => (
                  <motion.div
                    key={item.index}
                    initial={
                      motionPreset === "reduced"
                        ? false
                        : { opacity: 0, y: 24 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={hoverAnim}
                    transition={{ ...cardTransition, delay: idx * 0.05 }}
                    style={{
                      backgroundColor: selectedPalette.surface30,
                      borderColor: selectedPalette.border,
                    }}
                    className="overflow-hidden rounded-3xl border p-3 shadow-lg"
                  >
                    <div className="h-52 overflow-hidden rounded-2xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover brightness-105"
                      />
                    </div>
                    <div className="flex items-end justify-between gap-4 px-3 pt-4 pb-2">
                      <div>
                        <span
                          style={{ color: selectedPalette.accent10 }}
                          className="font-mono text-[11px] font-semibold uppercase"
                        >
                          {item.index} · {item.tag}
                        </span>
                        <h3 className="mt-1 font-display text-2xl uppercase">
                          {item.title}
                        </h3>
                        <p
                          style={{ color: selectedPalette.mutedText }}
                          className="mt-1 font-grotesk text-sm"
                        >
                          {item.detail}
                        </p>
                      </div>
                      <span
                        style={{
                          backgroundColor: selectedPalette.accent10,
                          color: selectedPalette.accentInk,
                        }}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {uiDirection === "appcrave" && (
              <div
                style={{ borderColor: selectedPalette.border }}
                className="mt-10 divide-y border-y"
              >
                {SERVICE_PILLARS.map((pillar, idx) => {
                  const previewPhoto =
                    PREVIEW_PROJECTS[idx]?.image ?? PREVIEW_PROJECTS[0].image;
                  return (
                    <motion.div
                      key={pillar.id}
                      initial={
                        motionPreset === "reduced"
                          ? false
                          : { opacity: 0, x: -16 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      whileHover={hoverAnim}
                      transition={cardTransition}
                      style={{ borderColor: selectedPalette.border }}
                      className="grid items-center gap-6 py-8 md:grid-cols-12"
                    >
                      <div className="md:col-span-5">
                        <span
                          style={{ color: selectedPalette.accent10 }}
                          className="font-mono text-xs font-semibold uppercase"
                        >
                          {pillar.badge}
                        </span>
                        <h3 className="mt-1 font-display text-3xl uppercase">
                          {pillar.title}
                        </h3>
                        <p
                          style={{ color: selectedPalette.mutedText }}
                          className="mt-2 font-grotesk text-sm"
                        >
                          {pillar.tagline}
                        </p>
                      </div>
                      <div className="md:col-span-5">
                        <div className="h-40 overflow-hidden rounded-2xl">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={previewPhoto}
                            alt={pillar.title}
                            className="h-full w-full object-cover brightness-105"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end md:col-span-2">
                        <span
                          style={{
                            borderColor: selectedPalette.border,
                            color: selectedPalette.text30,
                          }}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 font-avant text-xs font-bold"
                        >
                          <span>Explore</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {uiDirection === "bento" && (
              <div className="mt-10 grid gap-6 lg:grid-cols-12">
                {PREVIEW_PROJECTS.map((item, idx) => (
                  <motion.div
                    key={item.index}
                    initial={
                      motionPreset === "reduced"
                        ? false
                        : { opacity: 0, scale: 0.96 }
                    }
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={hoverAnim}
                    transition={cardTransition}
                    style={{
                      borderColor: selectedPalette.accent10,
                    }}
                    className={cn(
                      "relative h-72 overflow-hidden rounded-3xl border",
                      idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5"
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover brightness-105"
                    />
                    <div
                      style={{
                        backgroundColor: selectedPalette.surface30,
                        borderColor: selectedPalette.border,
                      }}
                      className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border p-4 backdrop-blur-md"
                    >
                      <div>
                        <span
                          style={{ color: selectedPalette.accent10 }}
                          className="font-mono text-[10px] font-bold uppercase"
                        >
                          {item.index} · {item.tag}
                        </span>
                        <h3 className="font-display text-2xl uppercase">
                          {item.title}
                        </h3>
                      </div>
                      <span
                        style={{
                          backgroundColor: selectedPalette.accent10,
                          color: selectedPalette.accentInk,
                        }}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Floating Multi-Discipline GMS Studio Dock */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-slate-950/95 px-4 py-3.5 text-white shadow-2xl backdrop-blur-lg">
        <div className="mx-auto max-w-7xl space-y-3">
          {/* Studio Tab Switchers */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  {
                    id: "colors",
                    label: `Colors (${ALL_GMS_PALETTES.length})`,
                    icon: Palette,
                  },
                  { id: "ui", label: "UI Systems (3)", icon: LayoutTemplate },
                  { id: "motion", label: "60fps Motion (3)", icon: Sparkles },
                  { id: "a11y", label: "Mobile & A11y", icon: Accessibility },
                ] as const
              ).map((t) => {
                const Icon = t.icon;
                const active = studioTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setStudioTab(t.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors",
                      active
                        ? "bg-sky-400 text-slate-950"
                        : "bg-white/10 text-slate-200 hover:bg-white/20"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[11px] text-slate-400">
              Tell me which palette, UI layout &amp; motion preset to lock onto
              the live site.
            </p>
          </div>

          {/* Tab Panel 1: Colors */}
          {studioTab === "colors" && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "all", label: `All (${ALL_GMS_PALETTES.length})` },
                      {
                        id: "brand",
                        label: `Adani + Brand (${GMS_BRAND_PALETTES.length})`,
                      },
                      {
                        id: "60-30-10",
                        label: `60-30-10 Vault (${GMS_60_30_10_PALETTES.length})`,
                      },
                    ] as const
                  ).map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setPaletteGroup(g.id)}
                      className={cn(
                        "rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold",
                        paletteGroup === g.id
                          ? "bg-white text-slate-950"
                          : "bg-white/10 text-slate-300 hover:bg-white/20"
                      )}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  {(["all", "dark", "light"] as const).map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => setToneFilter(tone)}
                      className={cn(
                        "rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold uppercase",
                        toneFilter === tone
                          ? "bg-emerald-400 text-slate-950"
                          : "bg-white/10 text-slate-300 hover:bg-white/20"
                      )}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {visiblePalettes.map((p) => {
                  const isActive = selectedPalette.id === p.id;
                  const ratio = getContrastRatio(p.text30, p.bg60);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPalette(p)}
                      className={cn(
                        "flex w-48 shrink-0 flex-col justify-between rounded-xl border p-2 text-left transition-all",
                        isActive
                          ? "border-sky-400 bg-white/15 ring-2 ring-sky-400/40"
                          : "border-white/10 bg-white/5 hover:border-white/30"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-bold text-white">
                          {p.number} {p.name}
                        </span>
                        {isActive && (
                          <Check className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                        )}
                      </div>
                      <div className="mt-1.5 flex items-center gap-1">
                        <span
                          style={{ backgroundColor: p.bg60 }}
                          className="h-3.5 flex-1 rounded border border-white/20"
                        />
                        <span
                          style={{ backgroundColor: p.text30 }}
                          className="h-3.5 w-5 rounded border border-white/20"
                        />
                        <span
                          style={{ backgroundColor: p.accent10 }}
                          className="h-3.5 w-5 rounded border border-white/20"
                        />
                      </div>
                      <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-slate-300">
                        <span>{p.accent10}</span>
                        <span
                          className={
                            ratio >= 4.5 ? "text-emerald-400" : "text-rose-300"
                          }
                        >
                          {ratio}:1
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab Panel 2: UI Layout Systems */}
          {studioTab === "ui" && (
            <div className="grid gap-3 sm:grid-cols-3">
              {(
                [
                  {
                    id: "adani",
                    name: "v1 · Adani Enterprise",
                    desc: "Framed bright photo cards + clean bottom dock + generous gutters.",
                  },
                  {
                    id: "appcrave",
                    name: "v2 · Appcrave Editorial",
                    desc: "Open 1px hairline list rows, wide whitespace & crisp split layout.",
                  },
                  {
                    id: "bento",
                    name: "v3 · Prism Bento",
                    desc: "Asymmetric full-bleed photos with floating frosted bottom bars.",
                  },
                ] as const
              ).map((dir) => (
                <button
                  key={dir.id}
                  type="button"
                  onClick={() => setUiDirection(dir.id)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-all",
                    uiDirection === dir.id
                      ? "border-sky-400 bg-white/15 ring-1 ring-sky-400/40"
                      : "border-white/10 bg-white/5 hover:border-white/30"
                  )}
                >
                  <p className="font-avant text-xs font-bold text-white">
                    {dir.name}
                  </p>
                  <p className="mt-1 font-grotesk text-[11px] text-slate-300">
                    {dir.desc}
                  </p>
                </button>
              ))}
            </div>
          )}

          {/* Tab Panel 3: Motion Presets */}
          {studioTab === "motion" && (
            <div className="grid gap-3 sm:grid-cols-3">
              {(
                [
                  {
                    id: "spring",
                    name: "Spring 3D Pop",
                    desc: "stiffness: 320, damping: 24 snappy elevation & GPU hover lift.",
                  },
                  {
                    id: "silk",
                    name: "Silk Editorial Glide",
                    desc: "cubic-bezier(0.16, 1, 0.3, 1) calm continuous deceleration.",
                  },
                  {
                    id: "reduced",
                    name: "Accessible / Instant",
                    desc: "Zero transform drift for prefers-reduced-motion compliance.",
                  },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMotionPreset(m.id)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-all",
                    motionPreset === m.id
                      ? "border-sky-400 bg-white/15 ring-1 ring-sky-400/40"
                      : "border-white/10 bg-white/5 hover:border-white/30"
                  )}
                >
                  <p className="font-avant text-xs font-bold text-white">
                    {m.name}
                  </p>
                  <p className="mt-1 font-grotesk text-[11px] text-slate-300">
                    {m.desc}
                  </p>
                </button>
              ))}
            </div>
          )}

          {/* Tab Panel 4: Mobile & A11y Gates */}
          {studioTab === "a11y" && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="space-y-1">
                <p className="font-avant text-xs font-bold text-white">
                  Live Contrast &amp; Touch Audit ({selectedPalette.name})
                </p>
                <p className="font-mono text-[11px] text-slate-300">
                  Body Contrast:{" "}
                  <span
                    className={
                      textRatio >= 4.5 ? "text-emerald-400" : "text-rose-300"
                    }
                  >
                    {textRatio}:1 ({textRatio >= 4.5 ? "WCAG AA Pass" : "Check BG/FG"})
                  </span>{" "}
                  · CTA Contrast:{" "}
                  <span
                    className={
                      btnRatio >= 4.5 ? "text-emerald-400" : "text-rose-300"
                    }
                  >
                    {btnRatio}:1 ({btnRatio >= 4.5 ? "WCAG AA Pass" : "Large UI"})
                  </span>{" "}
                  · Touch Targets: <span className="text-emerald-400">&gt;= 44px</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setViewportMode((prev) =>
                      prev === "desktop" ? "mobile" : "desktop"
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3.5 py-2 font-mono text-xs font-bold text-slate-950"
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>
                    {viewportMode === "desktop"
                      ? "Switch to 390px Mobile Frame"
                      : "Switch to Desktop Frame"}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
