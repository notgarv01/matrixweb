"use client";

import { useEffect, useRef } from "react";

export type MoorlineShape = "browser" | "torus" | "radar" | "shield";

export interface MoorlinePalette {
  bg: string;
  coreRgb: string;
  highlightRgb: string;
  waterRgb: string;
}

const PARTICLE_COUNT = 2000;

function buildShapeTargets(shape: MoorlineShape) {
  const tx = new Float32Array(PARTICLE_COUNT);
  const ty = new Float32Array(PARTICLE_COUNT);
  const tz = new Float32Array(PARTICLE_COUNT);
  const isHighlight = new Uint8Array(PARTICLE_COUNT);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const u = (i + 0.5) / PARTICLE_COUNT;
    const h1 = Math.sin(i * 12.9898) * 43758.5453;
    const r1 = h1 - Math.floor(h1);
    const h2 = Math.sin(i * 78.233) * 43758.5453;
    const r2 = h2 - Math.floor(h2);
    const h3 = Math.sin(i * 39.425) * 43758.5453;
    const r3 = h3 - Math.floor(h3);

    if (shape === "browser") {
      // 3D Layered Isometric Browser Planes + Orbital Latency Arc
      if (u < 0.72) {
        const layer = i % 3;
        const zOff = (layer - 1) * 0.34;
        const scaleW = 0.62 - layer * 0.07;
        const scaleH = 0.42 - layer * 0.05;
        if (r1 < 0.35) {
          // Crisp frame perimeter
          const side = i % 4;
          const t = r2 * 2 - 1;
          if (side === 0) { tx[i] = t * scaleW; ty[i] = -scaleH; }
          else if (side === 1) { tx[i] = t * scaleW; ty[i] = scaleH; }
          else if (side === 2) { tx[i] = -scaleW; ty[i] = t * scaleH; }
          else { tx[i] = scaleW; ty[i] = t * scaleH; }
          tz[i] = zOff + (r3 - 0.5) * 0.02;
          isHighlight[i] = 1;
        } else {
          // Inner UI grid nodes
          const gx = (Math.floor(r1 * 8) / 7) * 2 - 1;
          const gy = (Math.floor(r2 * 5) / 4) * 2 - 1;
          tx[i] = gx * scaleW * 0.85;
          ty[i] = gy * scaleH * 0.78;
          tz[i] = zOff;
          isHighlight[i] = r3 > 0.72 ? 1 : 0;
        }
      } else {
        // High-speed orbital latency ring
        const ang = u * Math.PI * 14;
        const rad = 0.74 + (r1 - 0.5) * 0.04;
        tx[i] = Math.cos(ang) * rad;
        ty[i] = Math.sin(ang) * rad * 0.32;
        tz[i] = Math.sin(ang) * rad * 0.85;
        isHighlight[i] = 1;
      }
    } else if (shape === "torus") {
      // 3D Interlocked Dual Core Rings + Live Data Packet Hub
      if (u < 0.45) {
        // Ring 1 (tilted)
        const a = r1 * Math.PI * 2;
        const b = r2 * Math.PI * 2;
        const R = 0.48;
        const r = 0.11;
        const x = (R + r * Math.cos(b)) * Math.cos(a);
        const y = (R + r * Math.cos(b)) * Math.sin(a);
        const z = r * Math.sin(b);
        tx[i] = x;
        ty[i] = y * 0.82 - z * 0.57;
        tz[i] = y * 0.57 + z * 0.82;
        isHighlight[i] = r3 > 0.65 ? 1 : 0;
      } else if (u < 0.9) {
        // Ring 2 (orthogonal)
        const a = r1 * Math.PI * 2;
        const b = r2 * Math.PI * 2;
        const R = 0.48;
        const r = 0.11;
        const x = (R + r * Math.cos(b)) * Math.cos(a);
        const y = (R + r * Math.cos(b)) * Math.sin(a);
        const z = r * Math.sin(b);
        tx[i] = x * 0.82 + z * 0.57;
        ty[i] = y;
        tz[i] = -x * 0.57 + z * 0.82;
        isHighlight[i] = r3 > 0.65 ? 1 : 0;
      } else {
        // Central glowing ledger core
        const theta = r1 * Math.PI * 2;
        const phi = Math.acos(2 * r2 - 1);
        const rad = 0.16 * Math.pow(r3, 0.4);
        tx[i] = rad * Math.sin(phi) * Math.cos(theta);
        ty[i] = rad * Math.cos(phi);
        tz[i] = rad * Math.sin(phi) * Math.sin(theta);
        isHighlight[i] = 1;
      }
    } else if (shape === "radar") {
      // 3D Ascending Signal Columns + Expanding Lead Radar Waves
      if (u < 0.68) {
        const col = i % 7;
        const xCol = (col - 3) * 0.18;
        const maxH = 0.28 + col * 0.11;
        const yBot = 0.42;
        const yTop = yBot - maxH;
        const t = r1;
        tx[i] = xCol + (r2 - 0.5) * 0.08;
        ty[i] = yBot - t * maxH;
        tz[i] = (r3 - 0.5) * 0.14 + Math.sin(col * 0.9) * 0.12;
        isHighlight[i] = t > 0.78 || yTop < -0.15 ? 1 : 0;
      } else {
        // Expanding radar arcs
        const ring = i % 3;
        const ang = r1 * Math.PI * 2;
        const rad = 0.35 + ring * 0.22 + (r2 - 0.5) * 0.02;
        tx[i] = Math.cos(ang) * rad;
        ty[i] = -0.12 + Math.sin(ang * 2) * 0.06;
        tz[i] = Math.sin(ang) * rad;
        isHighlight[i] = 1;
      }
    } else {
      // "shield": 3D Geodesic Fortress Core + Active Shield Pulse
      const theta = r1 * Math.PI * 2;
      const phi = Math.acos(2 * r2 - 1);
      const isOuter = u < 0.65;
      const rad = isOuter ? 0.56 : 0.28;
      // Snap slightly to geodesic facets
      const snapTheta = Math.round(theta / (Math.PI / 6)) * (Math.PI / 6);
      const snapPhi = Math.round(phi / (Math.PI / 6)) * (Math.PI / 6);
      const blend = r3 > 0.5 ? 0.85 : 0.25;
      const th = theta * (1 - blend) + snapTheta * blend;
      const ph = phi * (1 - blend) + snapPhi * blend;
      tx[i] = rad * Math.sin(ph) * Math.cos(th);
      ty[i] = rad * Math.cos(ph);
      tz[i] = rad * Math.sin(ph) * Math.sin(th);
      isHighlight[i] = isOuter ? (r3 > 0.6 ? 1 : 0) : 1;
    }
  }

  return { tx, ty, tz, isHighlight };
}

type ShapeTargets = {
  tx: Float32Array;
  ty: Float32Array;
  tz: Float32Array;
  isHighlight: Uint8Array;
};

const SHAPE_CACHE = new Map<MoorlineShape, ShapeTargets>();

function getShapeTargets(shape: MoorlineShape): ShapeTargets {
  let cached = SHAPE_CACHE.get(shape);
  if (!cached) {
    cached = buildShapeTargets(shape);
    SHAPE_CACHE.set(shape, cached);
  }
  return cached;
}

function createGlowSprite(rgb: string): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 32;
  c.height = 32;
  const g = c.getContext("2d");
  if (g) {
    const grad = g.createRadialGradient(16, 16, 1, 16, 16, 16);
    grad.addColorStop(0, `rgba(${rgb}, 1)`);
    grad.addColorStop(0.3, `rgba(${rgb}, 0.55)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, 32, 32);
  }
  return c;
}

export function MoorlineParticleStage({
  shape,
  palette,
  className,
}: {
  shape: MoorlineShape;
  palette: MoorlinePalette;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shapeRef = useRef(shape);
  const paletteRef = useRef(palette);
  const shockwaveRef = useRef(0);
  const targetsRef = useRef<ShapeTargets | null>(null);
  if (targetsRef.current === null) {
    targetsRef.current = getShapeTargets(shape);
  }

  useEffect(() => {
    if (shapeRef.current !== shape) {
      shockwaveRef.current = 1;
    }
    shapeRef.current = shape;
    targetsRef.current = getShapeTargets(shape);
  }, [shape]);

  useEffect(() => {
    paletteRef.current = palette;
  }, [palette]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const initialTargets = targetsRef.current ?? getShapeTargets(shapeRef.current);
    const curX = new Float32Array(initialTargets.tx);
    const curY = new Float32Array(initialTargets.ty);
    const curZ = new Float32Array(initialTargets.tz);
    const repX = new Float32Array(PARTICLE_COUNT);
    const repY = new Float32Array(PARTICLE_COUNT);
    const projX = new Float32Array(PARTICLE_COUNT);
    const projY = new Float32Array(PARTICLE_COUNT);

    const dust = Array.from({ length: 90 }, (_, i) => {
      const s1 = Math.sin(i * 19.31) * 43758.5453;
      const s2 = Math.sin(i * 67.19) * 43758.5453;
      return {
        x: s1 - Math.floor(s1),
        y: (s2 - Math.floor(s2)) * 0.74,
        r: 0.7 + (i % 3) * 0.45,
        phase: i * 0.6,
      };
    });

    let width = 0;
    let height = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let tiltX = 0;
    let tiltY = 0;
    let rotY = 0;
    let rafId = 0;
    let isVisible = true;
    const isCurtainBlocking = () => {
      const p = document.documentElement.getAttribute("data-intro-phase");
      return p === "preloader" || p === "dropping";
    };
    let curtainPaused = isCurtainBlocking();
    let cachedAura: CanvasGradient | null = null;
    let cachedPaletteKey = "";
    let coreSprite: HTMLCanvasElement | null = null;
    let highlightSprite: HTMLCanvasElement | null = null;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cachedAura = null;
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);

    const render = (now: number) => {
      rafId = 0;
      if ((!isVisible || curtainPaused) && !prefersReduced) return;

      const pal = paletteRef.current;
      const targets = targetsRef.current ?? getShapeTargets(shapeRef.current);
      const t = prefersReduced ? 0 : now * 0.001;

      if (!prefersReduced) {
        rotY += 0.0042;
      }

      if (shockwaveRef.current > 0.005) {
        shockwaveRef.current *= 0.92;
      } else {
        shockwaveRef.current = 0;
      }

      // Smooth 3D camera parallax toward pointer
      const targetTiltY = pointerX > -1000 ? ((pointerX / Math.max(1, width)) - 0.5) * 0.35 : 0;
      const targetTiltX = pointerY > -1000 ? ((pointerY / Math.max(1, height)) - 0.5) * -0.22 : 0;
      tiltX += (targetTiltX - tiltX) * 0.06;
      tiltY += (targetTiltY - tiltY) * 0.06;

      ctx.globalAlpha = 1;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.44;
      const horizonY = height * 0.72;
      const scale = Math.min(width, height) * 0.42;

      if (!cachedAura || cachedPaletteKey !== pal.coreRgb || !coreSprite || !highlightSprite) {
        const aura = ctx.createRadialGradient(
          centerX,
          centerY + scale * 0.12,
          10,
          centerX,
          centerY + scale * 0.12,
          scale * 1.45
        );
        aura.addColorStop(0, `rgba(${pal.coreRgb}, 0.22)`);
        aura.addColorStop(0.55, `rgba(${pal.coreRgb}, 0.06)`);
        aura.addColorStop(1, "rgba(0,0,0,0)");
        cachedAura = aura;
        cachedPaletteKey = pal.coreRgb;
        coreSprite = createGlowSprite(pal.coreRgb);
        highlightSprite = createGlowSprite(pal.highlightRgb);
      }
      ctx.fillStyle = cachedAura;
      ctx.fillRect(0, 0, width, height);

      const highlightColor = `rgb(${pal.highlightRgb})`;
      const waterColor = `rgb(${pal.waterRgb})`;

      // Ambient sky dust
      ctx.fillStyle = highlightColor;
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        ctx.globalAlpha = 0.2 + 0.22 * Math.sin(t * 1.8 + d.phase);
        ctx.fillRect(d.x * width, d.y * height, d.r, d.r);
      }

      // Concentric glowing water ripple rings below horizon + shockwave boost
      const ringCount = 7;
      ctx.strokeStyle = waterColor;
      ctx.lineWidth = 1.1 + shockwaveRef.current * 1.2;
      for (let r = 0; r < ringCount; r++) {
        const pulse = (r / ringCount + t * 0.08 + shockwaveRef.current * 0.25) % 1;
        const rx = scale * (0.45 + pulse * 1.55);
        const ry = rx * 0.16;
        ctx.globalAlpha = (1 - pulse) * (0.28 + shockwaveRef.current * 0.25);
        ctx.beginPath();
        ctx.ellipse(centerX, horizonY + 18, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      const cosY = Math.cos(rotY + tiltY);
      const sinY = Math.sin(rotY + tiltY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const repelRadius = 125;
      const shockBoost = shockwaveRef.current * 0.18;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        curX[i] += (targets.tx[i] * (1 + shockBoost) - curX[i]) * 0.07;
        curY[i] += (targets.ty[i] * (1 + shockBoost) - curY[i]) * 0.07;
        curZ[i] += (targets.tz[i] * (1 + shockBoost) - curZ[i]) * 0.07;

        const rx = curX[i] * cosY - curZ[i] * sinY;
        const rz0 = curX[i] * sinY + curZ[i] * cosY;
        const ry0 =
          curY[i] +
          (prefersReduced ? 0 : Math.sin(t * 1.6 + i * 0.03) * 0.011);

        const ry = ry0 * cosX - rz0 * sinX;
        const rz = ry0 * sinX + rz0 * cosX;

        const perspective = 2.4 / (2.4 - rz);
        const sx = centerX + rx * scale * perspective;
        const sy = centerY + ry * scale * perspective;

        if (pointerX > -1000) {
          const dx = sx + repX[i] - pointerX;
          const dy = sy + repY[i] - pointerY;
          const distSq = dx * dx + dy * dy;
          if (distSq < repelRadius * repelRadius && distSq > 0.25) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / repelRadius) * 14;
            repX[i] += (dx / dist) * force;
            repY[i] += (dy / dist) * force;
          }
        }
        repX[i] *= 0.86;
        repY[i] *= 0.86;

        const px = sx + repX[i];
        const py = sy + repY[i];
        projX[i] = px;
        projY[i] = py;

        const depthAlpha = Math.max(0.24, Math.min(1, (rz + 1.1) * 0.58));
        const spriteSize = (targets.isHighlight[i] ? 8.5 : 5.2) * perspective;
        const sprite = targets.isHighlight[i] ? highlightSprite : coreSprite;

        ctx.globalAlpha = depthAlpha;
        ctx.drawImage(
          sprite,
          px - spriteSize * 0.5,
          py - spriteSize * 0.5,
          spriteSize,
          spriteSize
        );

        if (py < horizonY) {
          const distFromHorizon = horizonY - py;
          if (distFromHorizon < scale * 0.95) {
            const reflY = horizonY + distFromHorizon * 0.44 + 8;
            const waveShift =
              Math.sin(reflY * 0.22 - t * 3.2 + i * 0.1) * 3.5;
            const reflAlpha =
              depthAlpha * 0.24 * (1 - distFromHorizon / (scale * 0.95));
            ctx.globalAlpha = reflAlpha;
            ctx.drawImage(
              sprite,
              px + waveShift - spriteSize * 0.4,
              reflY - spriteSize * 0.35,
              spriteSize * 0.8,
              spriteSize * 0.7
            );
          }
        }
      }

      // Dynamic Synaptic Circuit Lines between nearby highlight anchors
      ctx.strokeStyle = highlightColor;
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      for (let i = 0; i < PARTICLE_COUNT; i += 14) {
        if (!targets.isHighlight[i]) continue;
        const next = (i + 14) % PARTICLE_COUNT;
        const dx = projX[i] - projX[next];
        const dy = projY[i] - projY[next];
        if (dx * dx + dy * dy < 6400) {
          ctx.moveTo(projX[i], projY[i]);
          ctx.lineTo(projX[next], projY[next]);
        }
      }
      ctx.globalAlpha = 0.18 + shockwaveRef.current * 0.2;
      ctx.stroke();
      ctx.globalAlpha = 1;

      if (!prefersReduced && isVisible && !curtainPaused) {
        rafId = requestAnimationFrame(render);
      }
    };

    const syncLoopState = () => {
      if (isVisible && !curtainPaused && !rafId && !prefersReduced) {
        rafId = requestAnimationFrame(render);
      } else if ((!isVisible || curtainPaused) && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const phaseObserver = new MutationObserver(() => {
      const nextPaused = isCurtainBlocking();
      if (nextPaused !== curtainPaused) {
        curtainPaused = nextPaused;
        syncLoopState();
      }
    });
    phaseObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-intro-phase"],
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible =
          Boolean(entry?.isIntersecting) &&
          window.scrollY < window.innerHeight * 2.55;
        syncLoopState();
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const checkVisibility = () => {
      const next = window.scrollY < window.innerHeight * 2.55;
      if (next !== isVisible) {
        isVisible = next;
        syncLoopState();
      }
    };

    window.addEventListener("scroll", checkVisibility, { passive: true });
    if (!curtainPaused || prefersReduced) {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      phaseObserver.disconnect();
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
