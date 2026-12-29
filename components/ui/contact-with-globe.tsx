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
import * as d3 from "d3";
import { feature } from "topojson-client";
import type {
  GeometryCollection,
  GeometryObject,
  Topology,
} from "topojson-specification";
import type { GeoPermissibleObjects } from "d3";
import { Button } from "@/components/ui/button";
import { useBrandPalette } from "@/lib/brand-palette";
import { SITE_CONFIG } from "@/lib/data";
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

const SERVICES_OPTIONS = [
  "Web & App Development",
  "Business Systems & CMS",
  "Digital Growth & SEO",
  "IT Consulting & Team",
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

interface GeoFeature {
  type: string;
  geometry: GeometryObject;
  properties: Record<string, unknown>;
}

interface WorldAtlasTopology extends Topology {
  objects: {
    countries: GeometryCollection;
  };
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
  countryHoverColor,
  variant = "wireframesolid",
  scale = 1,
  backgroundColor,
}: GlobeWireframeProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [worldData, setWorldData] = useState<GeoFeature[]>([]);
  const [rotation, setRotation] = useState<[number, number]>(initialRotation);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMouse, setLastMouse] = useState([0, 0]);
  const [isVisible, setIsVisible] = useState(false);
  const rotationInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const rotationAnimFrame = useRef<number | null>(null);
  const rotationStartTime = useRef<number | null>(null);
  const rotationFrom = useRef<[number, number]>([0, 0]);
  const rotationTo = useRef<[number, number]>([0, 0]);
  const animationFrame = useRef<number | null>(null);
  const [currentCityIndex, setCurrentCityIndex] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const resizeObserver = useRef<ResizeObserver | null>(null);
  const rotationRef = useRef(rotation);

  useEffect(() => {
    rotationRef.current = rotation;
  }, [rotation]);

  const useResponsive = !width && !height;
  const finalWidth = useResponsive ? dimensions.width : width || 500;
  const finalHeight = useResponsive ? dimensions.height : height || 500;

  const defaultCountryFillColor =
    countryFillColor || (variant === "solid" ? "currentColor" : "none");
  const defaultBackgroundColor = backgroundColor || "transparent";

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateDimensions = () => {
      if (container && useResponsive) {
        const w = container.offsetWidth || 320;
        setDimensions({ width: w, height: w });
      }
    };

    updateDimensions();

    if (useResponsive) {
      resizeObserver.current = new ResizeObserver(updateDimensions);
      resizeObserver.current.observe(container);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(container);

    return () => {
      if (resizeObserver.current) {
        resizeObserver.current.disconnect();
      }
      observer.unobserve(container);
    };
  }, [useResponsive]);

  useEffect(() => {
    let active = true;
    const loadWorldData = async () => {
      try {
        const response = await fetch(
          "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
        );
        const world = (await response.json()) as WorldAtlasTopology;
        const countries = feature(world, world.objects.countries)
          .features as GeoFeature[];
        if (active) setWorldData(countries);
      } catch {
        if (active) {
          setWorldData([]);
        }
      }
    };
    loadWorldData();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!autoRotate || !isVisible || isDragging || rotateCities.length > 0) {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
        animationFrame.current = null;
      }
      return;
    }

    const rotate = () => {
      setRotation((prev) => [(prev[0] + autoRotateSpeed) % 360, prev[1]]);
      animationFrame.current = requestAnimationFrame(rotate);
    };

    animationFrame.current = requestAnimationFrame(rotate);

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [autoRotate, autoRotateSpeed, isVisible, isDragging, rotateCities.length]);

  const animateRotationTo = useCallback(
    (target: [number, number], duration = 1200) => {
      if (rotationAnimFrame.current) {
        cancelAnimationFrame(rotationAnimFrame.current);
      }

      rotationFrom.current = rotationRef.current;
      rotationTo.current = target;
      rotationStartTime.current = performance.now();

      const animate = (time: number) => {
        const elapsed = time - (rotationStartTime.current || 0);
        const t = Math.min(elapsed / duration, 1);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

        const lon =
          rotationFrom.current[0] +
          (rotationTo.current[0] - rotationFrom.current[0]) * eased;
        const lat =
          rotationFrom.current[1] +
          (rotationTo.current[1] - rotationFrom.current[1]) * eased;

        setRotation([lon, lat]);

        if (t < 1) {
          rotationAnimFrame.current = requestAnimationFrame(animate);
        }
      };

      rotationAnimFrame.current = requestAnimationFrame(animate);
    },
    []
  );

  useEffect(() => {
    if (rotateCities.length === 0 || !isVisible) return;

    const rotateToNextCity = () => {
      const nextIndex = (currentCityIndex + 1) % rotateCities.length;
      const city = rotateCities[nextIndex].toLowerCase();
      const coordinates = cityCoordinates[city];

      if (coordinates) {
        animateRotationTo([-coordinates[1], -coordinates[0]], rotationSpeed * 0.6);
        setCurrentCityIndex(nextIndex);
      }
    };

    const city = rotateCities[currentCityIndex].toLowerCase();
    const coordinates = cityCoordinates[city];
    if (coordinates) {
      animateRotationTo([-coordinates[1], -coordinates[0]], rotationSpeed * 0.6);
    }

    rotationInterval.current = setInterval(rotateToNextCity, rotationSpeed);
    return () => {
      if (rotationInterval.current) clearInterval(rotationInterval.current);
    };
  }, [rotateCities, currentCityIndex, rotationSpeed, isVisible, animateRotationTo]);

  useEffect(() => {
    if (!rotateToLocation) return;
    const coordinates: [number, number] =
      typeof rotateToLocation === "string"
        ? cityCoordinates[rotateToLocation.toLowerCase()] || [24.5854, 73.7125]
        : rotateToLocation;
    setRotation([-coordinates[1], -coordinates[0]]);
  }, [rotateToLocation]);

  const handleMouseDown = (event: React.MouseEvent) => {
    if (!enableInteraction) return;
    setIsDragging(true);
    const rect = svgRef.current?.getBoundingClientRect();
    if (rect) {
      setLastMouse([event.clientX - rect.left, event.clientY - rect.top]);
    }
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!isDragging || !enableInteraction) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    const currentMouse = [event.clientX - rect.left, event.clientY - rect.top];
    const dx = currentMouse[0] - lastMouse[0];
    const dy = currentMouse[1] - lastMouse[1];

    setRotation((prev) => [
      prev[0] + dx * 0.5,
      Math.max(-90, Math.min(90, prev[1] - dy * 0.5)),
    ]);
    setLastMouse(currentMouse);
  };

  const handleMouseUp = () => setIsDragging(false);
  const handleMouseLeave = () => setIsDragging(false);

  useEffect(() => {
    if (!svgRef.current || !isVisible) return;
    if (useResponsive && dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const finalCountryFill =
      variant === "solid" ? defaultCountryFillColor : "none";
    const finalStrokeWidth = variant === "solid" ? strokeWidth * 0.5 : strokeWidth;
    const finalOpacity = variant === "solid" ? 0.35 : 0.9;
    const renderGraticule = variant === "wireframe" && showGraticule;

    if (defaultBackgroundColor !== "transparent") {
      const radius = (Math.min(finalWidth, finalHeight) / 2) * scale * 0.9;
      svg
        .append("circle")
        .attr("cx", finalWidth / 2)
        .attr("cy", finalHeight / 2)
        .attr("r", radius)
        .attr("fill", defaultBackgroundColor);
    }

    const projection = d3
      .geoOrthographic()
      .scale((Math.min(finalWidth, finalHeight) / 2) * scale * 0.9)
      .translate([finalWidth / 2, finalHeight / 2])
      .rotate([rotation[0], rotation[1]])
      .precision(0.1);

    const path = d3.geoPath().projection(projection);

    if (renderGraticule && graticuleOpacity > 0) {
      const graticule = d3.geoGraticule();
      const graticulePath = path(graticule());
      if (graticulePath) {
        svg
          .append("path")
          .datum(graticule())
          .attr("d", graticulePath)
          .attr("fill", "none")
          .attr("stroke", graticuleColor)
          .attr("stroke-width", 0.8)
          .attr("opacity", graticuleOpacity);
      }
    }

    if (worldData.length > 0) {
      svg
        .selectAll(".country")
        .data(worldData)
        .enter()
        .append("path")
        .attr("class", "country")
        .attr("d", (d: GeoFeature) => {
          const pathString = path(d as unknown as GeoPermissibleObjects);
          if (
            !pathString ||
            pathString.includes("NaN") ||
            pathString.includes("Infinity")
          ) {
            return "";
          }
          return pathString;
        })
        .attr("fill", finalCountryFill)
        .attr("stroke", strokeColor)
        .attr("stroke-width", finalStrokeWidth)
        .attr("opacity", finalOpacity)
        .on("mouseenter", function (this: SVGPathElement) {
          if (countryHoverColor && variant === "solid") {
            d3.select(this).attr("fill", countryHoverColor);
          }
        })
        .on("mouseleave", function (this: SVGPathElement) {
          if (variant === "solid") {
            d3.select(this).attr("fill", finalCountryFill);
          }
        });
    }

    const sphereOutline = path({ type: "Sphere" });
    if (sphereOutline) {
      svg
        .append("path")
        .datum({ type: "Sphere" })
        .attr("d", sphereOutline)
        .attr("fill", "none")
        .attr("stroke", sphereOutlineColor)
        .attr("stroke-width", sphereOutlineWidth)
        .attr("opacity", 0.65);
    }
  }, [
    worldData,
    rotation,
    isVisible,
    finalWidth,
    finalHeight,
    strokeColor,
    strokeWidth,
    graticuleColor,
    graticuleOpacity,
    sphereOutlineColor,
    sphereOutlineWidth,
    showGraticule,
    defaultCountryFillColor,
    countryHoverColor,
    variant,
    scale,
    defaultBackgroundColor,
    useResponsive,
    dimensions.width,
  ]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <svg
        ref={svgRef}
        width={finalWidth}
        height={finalHeight}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        className={
          useResponsive
            ? "h-full w-full opacity-0 transition-opacity duration-1000"
            : ""
        }
        style={{
          cursor: enableInteraction
            ? isDragging
              ? "grabbing"
              : "grab"
            : "default",
          opacity: useResponsive ? (dimensions.width > 0 ? 1 : 0) : 1,
        }}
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
  title = "Start your next project",
  subtitle = "Contact",
  description = "Built in Udaipur, Rajasthan for clients worldwide. Reach out directly and we typically reply within one business day.",
  className,
  children,
}: ContactWithGlobeProps) {
  const { mode } = useBrandPalette();
  const isLogo = mode === "logo";
  const [selectedService, setSelectedService] = useState(SERVICES_OPTIONS[0]);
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
            {subtitle}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: smoothEase }}
          className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: smoothEase }}
          className="max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base"
        >
          {description}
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
              Get in touch
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Talk directly with our Udaipur team by phone, email, or WhatsApp.
              Drag the globe to explore where we deliver.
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
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] transition-all duration-200 group-hover:border-[var(--brand-pill-border)] group-hover:bg-[var(--brand-pill-bg)]">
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
              strokeColor={isLogo ? "rgba(48, 187, 251, 0.52)" : "rgba(56, 189, 248, 0.45)"}
              graticuleColor={isLogo ? "rgba(249, 171, 25, 0.16)" : "rgba(56, 189, 248, 0.14)"}
              sphereOutlineColor={isLogo ? "rgba(245, 32, 41, 0.42)" : "rgba(125, 211, 252, 0.35)"}
              strokeWidth={0.75}
              graticuleOpacity={0.22}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#070B14] via-[#070B14]/75 to-transparent" />
          </div>
        </motion.div>

        {/* Right Column: Linear/Resend-Inspired Card with FormDots */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.25, ease: smoothEase }}
          className="rounded-2xl border border-white/12 bg-[#0B1120]/90 p-6 shadow-2xl shadow-black/40 sm:p-8"
        >
          {submitted ? (
            <div className="flex flex-col items-start py-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-avant text-xl font-bold text-white">
                Ready to send, {name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Your inquiry draft for{" "}
                <span className="font-semibold text-[var(--brand-dark-accent)]">
                  {selectedService}
                </span>{" "}
                opened in your email app. You can also send it on WhatsApp right
                away.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send on WhatsApp</span>
                </a>
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--brand-dark-accent)] px-4 py-2 text-sm font-semibold text-[var(--brand-dark-accent-ink)] transition-colors hover:bg-[var(--brand-dark-accent-hover)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Open Email Again</span>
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
                  Edit message
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <h3 className="mb-0.5 font-avant text-lg font-bold text-white">
                  Send a message
                </h3>
                <p className="text-sm text-slate-400">
                  Pick a service and tell us about your project.
                </p>
              </div>

              <FormDots />

              <div className="flex flex-wrap gap-2">
                {SERVICES_OPTIONS.map((service) => {
                  const active = selectedService === service;
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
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
                  <label className="font-mono text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-[var(--brand-pill-border)] focus:ring-2 focus:ring-[var(--brand-pill-bg)]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-mono text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                    Company
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your Company"
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-[var(--brand-pill-border)] focus:ring-2 focus:ring-[var(--brand-pill-bg)]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-[var(--brand-pill-border)] focus:ring-2 focus:ring-[var(--brand-pill-bg)]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                  Project Details *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your website, CRM/ERP tools, or marketing goals..."
                  className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-[var(--brand-pill-border)] focus:ring-2 focus:ring-[var(--brand-pill-bg)]"
                />
              </div>

              <Button
                type="submit"
                className="group h-11 w-fit rounded-xl bg-[var(--brand-dark-accent)] px-8 text-sm font-semibold text-[var(--brand-dark-accent-ink)] hover:bg-[var(--brand-dark-accent-hover)]"
              >
                <span>Submit Inquiry</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
