"use client";

import { useEffect, useRef } from "react";

export type MoorlineShape = "tree" | "mountain" | "helix" | "cube";

export interface MoorlinePalette {
  bg: string;
  coreRgb: string;
  highlightRgb: string;
  waterRgb: string;
}

const PARTICLE_COUNT = 1350;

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

    if (shape === "tree") {
      // Organic digital tree: trunk (bottom 24%) + multi-lobed spherical canopy (top 76%)
      if (u < 0.22) {
        const t = u / 0.22;
        const ang = r1 * Math.PI * 2;
        const rad = (0.14 - t * 0.06) * (0.5 + r2 * 0.5);
        tx[i] = Math.cos(ang) * rad;
        ty[i] = 0.55 - t * 0.72;
        tz[i] = Math.sin(ang) * rad;
        isHighlight[i] = r3 > 0.7 ? 1 : 0;
      } else {
        const theta = r1 * Math.PI * 2;
        const phi = Math.acos(2 * r2 - 1);
        const rad = 0.28 + Math.pow(r3, 0.45) * 0.44;
        const lobe = 1 + 0.16 * Math.sin(theta * 3) * Math.sin(phi * 2);
        tx[i] = rad * lobe * Math.sin(phi) * Math.cos(theta);
        ty[i] = -0.26 + rad * 0.78 * Math.cos(phi);
        tz[i] = rad * lobe * Math.sin(phi) * Math.sin(theta);
        isHighlight[i] = r3 > 0.68 ? 1 : 0;
      }
    } else if (shape === "mountain") {
      // Topographic contour mountain range: central tall summit + 2 flanking ridges
      const layer = Math.floor(u * 26) / 26;
      const peakChoice = i % 5;
      let cx = 0;
      let cz = 0;
      let maxH = 0.92;
      let maxR = 0.75;
      let baseY = 0.52;

      if (peakChoice === 1) {
        cx = -0.45;
        cz = 0.12;
        maxH = 0.56;
        maxR = 0.42;
        baseY = 0.55;
      } else if (peakChoice === 2) {
        cx = 0.46;
        cz = -0.1;
        maxH = 0.48;
        maxR = 0.38;
        baseY = 0.56;
      }

      const ang = r1 * Math.PI * 2;
      const ridge =
        1 +
        0.16 * Math.sin(ang * 4 + layer * 5) +
        0.08 * Math.cos(ang * 7 - layer * 4);
      const rad = maxR * Math.pow(1 - layer, 0.92) * ridge;

      tx[i] = cx + Math.cos(ang) * rad;
      ty[i] = baseY - maxH * Math.pow(layer, 0.95) - (r2 - 0.5) * 0.015;
      tz[i] = cz + Math.sin(ang) * rad;
      isHighlight[i] = layer > 0.68 || r3 > 0.78 ? 1 : 0;
    } else if (shape === "helix") {
      // 3D DNA Double Helix + base-pair rungs
      if (u < 0.72) {
        const strand = i % 2;
        const t = (u / 0.72) * 2 - 1; // -1 to 1
        const ang = t * Math.PI * 3.2 + strand * Math.PI;
        const rad = 0.34 + (r1 - 0.5) * 0.04;
        tx[i] = Math.cos(ang) * rad;
        ty[i] = t * 0.68;
        tz[i] = Math.sin(ang) * rad;
        isHighlight[i] = r2 > 0.6 ? 1 : 0;
      } else {
        // Horizontal rungs connecting the two strands
        const rungIdx = Math.floor(((u - 0.72) / 0.28) * 14);
        const t = (rungIdx / 13) * 2 - 1;
        const ang = t * Math.PI * 3.2;
        const along = r1 * 2 - 1;
        tx[i] = Math.cos(ang) * 0.34 * along;
        ty[i] = t * 0.68 + (r2 - 0.5) * 0.02;
        tz[i] = Math.sin(ang) * 0.34 * along;
        isHighlight[i] = 1;
      }
    } else {
      // 3D Wireframe + Surface Particle Cube
      const half = 0.44;
      if (u < 0.45) {
        // 12 crisp glowing edges
        const edge = i % 12;
        const s = r1 * 2 - 1;
        const jitter = (r2 - 0.5) * 0.02;
        if (edge < 4) {
          tx[i] = (edge % 2 === 0 ? -1 : 1) * half + jitter;
          ty[i] = s * half;
          tz[i] = (edge < 2 ? -1 : 1) * half + jitter;
        } else if (edge < 8) {
          const e = edge - 4;
          tx[i] = s * half;
          ty[i] = (e % 2 === 0 ? -1 : 1) * half + jitter;
          tz[i] = (e < 2 ? -1 : 1) * half + jitter;
        } else {
          const e = edge - 8;
          tx[i] = (e % 2 === 0 ? -1 : 1) * half + jitter;
          ty[i] = (e < 2 ? -1 : 1) * half + jitter;
          tz[i] = s * half;
        }
        isHighlight[i] = 1;
      } else {
        // 6 faces grid scatter
        const face = i % 6;
        const a = (r1 * 2 - 1) * half;
        const b = (r2 * 2 - 1) * half;
        if (face === 0) { tx[i] = half; ty[i] = a; tz[i] = b; }
        else if (face === 1) { tx[i] = -half; ty[i] = a; tz[i] = b; }
        else if (face === 2) { tx[i] = a; ty[i] = half; tz[i] = b; }
        else if (face === 3) { tx[i] = a; ty[i] = -half; tz[i] = b; }
        else if (face === 4) { tx[i] = a; ty[i] = b; tz[i] = half; }
        else { tx[i] = a; ty[i] = b; tz[i] = -half; }
        isHighlight[i] = r3 > 0.78 ? 1 : 0;
      }
    }
  }

  return { tx, ty, tz, isHighlight };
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
  const targetsRef = useRef(buildShapeTargets(shape));

  useEffect(() => {
    shapeRef.current = shape;
    targetsRef.current = buildShapeTargets(shape);
  }, [shape]);

  useEffect(() => {
    paletteRef.current = palette;
  }, [palette]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const curX = new Float32Array(targetsRef.current.tx);
    const curY = new Float32Array(targetsRef.current.ty);
    const curZ = new Float32Array(targetsRef.current.tz);
    const repX = new Float32Array(PARTICLE_COUNT);
    const repY = new Float32Array(PARTICLE_COUNT);

    // Ambient cosmic dust specks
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
    let rotY = 0;
    let rafId = 0;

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
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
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
      const pal = paletteRef.current;
      const targets = targetsRef.current;
      const t = prefersReduced ? 0 : now * 0.001;

      if (!prefersReduced) {
        rotY += 0.0048;
      }

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.44;
      const horizonY = height * 0.72;
      const scale = Math.min(width, height) * 0.42;

      // Ambient center radial glow behind sculpture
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
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Ambient sky dust
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        const a = 0.2 + 0.22 * Math.sin(t * 1.8 + d.phase);
        ctx.fillStyle = `rgba(${pal.highlightRgb}, ${a.toFixed(3)})`;
        ctx.fillRect(d.x * width, d.y * height, d.r, d.r);
      }

      // Concentric glowing water ripple rings below horizon
      const ringCount = 7;
      for (let r = 0; r < ringCount; r++) {
        const pulse = (r / ringCount + t * 0.08) % 1;
        const rx = scale * (0.45 + pulse * 1.55);
        const ry = rx * 0.16;
        const alpha = (1 - pulse) * 0.28;
        ctx.beginPath();
        ctx.ellipse(centerX, horizonY + 18, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${pal.waterRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      const cosR = Math.cos(rotY);
      const sinR = Math.sin(rotY);
      const repelRadius = 115;

      // Morph, rotate, repel, project, and draw particles + water reflection
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        // Smooth morph interpolation toward active shape
        curX[i] += (targets.tx[i] - curX[i]) * 0.065;
        curY[i] += (targets.ty[i] - curY[i]) * 0.065;
        curZ[i] += (targets.tz[i] - curZ[i]) * 0.065;

        // Rotate around Y axis
        const rx = curX[i] * cosR - curZ[i] * sinR;
        const rz = curX[i] * sinR + curZ[i] * cosR;
        const ry =
          curY[i] +
          (prefersReduced ? 0 : Math.sin(t * 1.6 + i * 0.03) * 0.012);

        const perspective = 2.4 / (2.4 - rz);
        const sx = centerX + rx * scale * perspective;
        const sy = centerY + ry * scale * perspective;

        // Live Moorline radial cursor repulsion pocket
        const dx = sx + repX[i] - pointerX;
        const dy = sy + repY[i] - pointerY;
        const dist = Math.hypot(dx, dy);
        if (dist < repelRadius && dist > 0.5) {
          const force = (1 - dist / repelRadius) * 16;
          repX[i] += (dx / dist) * force;
          repY[i] += (dy / dist) * force;
        }
        repX[i] *= 0.86;
        repY[i] *= 0.86;

        const px = sx + repX[i];
        const py = sy + repY[i];

        const depthAlpha = Math.max(0.22, Math.min(1, (rz + 1.1) * 0.55));
        const rgb = targets.isHighlight[i] ? pal.highlightRgb : pal.coreRgb;
        const size = (targets.isHighlight[i] ? 2.1 : 1.55) * perspective;

        ctx.fillStyle = `rgba(${rgb}, ${depthAlpha.toFixed(3)})`;
        ctx.fillRect(px, py, size, size);

        // Shimmering water reflection below horizon
        if (py < horizonY) {
          const distFromHorizon = horizonY - py;
          if (distFromHorizon < scale * 0.95) {
            const reflY = horizonY + distFromHorizon * 0.44 + 8;
            const waveShift =
              Math.sin(reflY * 0.22 - t * 3.2 + i * 0.1) * 3.5;
            const reflAlpha =
              depthAlpha * 0.28 * (1 - distFromHorizon / (scale * 0.95));
            ctx.fillStyle = `rgba(${rgb}, ${reflAlpha.toFixed(3)})`;
            ctx.fillRect(px + waveShift, reflY, size * 0.9, size * 0.75);
          }
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
