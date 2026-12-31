"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Headphones,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { mesh } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import { Button } from "@/components/ui/button";
import { useBrandPalette } from "@/lib/brand-palette";
import { SITE_CONFIG } from "@/lib/data";
import { useLanguage } from "@/lib/language";
import { getCopy } from "@/lib/site-copy";
import { cn } from "@/lib/utils";

const smoothEase = [0.25, 0.1, 0.25, 1] as const;

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: SITE_CONFIG.email,
    href: `mailto:${SITE_CONFIG.email}`,
  },
  {
    icon: Phone,
    label: SITE_CONFIG.salesPhone,
    href: `tel:${SITE_CONFIG.salesPhone}`,
  },
  {
    icon: Headphones,
    label: `${SITE_CONFIG.supportPhone} (Support)`,
    href: `tel:${SITE_CONFIG.supportPhone}`,
  },
];

interface GlobeWireframeProps {
  width?: number;
  height?: number;
  className?: string;
  strokeColor?: string;
  strokeWidth?: number;
  graticuleColor?: string;
  graticuleOpacity?: number;
  sphereOutlineColor?: string;
  sphereOutlineWidth?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  rotateToLocation?: string | [number, number];
  rotateCities?: string[];
  rotationSpeed?: number;
  initialRotation?: [number, number];
  enableInteraction?: boolean;
  showGraticule?: boolean;
  countryFillColor?: string;
  countryHoverColor?: string;
  variant?: "wireframe" | "wireframesolid" | "solid";
  scale?: number;
  backgroundColor?: string;
}

interface WorldAtlasTopology extends Topology {
  objects: {
    countries: GeometryCollection;
  };
}

const DEG2RAD = Math.PI / 180;

function ringToUnitPolyline(coords: number[][]): Float32Array {
  const out = new Float32Array(coords.length * 3);
  for (let i = 0; i < coords.length; i++) {
    const lon = coords[i][0] * DEG2RAD;
    const lat = coords[i][1] * DEG2RAD;
    const cosLat = Math.cos(lat);
    out[i * 3] = cosLat * Math.sin(lon);
    out[i * 3 + 1] = Math.sin(lat);
    out[i * 3 + 2] = cosLat * Math.cos(lon);
  }
  return out;
}

const GRATICULE_LINES: Float32Array[] = (() => {
  const lines: Float32Array[] = [];
  for (let lon = -180; lon < 180; lon += 15) {
    const ring: number[][] = [];
    for (let lat = -80; lat <= 80; lat += 6) {
      ring.push([lon, lat]);
    }
    lines.push(ringToUnitPolyline(ring));
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const ring: number[][] = [];
    for (let lon = -180; lon <= 180; lon += 6) {
      ring.push([lon, lat]);
    }
    lines.push(ringToUnitPolyline(ring));
  }
  return lines;
})();

function traceUnitPolylines(
  ctx: CanvasRenderingContext2D,
  lines: Float32Array[],
  cx: number,
  cy: number,
  radius: number,
  cosYaw: number,
  sinYaw: number,
  cosPitch: number,
  sinPitch: number
) {
  for (let l = 0; l < lines.length; l++) {
    const arr = lines[l];
    const len = arr.length;
    if (len < 6) continue;

    let prevScreenX = 0;
    let prevScreenY = 0;
    let prevZ = -1;

    for (let i = 0; i < len; i += 3) {
      const vx = arr[i];
      const vy = arr[i + 1];
      const vz = arr[i + 2];

      const x1 = vx * cosYaw + vz * sinYaw;
      const z1 = vz * cosYaw - vx * sinYaw;
      const y2 = vy * cosPitch + z1 * sinPitch;
      const z2 = z1 * cosPitch - vy * sinPitch;

      const sx = cx + x1 * radius;
      const sy = cy - y2 * radius;

      if (i === 0) {
        if (z2 >= 0) {
          ctx.moveTo(sx, sy);
        }
      } else if (prevZ >= 0 && z2 >= 0) {
        ctx.lineTo(sx, sy);
      } else if (prevZ >= 0 && z2 < 0) {
        const t = prevZ / (prevZ - z2);
        ctx.lineTo(
          prevScreenX + (sx - prevScreenX) * t,
          prevScreenY + (sy - prevScreenY) * t
        );
      } else if (prevZ < 0 && z2 >= 0) {
        const t = prevZ / (prevZ - z2);
        ctx.moveTo(
          prevScreenX + (sx - prevScreenX) * t,
          prevScreenY + (sy - prevScreenY) * t
        );
        ctx.lineTo(sx, sy);
      }

      prevScreenX = sx;
      prevScreenY = sy;
      prevZ = z2;
    }
  }
}

let cachedCountriesPromise: Promise<Float32Array[]> | null = null;

function getCountriesData(): Promise<Float32Array[]> {
  if (!cachedCountriesPromise) {
    cachedCountriesPromise = fetch(
      "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
    )
      .then((res) => res.json() as Promise<WorldAtlasTopology>)
      .then((world) => {
        const geoMesh = mesh(world, world.objects.countries);
        const lines: Float32Array[] = [];
        for (let i = 0; i < geoMesh.coordinates.length; i++) {
          const ring = geoMesh.coordinates[i];
          if (ring.length >= 2) {
            lines.push(ringToUnitPolyline(ring));
          }
        }
        return lines;
      })
      .catch(() => []);
  }
  return cachedCountriesPromise;
}

const cityCoordinates: Record<string, [number, number]> = {
  udaipur: [24.5854, 73.7125],
  "san francisco": [37.7749, -122.4194],
  "new york": [40.7128, -74.006],
  london: [51.5074, -0.1278],
  tokyo: [35.6762, 139.6503],
  dubai: [25.2048, 55.2708],
  singapore: [1.3521, 103.8198],
  sydney: [-33.8688, 151.2093],
  mumbai: [19.076, 72.8777],
};

export function GlobeWireframe({
  width,
  height,
  className = "aspect-square w-full max-w-150",
  strokeColor = "currentColor",
  strokeWidth = 0.7,
  graticuleColor = "currentColor",
  graticuleOpacity = 0.16,
  sphereOutlineColor = "currentColor",
  sphereOutlineWidth = 1.2,
  autoRotate = true,
  autoRotateSpeed = 0.4,
  rotateToLocation,
  rotateCities = [],
  rotationSpeed = 3000,
  initialRotation = [-73, -24],
  enableInteraction = true,
  showGraticule = true,
  countryFillColor,
  variant = "wireframesolid",
  scale = 1,
  backgroundColor,
}: GlobeWireframeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const worldDataRef = useRef<Float32Array[]>([]);
  const rotationRef = useRef<[number, number]>(initialRotation);
  const isDraggingRef = useRef(false);
  const lastMouseRef = useRef([0, 0]);
  const isVisibleRef = useRef(false);
  const isOccludedRef = useRef(false);
  const dragDirtyRef = useRef(false);
  const lastScrollAtRef = useRef(0);
  const cityAnimFrameRef = useRef<number | null>(null);
  const cityIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const currentCityIndexRef = useRef(0);
  const sizeRef = useRef({ w: width || 320, h: height || 320 });
  const [cursorMode, setCursorMode] = useState<"grab" | "grabbing" | "default">(
    enableInteraction ? "grab" : "default"
  );

  const styleRef = useRef({
    strokeColor,
    strokeWidth,
    graticuleColor,
    graticuleOpacity,
    sphereOutlineColor,
    sphereOutlineWidth,
    showGraticule,
    variant,
    scale,
    defaultCountryFillColor:
      countryFillColor || (variant === "solid" ? "currentColor" : "none"),
    defaultBackgroundColor: backgroundColor || "transparent",
  });

  useEffect(() => {
    styleRef.current = {
      strokeColor,
      strokeWidth,
      graticuleColor,
      graticuleOpacity,
      sphereOutlineColor,
      sphereOutlineWidth,
      showGraticule,
      variant,
      scale,
      defaultCountryFillColor:
        countryFillColor || (variant === "solid" ? "currentColor" : "none"),
      defaultBackgroundColor: backgroundColor || "transparent",
    };
  }, [
    backgroundColor,
    countryFillColor,
    graticuleColor,
    graticuleOpacity,
    scale,
    showGraticule,
    sphereOutlineColor,
    sphereOutlineWidth,
    strokeColor,
    strokeWidth,
    variant,
  ]);

  const drawGlobe = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { w, h } = sizeRef.current;
    if (!w || !h) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const s = styleRef.current;
    const radius = (Math.min(w, h) / 2) * s.scale * 0.9;

    if (s.defaultBackgroundColor !== "transparent") {
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2);
      ctx.fillStyle = s.defaultBackgroundColor;
      ctx.fill();
    }

    const cx = w / 2;
    const cy = h / 2;
    const yaw = rotationRef.current[0] * DEG2RAD;
    const pitch = rotationRef.current[1] * DEG2RAD;
    const cosYaw = Math.cos(yaw);
    const sinYaw = Math.sin(yaw);
    const cosPitch = Math.cos(pitch);
    const sinPitch = Math.sin(pitch);

    if (s.variant === "wireframe" && s.showGraticule && s.graticuleOpacity > 0) {
      ctx.globalAlpha = s.graticuleOpacity;
      ctx.strokeStyle = s.graticuleColor;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      traceUnitPolylines(
        ctx,
        GRATICULE_LINES,
        cx,
        cy,
        radius,
        cosYaw,
        sinYaw,
        cosPitch,
        sinPitch
      );
      ctx.stroke();
    }

    const countryLines = worldDataRef.current;
    if (countryLines.length > 0) {
      ctx.globalAlpha = s.variant === "solid" ? 0.35 : 0.9;
      ctx.strokeStyle = s.strokeColor;
      ctx.lineWidth = s.variant === "solid" ? s.strokeWidth * 0.5 : s.strokeWidth;
      ctx.beginPath();
      traceUnitPolylines(
        ctx,
        countryLines,
        cx,
        cy,
        radius,
        cosYaw,
        sinYaw,
        cosPitch,
        sinPitch
      );
      ctx.stroke();
    }

    ctx.globalAlpha = 0.65;
    ctx.strokeStyle = s.sphereOutlineColor;
    ctx.lineWidth = s.sphereOutlineWidth;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }, []);

  useEffect(() => {
    let active = true;
    const loadGlobe = () => {
      getCountriesData().then((countries) => {
        if (!active) return;
        worldDataRef.current = countries;
        drawGlobe();
      });
    };

    const el = containerRef.current;
    if (typeof IntersectionObserver !== "undefined" && el) {
      let triggered = false;
      const timerId = window.setTimeout(() => {
        if (!triggered && active) {
          triggered = true;
          preObserver.disconnect();
          loadGlobe();
        }
      }, 2400);
      const preObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting && !triggered) {
            triggered = true;
            window.clearTimeout(timerId);
            preObserver.disconnect();
            loadGlobe();
          }
        },
        { rootMargin: "900px 0px" }
      );
      preObserver.observe(el);
      return () => {
        active = false;
        window.clearTimeout(timerId);
        preObserver.disconnect();
      };
    }

    loadGlobe();
    return () => {
      active = false;
    };
  }, [drawGlobe]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateDimensions = () => {
      const w = width || container.offsetWidth || 320;
      const h = height || w;
      sizeRef.current = { w, h };
      drawGlobe();
    };

    updateDimensions();

    const ro = new ResizeObserver(updateDimensions);
    ro.observe(container);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const checkFooterOcclusion = () => {
      if (document.documentElement.dataset.footerCovers === "1") {
        isOccludedRef.current = true;
        return;
      }
      const footer = document.querySelector("footer");
      if (footer && window.innerWidth >= 768) {
        const rect = footer.getBoundingClientRect();
        isOccludedRef.current = rect.left < window.innerWidth * 0.22;
      } else {
        isOccludedRef.current = false;
      }
      const cRect = containerRef.current?.getBoundingClientRect();
      if (cRect && (cRect.bottom < -40 || cRect.top > window.innerHeight + 40)) {
        isVisibleRef.current = false;
      }
    };
    const onScrollMark = () => {
      lastScrollAtRef.current = performance.now();
      checkFooterOcclusion();
    };
    window.addEventListener("scroll", onScrollMark, { passive: true });
    window.addEventListener("matrix:footer-cover-change", checkFooterOcclusion);
    checkFooterOcclusion();

    return () => {
      ro.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", onScrollMark);
      window.removeEventListener("matrix:footer-cover-change", checkFooterOcclusion);
    };
  }, [drawGlobe, height, width]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!autoRotate || rotateCities.length > 0 || prefersReduced) {
      drawGlobe();
      return;
    }

    let rafId = 0;
    let lastDraw = 0;
    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (dragDirtyRef.current) {
        dragDirtyRef.current = false;
        lastDraw = now;
        drawGlobe();
        return;
      }
      if (
        !isVisibleRef.current ||
        isOccludedRef.current ||
        isDraggingRef.current ||
        document.documentElement.dataset.footerCovers === "1"
      ) {
        return;
      }
      const isScrolling = now - lastScrollAtRef.current < 105;
      if (isScrolling) {
        return;
      }
      const dtScale = lastDraw ? Math.min(2.5, (now - lastDraw) / 16.67) : 1;
      lastDraw = now;
      rotationRef.current = [
        (rotationRef.current[0] + autoRotateSpeed * dtScale) % 360,
        rotationRef.current[1],
      ];
      drawGlobe();
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoRotate, autoRotateSpeed, drawGlobe, rotateCities.length]);

  useEffect(() => {
    if (!rotateToLocation) return;
    const coordinates: [number, number] =
      typeof rotateToLocation === "string"
        ? cityCoordinates[rotateToLocation.toLowerCase()] || [24.5854, 73.7125]
        : rotateToLocation;
    rotationRef.current = [-coordinates[1], -coordinates[0]];
    drawGlobe();
  }, [drawGlobe, rotateToLocation]);

  useEffect(() => {
    if (rotateCities.length === 0) return;

    const rotateToNextCity = () => {
      if (!isVisibleRef.current || isOccludedRef.current) return;
      const nextIndex = (currentCityIndexRef.current + 1) % rotateCities.length;
      currentCityIndexRef.current = nextIndex;
      const city = rotateCities[nextIndex].toLowerCase();
      const coordinates = cityCoordinates[city];
      if (!coordinates) return;

      if (cityAnimFrameRef.current) cancelAnimationFrame(cityAnimFrameRef.current);
      const from: [number, number] = [...rotationRef.current];
      const to: [number, number] = [-coordinates[1], -coordinates[0]];
      const startTime = performance.now();
      const duration = rotationSpeed * 0.6;

      const animateStep = (now: number) => {
        const t = Math.min((now - startTime) / duration, 1);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        rotationRef.current = [
          from[0] + (to[0] - from[0]) * eased,
          from[1] + (to[1] - from[1]) * eased,
        ];
        drawGlobe();
        if (t < 1) {
          cityAnimFrameRef.current = requestAnimationFrame(animateStep);
        }
      };
      cityAnimFrameRef.current = requestAnimationFrame(animateStep);
    };

    cityIntervalRef.current = setInterval(rotateToNextCity, rotationSpeed);
    return () => {
      if (cityIntervalRef.current) clearInterval(cityIntervalRef.current);
      if (cityAnimFrameRef.current) cancelAnimationFrame(cityAnimFrameRef.current);
    };
  }, [drawGlobe, rotateCities, rotationSpeed]);

  useEffect(() => {
    drawGlobe();
  }, [drawGlobe, strokeColor, graticuleColor, sphereOutlineColor]);

  const handleMouseDown = (event: React.MouseEvent) => {
    if (!enableInteraction) return;
    isDraggingRef.current = true;
    setCursorMode("grabbing");
    lastMouseRef.current = [event.clientX, event.clientY];
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!isDraggingRef.current || !enableInteraction) return;

    const dx = event.clientX - lastMouseRef.current[0];
    const dy = event.clientY - lastMouseRef.current[1];

    rotationRef.current = [
      rotationRef.current[0] + dx * 0.5,
      Math.max(-90, Math.min(90, rotationRef.current[1] - dy * 0.5)),
    ];
    lastMouseRef.current = [event.clientX, event.clientY];
    dragDirtyRef.current = true;
  };

  const stopDragging = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setCursorMode(enableInteraction ? "grab" : "default");
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive global delivery globe"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className="h-full w-full"
        style={{ cursor: cursorMode }}
      />
    </div>
  );
}

const FormDots = React.forwardRef<
  React.ComponentRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => {
  const isHorizontal = orientation === "horizontal";
  return (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden",
        isHorizontal ? "w-full" : "h-full",
        className
      )}
      {...props}
    >
      <div className={cn("relative", isHorizontal ? "h-4 w-full" : "h-full w-4")}>
        <div
          className="absolute inset-0 bg-repeat text-white/25"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 0.85px, transparent 0.85px)",
            backgroundSize: isHorizontal ? "6px 100%" : "100% 6px",
            maskImage: isHorizontal
              ? "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)"
              : "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        />
      </div>
    </SeparatorPrimitive.Root>
  );
});
FormDots.displayName = "FormDots";

interface ContactWithGlobeProps {
  title?: string;
  subtitle?: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function ContactWithGlobe({
  title,
  subtitle,
  description,
  className,
  children,
}: ContactWithGlobeProps) {
  const { mode } = useBrandPalette();
  const { lang } = useLanguage();
  const cgCopy = getCopy(lang).contactGlobe;
  const resolvedTitle = title ?? cgCopy.title;
  const resolvedSubtitle = subtitle ?? cgCopy.eyebrow;
  const resolvedDescription = description ?? cgCopy.description;
  const isMono = mode === "mono";
  const isLogo = mode === "logo";
  const [selectedService, setSelectedService] = useState<string>(
    cgCopy.serviceOptions[0]
  );
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const summaryText = `Project Inquiry: ${selectedService}\nName: ${name}${
    company ? `\nCompany: ${company}` : ""
  }\nEmail: ${email}\nDetails: ${message}`;

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `New Inquiry: ${selectedService} (${name})`
  )}&body=${encodeURIComponent(summaryText)}`;

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    summaryText
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <div className="mb-12 flex flex-col items-center gap-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="inline-flex items-center rounded-full border border-[var(--brand-pill-border)] bg-[var(--brand-pill-bg)] px-4 py-1.5"
        >
          <span className="font-mono text-xs font-semibold tracking-wider text-[var(--brand-dark-accent)] uppercase">
            {resolvedSubtitle}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: smoothEase }}
          className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl lg:text-6xl"
        >
          {resolvedTitle}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: smoothEase }}
          className="max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base"
        >
          {resolvedDescription}
        </motion.p>
      </div>

      {children ? <div className="mx-auto mb-14 max-w-4xl">{children}</div> : null}

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-2">
        {/* Left Column: Direct Channels + Interactive Globe */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: smoothEase }}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-1.5">
            <h3 className="font-avant text-xl font-bold text-white">
              {cgCopy.getInTouchHeading}
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {cgCopy.getInTouchBody}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {CONTACT_LINKS.map(({ icon: Icon, label, href }, i) => (
              <motion.a
                key={label}
                href={href}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + i * 0.08,
                  ease: smoothEase,
                }}
                className="group flex w-fit items-center gap-3 text-sm text-slate-300 transition-colors duration-200 hover:text-white"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] transition-colors duration-200 group-hover:border-[var(--brand-pill-border)] group-hover:bg-[var(--brand-pill-bg)]">
                  <Icon className="h-4 w-4 text-slate-400 transition-colors duration-200 group-hover:text-[var(--brand-dark-accent)]" />
                </div>
                <span>{label}</span>
              </motion.a>
            ))}
          </div>

          <div className="relative h-64 overflow-hidden sm:h-72">
            <GlobeWireframe
              className="absolute top-0 left-0 aspect-square w-full max-w-full"
              variant="wireframe"
              autoRotate
              autoRotateSpeed={0.35}
              strokeColor={
                isMono
                  ? "rgba(255, 255, 255, 0.54)"
                  : isLogo
                    ? "rgba(48, 187, 251, 0.52)"
                    : "rgba(56, 189, 248, 0.45)"
              }
              graticuleColor={
                isMono
                  ? "rgba(255, 255, 255, 0.14)"
                  : isLogo
                    ? "rgba(249, 171, 25, 0.16)"
                    : "rgba(56, 189, 248, 0.14)"
              }
              sphereOutlineColor={
                isMono
                  ? "rgba(59, 130, 246, 0.48)"
                  : isLogo
                    ? "rgba(245, 32, 41, 0.42)"
                    : "rgba(125, 211, 252, 0.35)"
              }
              strokeWidth={0.75}
              graticuleOpacity={0.22}
            />
            <div
              className={
                isMono
                  ? "pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-transparent"
                  : "pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#070B14] via-[#070B14]/75 to-transparent"
              }
            />
          </div>
        </motion.div>

        {/* Right Column: Linear/Resend-Inspired Card with FormDots */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.25, ease: smoothEase }}
          className={
            isMono
              ? "rounded-2xl border border-white/12 bg-[#0A0A0D]/95 p-6 shadow-2xl shadow-black/40 sm:p-8"
              : "rounded-2xl border border-white/12 bg-[#0B1120]/90 p-6 shadow-2xl shadow-black/40 sm:p-8"
          }
        >
          {submitted ? (
            <div className="flex flex-col items-start py-6">
              <div
                className={
                  isMono
                    ? "mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-pill-bg)] text-[var(--brand-dark-accent)]"
                    : "mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400"
                }
              >
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-avant text-xl font-bold text-white">
                {lang === "hi"
                  ? `Message bhejne ke liye ready hai, ${name}`
                  : `Ready to send, ${name}`}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {lang === "hi" ? (
                  <>
                    Aapki{" "}
                    <span className="font-semibold text-[var(--brand-dark-accent)]">
                      {selectedService}
                    </span>{" "}
                    inquiry email app mein open ho chuki hai. Aap chahein toh
                    isse directly WhatsApp par bhi bhej sakte hain.
                  </>
                ) : (
                  <>
                    Your inquiry draft for{" "}
                    <span className="font-semibold text-[var(--brand-dark-accent)]">
                      {selectedService}
                    </span>{" "}
                    opened in your email app. You can also send it on WhatsApp right
                    away.
                  </>
                )}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    isMono
                      ? "inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                      : "inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                  }
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {lang === "hi" ? "WhatsApp Par Bhejein" : "Send on WhatsApp"}
                  </span>
                </a>
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--brand-dark-accent)] px-4 py-2 text-sm font-semibold text-[var(--brand-dark-accent-ink)] transition-colors hover:bg-[var(--brand-dark-accent-hover)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>
                    {lang === "hi" ? "Email Dubara Kholein" : "Open Email Again"}
                  </span>
                </a>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setCompany("");
                    setEmail("");
                    setMessage("");
                  }}
                >
                  {lang === "hi" ? "Details Edit Karein" : "Edit message"}
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <h3 className="mb-0.5 font-avant text-lg font-bold text-white">
                  {cgCopy.sendHeading}
                </h3>
                <p className="text-sm text-slate-400">
                  {cgCopy.sendBody}
                </p>
              </div>

              <FormDots />

              <div className="flex flex-wrap gap-2">
                {cgCopy.serviceOptions.map((service) => {
                  const active = selectedService === service;
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                        active
                          ? "border-[var(--brand-dark-accent)] bg-[var(--brand-dark-accent)] text-[var(--brand-dark-accent-ink)]"
                          : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
                      )}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="globe-contact-name" className="font-mono text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                    {cgCopy.nameLabel}
                  </label>
                  <input
                    id="globe-contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-[border-color,box-shadow] duration-200 focus:border-[var(--brand-pill-border)] focus:ring-2 focus:ring-[var(--brand-pill-bg)]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="globe-contact-company" className="font-mono text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                    {cgCopy.companyLabel}
                  </label>
                  <input
                    id="globe-contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your Company"
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-[border-color,box-shadow] duration-200 focus:border-[var(--brand-pill-border)] focus:ring-2 focus:ring-[var(--brand-pill-bg)]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="globe-contact-email" className="font-mono text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                  {cgCopy.emailLabel}
                </label>
                <input
                  id="globe-contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-[border-color,box-shadow] duration-200 focus:border-[var(--brand-pill-border)] focus:ring-2 focus:ring-[var(--brand-pill-bg)]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="globe-contact-message" className="font-mono text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                  {cgCopy.detailsLabel}
                </label>
                <textarea
                  id="globe-contact-message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={cgCopy.detailsPlaceholder}
                  className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-[border-color,box-shadow] duration-200 focus:border-[var(--brand-pill-border)] focus:ring-2 focus:ring-[var(--brand-pill-bg)]"
                />
              </div>

              <Button
                type="submit"
                className="group h-11 w-fit rounded-xl bg-[var(--brand-dark-accent)] px-8 text-sm font-semibold text-[var(--brand-dark-accent-ink)] hover:bg-[var(--brand-dark-accent-hover)]"
              >
                <span>{cgCopy.submitButton}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
