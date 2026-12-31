"use client";

import { useEffect, useRef } from "react";

export default function CursorSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spot = spotRef.current;
    if (!spot) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let sx = window.innerWidth / 2;
    let sy = window.innerHeight / 2;
    let cx = sx;
    let cy = sy;
    let rafId = 0;

    const loop = () => {
      rafId = 0;
      const dx = sx - cx;
      const dy = sy - cy;
      cx += dx * 0.14;
      cy += dy * 0.14;
      spot.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;

      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const onMove = (e: MouseEvent) => {
      sx = e.clientX;
      sy = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(loop);
      }
    };

    spot.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[5] hidden h-[560px] w-[560px] -mt-[280px] -ml-[280px] rounded-full mix-blend-screen lg:block"
      style={{
        background:
          "radial-gradient(circle, var(--brand-pill-bg), transparent 62%)",
        willChange: "transform",
      }}
    />
  );
}
