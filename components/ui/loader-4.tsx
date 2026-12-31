"use client";

import { motion } from "motion/react";
import { useBrandPalette } from "@/lib/brand-palette";
import { cn } from "@/lib/utils";

const CELLS = [
  { delay: 0.0, peak: "#F9AB19", base: "#362506", glow: "rgba(249,171,25,0.34)" },
  { delay: 0.1, peak: "#F52029", base: "#3B0A10", glow: "rgba(245,32,41,0.34)" },
  { delay: 0.2, peak: "#30BBFB", base: "#082C3E", glow: "rgba(48,187,251,0.34)" },
  { delay: 0.1, peak: "#F52029", base: "#3B0A10", glow: "rgba(245,32,41,0.34)" },
  { delay: 0.2, peak: "#30BBFB", base: "#082C3E", glow: "rgba(48,187,251,0.34)" },
  { delay: 0.3, peak: "#F9AB19", base: "#362506", glow: "rgba(249,171,25,0.34)" },
  { delay: 0.2, peak: "#30BBFB", base: "#082C3E", glow: "rgba(48,187,251,0.34)" },
  { delay: 0.3, peak: "#F9AB19", base: "#362506", glow: "rgba(249,171,25,0.34)" },
  { delay: 0.4, peak: "#F52029", base: "#3B0A10", glow: "rgba(245,32,41,0.34)" },
];

export default function Loader4({ className }: { className?: string }) {
  const { mode } = useBrandPalette();
  const useMonoLoader = mode !== "logo";

  return (
    <div
      role="status"
      aria-label="Loading Matrix Web Infotech"
      className={cn("grid grid-cols-3 gap-1.5 sm:gap-2", className)}
    >
      {CELLS.map((cell, idx) => {
        const baseColor = useMonoLoader ? "#18181B" : cell.base;
        const peakColor = useMonoLoader
          ? idx === 4
            ? "#3B82F6"
            : "#F4F4F5"
          : cell.peak;
        const settleColor = useMonoLoader ? "#27272A" : cell.base;
        const glowColor = useMonoLoader
          ? idx === 4
            ? "rgba(59,130,246,0.42)"
            : "rgba(255,255,255,0.22)"
          : cell.glow;

        return (
          <motion.span
            key={`${mode}-${idx}`}
            initial={{ opacity: 0.2, scale: 0.86, backgroundColor: baseColor }}
            animate={{
              opacity: [0.22, 1, 0.35],
              scale: [0.86, 1, 0.92],
              backgroundColor: [baseColor, peakColor, settleColor],
            }}
            transition={{
              duration: 0.95,
              repeat: 0,
              delay: cell.delay,
              ease: "easeInOut",
            }}
            style={{
              boxShadow: `0 0 14px ${glowColor}`,
            }}
            className="h-8 w-8 rounded-lg sm:h-10 sm:w-10 sm:rounded-xl"
          />
        );
      })}
    </div>
  );
}
