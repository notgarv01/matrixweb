"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface StickyCurtainLayerProps {
  children: React.ReactNode;
  zIndex: number;
  elevated?: boolean;
  direction?: "vertical" | "horizontal" | "horizontal-ltr";
  className?: string;
}

export function StickyCurtainLayer({
  children,
  zIndex,
  elevated = true,
  direction = "vertical",
  className,
}: StickyCurtainLayerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [stickyTop, setStickyTop] = useState(0);
  const isHorizontal = direction === "horizontal" || direction === "horizontal-ltr";
  const isLtr = direction === "horizontal-ltr";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateTop = () => {
      const vh = window.innerHeight || 0;
      const h = el.offsetHeight;
      setStickyTop(Math.min(0, vh - h));
    };

    updateTop();

    const ro = new ResizeObserver(updateTop);
    ro.observe(el);
    window.addEventListener("resize", updateTop);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateTop);
    };
  }, []);

  useEffect(() => {
    if (!isHorizontal) return;
    const outer = ref.current;
    const inner = contentRef.current;
    if (!outer || !inner) return;

    let rafId: number | null = null;
    let currentTx = isLtr ? -100 : 100;
    let targetTx = currentTx;
    let initialized = false;

    const computeTarget = () => {
      if (window.innerWidth < 768) {
        targetTx = 0;
        currentTx = 0;
        inner.style.transform = "translate3d(0, 0, 0)";
        inner.style.pointerEvents = "auto";
        return false;
      }
      const vh = window.innerHeight || 1;
      const rect = outer.getBoundingClientRect();
      const runway = Math.max(1, vh * 0.6);
      const raw = rect.top > 0 ? 0 : Math.min(1, Math.max(0, -rect.top / runway));
      const eased = 1 - Math.pow(1 - raw, 3);
      targetTx = (isLtr ? -1 : 1) * (1 - eased) * 100;
      if (!initialized) {
        currentTx = targetTx;
        initialized = true;
      }
      inner.style.willChange = "transform";
      inner.style.pointerEvents = raw > 0.05 ? "auto" : "none";
      return true;
    };

    const tick = () => {
      if (!computeTarget()) {
        rafId = null;
        return;
      }
      const diff = targetTx - currentTx;
      if (Math.abs(diff) < 0.05) {
        currentTx = targetTx;
        inner.style.transform = `translate3d(${currentTx.toFixed(3)}%, 0, 0)`;
        rafId = null;
        return;
      }
      currentTx += diff * 0.22;
      inner.style.transform = `translate3d(${currentTx.toFixed(3)}%, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isHorizontal, isLtr]);

  return (
    <div
      ref={ref}
      style={{
        position: "sticky",
        top: `${stickyTop}px`,
        zIndex,
      }}
      className={cn(
        "w-full",
        isHorizontal && "md:-mt-[100vh]",
        !isHorizontal &&
          elevated &&
          "rounded-t-[28px] shadow-[0_-10px_28px_rgba(2,6,23,0.14)] sm:rounded-t-[36px]",
        !isHorizontal && className
      )}
    >
      {isHorizontal ? (
        <div
          ref={contentRef}
          style={{
            transform: `translate3d(${isLtr ? "-100%" : "100%"}, 0, 0)`,
            willChange: "transform",
          }}
          className={cn(
            "w-full max-md:!transform-none",
            isLtr
              ? "rounded-r-[28px] shadow-[12px_0_30px_rgba(2,6,23,0.28)] sm:rounded-r-[36px]"
              : "rounded-l-[28px] shadow-[-12px_0_30px_rgba(2,6,23,0.28)] sm:rounded-l-[36px]",
            className
          )}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
