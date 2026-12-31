"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type MotionValue } from "motion/react";
import { useBrandPalette } from "@/lib/brand-palette";

export const LEFT_WALL_CARDS = [
  { title: "Clean Design", image: "/images/custom/matrix-brand-identity.jpg" },
  { title: "SaaS Platforms", image: "/images/custom/matrix-saas-uikit.jpg" },
  { title: "More Leads", image: "/images/custom/matrix-crm-showcase.jpg" },
  { title: "Operations", image: "/images/custom/erp-operations.png" },
];

export const LEFT_OUTER_WALL_CARDS = [
  { title: "Websites", image: "/images/custom/matrix-hero-showcase.jpg" },
  { title: "CRM Analytics", image: "/images/custom/crm-analytics.png" },
  { title: "Product Launch", image: "/images/custom/matrix-product-launch.jpg" },
  { title: "Online Stores", image: "/images/custom/matrix-shop-showcase.jpg" },
];

export const RIGHT_WALL_CARDS = [
  { title: "Smart Tools", image: "/images/custom/matrix-erp-showcase.jpg" },
  { title: "Revenue UI", image: "/images/custom/saas-revenue.png" },
  { title: "Google Search", image: "/images/custom/matrix-seo-analytics.jpg" },
  { title: "Udaipur Studio", image: "/images/custom/matrix-udaipur-studio.jpg" },
];

export const RIGHT_OUTER_WALL_CARDS = [
  { title: "Web Agency", image: "/images/custom/web-agency-desk.jpg" },
  { title: "E-Commerce", image: "/images/custom/matrix-shop-showcase.jpg" },
  { title: "Brand Systems", image: "/images/custom/matrix-brand-identity.jpg" },
  { title: "Flagship Web", image: "/images/custom/matrix-hero-showcase.jpg" },
];

type WallSpec = {
  cards: { title: string; image: string }[];
  side: -1 | 1;
  layer: 0 | 1;
  speed: number;
};

const WALL_SPECS: WallSpec[] = [
  { cards: LEFT_WALL_CARDS, side: -1, layer: 0, speed: 0.068 },
  { cards: RIGHT_WALL_CARDS, side: 1, layer: 0, speed: -0.068 },
  { cards: LEFT_OUTER_WALL_CARDS, side: -1, layer: 1, speed: -0.052 },
  { cards: RIGHT_OUTER_WALL_CARDS, side: 1, layer: 1, speed: 0.052 },
];

const VERTEX_SHADER_SRC = `
attribute vec2 a_uv;
uniform float u_aspect;
uniform float u_side;
uniform float u_layer;
uniform float u_enter;
uniform float u_exit;
uniform float u_scroll;
uniform float u_texRepeat;
varying vec2 v_texUv;
varying vec2 v_localUv;
varying float v_worldZ;

void main() {
  float fovHalfVisH = 1.425;
  float halfVisW = fovHalfVisH * u_aspect;

  float colWidth = (u_layer < 0.5 ? 0.215 : 0.225) * halfVisW;
  float baseCenterX = u_side * (u_layer < 0.5 ? 0.775 : 0.975) * halfVisW;
  float baseZ = u_layer < 0.5 ? -0.28 : 0.18;
  float baseYaw = -u_side * (u_layer < 0.5 ? 0.74 : 0.44);

  float enterOut = 1.0 - u_enter;
  float flyOut = u_exit;
  float spreadX = u_side * (enterOut * 1.15 + flyOut * 1.35) * halfVisW;
  float yaw = baseYaw * (1.0 - 0.35 * enterOut - 0.52 * flyOut);

  float v = a_uv.y;
  float localX = (a_uv.x - 0.5) * colWidth;

  float rotX = localX * cos(yaw);
  float rotZ = -localX * sin(yaw);

  // Concave "(" and ")" cylindrical wrap toward upper/lower corners
  float vSq = v * v;
  float bowX = -u_side * (u_layer < 0.5 ? 0.148 : 0.125) * vSq * halfVisW;
  float bowZ = (u_layer < 0.5 ? 0.22 : 0.18) * vSq;

  float worldX = baseCenterX + spreadX + rotX + bowX;
  float worldY = v * fovHalfVisH * 1.18 - enterOut * 0.24 + flyOut * 0.22;
  float worldZ = baseZ + rotZ + bowZ - flyOut * 0.55;

  float camZ = 3.2;
  float depth = camZ - worldZ;
  float f = 2.24603677;

  vec2 ndc = vec2(
    (worldX * f / u_aspect) / depth,
    (worldY * f) / depth
  );

  gl_Position = vec4(ndc, 0.0, 1.0);
  v_worldZ = worldZ;
  v_localUv = a_uv;
  v_texUv = vec2(a_uv.x, 0.5 - (v * 0.5) * u_texRepeat + u_scroll);
}
`;

const FRAGMENT_SHADER_SRC = `
precision mediump float;
uniform sampler2D u_tex;
uniform float u_alpha;
varying vec2 v_texUv;
varying vec2 v_localUv;
varying float v_worldZ;

void main() {
  vec4 color = texture2D(u_tex, v_texUv);
  float edgeMask =
    smoothstep(0.0, 0.015, v_localUv.x) *
    (1.0 - smoothstep(0.985, 1.0, v_localUv.x));
  float shade = mix(0.74, 1.0, smoothstep(-0.62, 0.24, v_worldZ));
  float finalAlpha = color.a * edgeMask * u_alpha;
  gl_FragColor = vec4(color.rgb * shade * finalAlpha, finalAlpha);
}
`;

function buildRibbonMesh(segX: number, segY: number): Float32Array {
  const verts: number[] = [];
  for (let iy = 0; iy < segY; iy++) {
    const v0 = -1.16 + (iy / segY) * 2.32;
    const v1 = -1.16 + ((iy + 1) / segY) * 2.32;
    for (let ix = 0; ix < segX; ix++) {
      const u0 = ix / segX;
      const u1 = (ix + 1) / segX;
      verts.push(u0, v0, u1, v0, u0, v1, u0, v1, u1, v0, u1, v1);
    }
  }
  return new Float32Array(verts);
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

type AtlasSource = HTMLImageElement | ImageBitmap;

function getSourceDimensions(src: AtlasSource): { w: number; h: number } {
  if ("naturalWidth" in src) {
    return { w: src.naturalWidth, h: src.naturalHeight };
  }
  return { w: src.width, h: src.height };
}

function paintStripAtlas(
  ctx: CanvasRenderingContext2D,
  width: number,
  slotHeight: number,
  cards: { title: string; image: string }[],
  loadedImages: Map<string, AtlasSource>,
  monochrome: boolean
) {
  const totalH = slotHeight * cards.length;
  ctx.clearRect(0, 0, width, totalH);

  const padX = 8;
  const padY = 10;
  const cardW = width - padX * 2;
  const cardH = slotHeight - padY * 2;
  const radius = 20;

  cards.forEach((card, idx) => {
    const top = idx * slotHeight + padY;
    const img = loadedImages.get(card.image);

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(padX, top, cardW, cardH, radius);
    ctx.clip();

    const dims = img ? getSourceDimensions(img) : { w: 0, h: 0 };
    if (img && dims.w > 0 && dims.h > 0) {
      const scale = Math.max(cardW / dims.w, cardH / dims.h);
      const drawW = dims.w * scale;
      const drawH = dims.h * scale;
      const drawX = padX + (cardW - drawW) * 0.5;
      const drawY = top + (cardH - drawH) * 0.5;
      ctx.filter = monochrome ? "grayscale(1) contrast(1.08)" : "none";
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.filter = "none";
    } else {
      const grad = ctx.createLinearGradient(padX, top, padX, top + cardH);
      grad.addColorStop(0, monochrome ? "#18181B" : "#0F172A");
      grad.addColorStop(1, monochrome ? "#09090B" : "#060B14");
      ctx.fillStyle = grad;
      ctx.fillRect(padX, top, cardW, cardH);
    }
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(padX + 0.75, top + 0.75, cardW - 1.5, cardH - 1.5, radius);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  });
}

export function WebGLScrollWalls({
  openProgress,
  visible,
  monochrome = false,
}: {
  openProgress?: MotionValue<number>;
  visible: boolean;
  monochrome?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visibleRef = useRef(visible);
  const monochromeRef = useRef(monochrome);
  const enterStartRef = useRef<number | null>(null);
  const wakeLoopRef = useRef<(() => void) | null>(null);
  const reflushRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (monochromeRef.current !== monochrome) {
      monochromeRef.current = monochrome;
      reflushRef.current?.();
    }
  }, [monochrome]);

  useEffect(() => {
    visibleRef.current = visible;
    if (visible) {
      if (enterStartRef.current === null) {
        enterStartRef.current = performance.now();
      }
      wakeLoopRef.current?.();
    } else {
      enterStartRef.current = null;
    }
  }, [visible]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const mesh = buildRibbonMesh(8, 36);
    const vertexCount = mesh.length / 2;
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);

    const aUvLoc = gl.getAttribLocation(program, "a_uv");
    const uAspectLoc = gl.getUniformLocation(program, "u_aspect");
    const uSideLoc = gl.getUniformLocation(program, "u_side");
    const uLayerLoc = gl.getUniformLocation(program, "u_layer");
    const uEnterLoc = gl.getUniformLocation(program, "u_enter");
    const uExitLoc = gl.getUniformLocation(program, "u_exit");
    const uScrollLoc = gl.getUniformLocation(program, "u_scroll");
    const uTexRepeatLoc = gl.getUniformLocation(program, "u_texRepeat");
    const uTexLoc = gl.getUniformLocation(program, "u_tex");
    const uAlphaLoc = gl.getUniformLocation(program, "u_alpha");

    const atlasW = 256;
    const slotH = 256;
    const loadedImages = new Map<string, AtlasSource>();
    const stripCanvases: HTMLCanvasElement[] = [];
    const stripTextures: (WebGLTexture | null)[] = [];
    const dirtyWalls = new Set<number>();
    let flushRaf = 0;

    const uploadWallTexture = (wallIdx: number) => {
      const tex = stripTextures[wallIdx];
      const stripCanvas = stripCanvases[wallIdx];
      const spec = WALL_SPECS[wallIdx];
      const ctx = stripCanvas.getContext("2d");
      if (!tex || !ctx || !spec) return;

      paintStripAtlas(ctx, atlasW, slotH, spec.cards, loadedImages, monochromeRef.current);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, stripCanvas);
    };

    const scheduleFlush = () => {
      if (flushRaf || disposed) return;
      flushRaf = window.requestAnimationFrame(() => {
        flushRaf = 0;
        if (disposed || dirtyWalls.size === 0) return;
        const first = dirtyWalls.values().next().value as number;
        dirtyWalls.delete(first);
        uploadWallTexture(first);
        if (dirtyWalls.size > 0) {
          scheduleFlush();
        }
      });
    };

    reflushRef.current = () => {
      WALL_SPECS.forEach((_, idx) => dirtyWalls.add(idx));
      scheduleFlush();
    };

    const tinySeed = new Uint8Array([10, 15, 28, 255]);
    WALL_SPECS.forEach((spec, idx) => {
      const offscreen = document.createElement("canvas");
      offscreen.width = atlasW;
      offscreen.height = slotH * spec.cards.length;
      stripCanvases.push(offscreen);

      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, tinySeed);
      stripTextures.push(tex);
      dirtyWalls.add(idx);
    });

    let disposed = false;
    const uniqueSrcs = new Set(WALL_SPECS.flatMap((w) => w.cards.map((c) => c.image)));
    const markSrcReady = (src: string, asset: AtlasSource) => {
      if (disposed) return;
      loadedImages.set(src, asset);
      WALL_SPECS.forEach((spec, idx) => {
        if (spec.cards.some((c) => c.image === src)) {
          dirtyWalls.add(idx);
        }
      });
      scheduleFlush();
    };

    const loadFallbackImage = (src: string) => {
      const img = new window.Image();
      img.decoding = "async";
      img.onload = () => {
        if (disposed) return;
        markSrcReady(src, img);
      };
      img.src = src;
    };

    uniqueSrcs.forEach((src) => {
      if (typeof window.createImageBitmap === "function") {
        fetch(src)
          .then((res) => (res.ok ? res.blob() : Promise.reject()))
          .then((blob) =>
            window.createImageBitmap(blob, {
              resizeWidth: atlasW,
              resizeQuality: "medium",
            })
          )
          .then((bitmap) => {
            if (disposed) {
              bitmap.close();
              return;
            }
            markSrcReady(src, bitmap);
          })
          .catch(() => {
            if (!disposed) loadFallbackImage(src);
          });
      } else {
        loadFallbackImage(src);
      }
    });

    let canvasW = window.innerWidth || 1280;
    let canvasH = window.innerHeight || 760;

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvasW = canvas.clientWidth || window.innerWidth || 1280;
      canvasH = canvas.clientHeight || window.innerHeight || 760;
      canvas.width = Math.max(1, Math.round(canvasW * dpr));
      canvas.height = Math.max(1, Math.round(canvasH * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Pre-warm WebGL shader pipeline silently during preloader (u_alpha = 0)
    // so ANGLE does not stall on the first draw at t = 1.35s.
    const warmupId = window.setTimeout(() => {
      if (disposed) return;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(aUvLoc);
      gl.vertexAttribPointer(aUvLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(uAspectLoc, Math.max(0.45, canvasW / Math.max(1, canvasH)));
      gl.uniform1f(uEnterLoc, 0);
      gl.uniform1f(uExitLoc, 0);
      gl.uniform1f(uSideLoc, -1);
      gl.uniform1f(uLayerLoc, 0);
      gl.uniform1f(uScrollLoc, 0);
      gl.uniform1f(uTexRepeatLoc, 1);
      gl.uniform1f(uAlphaLoc, 0);
      gl.drawArrays(gl.TRIANGLES, 0, vertexCount);
    }, 220);

    let rafId = 0;
    let lastTs = performance.now();
    const scrollOffsets = [0.05, 0.32, 0.18, 0.64];
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const render = (now: number) => {
      if (!visibleRef.current) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(render);
      const dt = reducedMotion ? 0 : Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const enterElapsed = reducedMotion
        ? 1
        : enterStartRef.current === null
          ? 0
          : (now - enterStartRef.current) / 900;
      const enterRaw = Math.min(1, Math.max(0, enterElapsed));
      const enterEased = 1 - Math.pow(1 - enterRaw, 3);

      const exitRaw = openProgress ? Math.min(1, Math.max(0, openProgress.get())) : 0;
      const exitEased =
        exitRaw < 0.5
          ? 4 * exitRaw * exitRaw * exitRaw
          : 1 - Math.pow(-2 * exitRaw + 2, 3) / 2;

      const masterAlpha =
        enterEased * (1 - Math.min(1, Math.max(0, (exitRaw - 0.18) / 0.72)));
      if (masterAlpha <= 0.005) return;

      const aspect = Math.max(0.45, canvasW / Math.max(1, canvasH));
      const showAny = canvasW >= 768;
      const showAllFour = canvasW >= 1024;

      gl.useProgram(program);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(aUvLoc);
      gl.vertexAttribPointer(aUvLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(uAspectLoc, aspect);
      gl.uniform1f(uEnterLoc, enterEased);
      gl.uniform1f(uExitLoc, exitEased);

      WALL_SPECS.forEach((spec, idx) => {
        if (!showAny) return;
        if (!showAllFour && spec.layer === 0) return;

        scrollOffsets[idx] = (scrollOffsets[idx] + spec.speed * dt + 10) % 1;

        const halfVisW = 1.425 * aspect;
        const colWorldW = (spec.layer === 0 ? 0.215 : 0.225) * halfVisW;
        const colWorldH = 1.425 * 2.36;
        const cardsVisible = colWorldH / (colWorldW * 0.84);
        const texRepeat = Math.max(0.75, cardsVisible / spec.cards.length);

        const tex = stripTextures[idx];
        if (!tex) return;

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1i(uTexLoc, 0);
        gl.uniform1f(uSideLoc, spec.side);
        gl.uniform1f(uLayerLoc, spec.layer);
        gl.uniform1f(uScrollLoc, scrollOffsets[idx]);
        gl.uniform1f(uTexRepeatLoc, texRepeat);
        gl.uniform1f(uAlphaLoc, showAllFour ? masterAlpha : masterAlpha * 0.65);

        gl.drawArrays(gl.TRIANGLES, 0, vertexCount);
      });
    };

    const ensureLoop = () => {
      if (disposed) return;
      if (visibleRef.current && !rafId) {
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };
    wakeLoopRef.current = ensureLoop;
    ensureLoop();

    return () => {
      disposed = true;
      wakeLoopRef.current = null;
      reflushRef.current = null;
      window.clearTimeout(warmupId);
      if (flushRaf) window.cancelAnimationFrame(flushRaf);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      loadedImages.forEach((asset) => {
        if ("close" in asset && typeof asset.close === "function") {
          asset.close();
        }
      });
      stripTextures.forEach((tex) => {
        if (tex) gl.deleteTexture(tex);
      });
      if (buffer) gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [openProgress]);

  return (
    <canvas
      ref={canvasRef}
      data-webgl-walls="true"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}

const MATRIX_LETTERS = ["M", "a", "t", "r", "i", "x"];

export function ForgeMatrixMark({
  paused = false,
  loop = true,
}: {
  paused?: boolean;
  loop?: boolean;
}) {
  const { mode } = useBrandPalette();
  const isMono = mode === "mono";
  const isLogo = mode === "logo";
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (paused || !loop) return;
    const id = window.setInterval(() => {
      setCycle((c) => c + 1);
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused, loop]);

  const sparkColors = isMono
    ? ["#FFFFFF", "#3B82F6", "#A1A1AA"]
    : isLogo
      ? ["#F9AB19", "#F52029", "#30BBFB"]
      : ["#67E8F9", "#67E8F9", "#67E8F9"];

  return (
    <div key={cycle} className="relative flex flex-col items-center text-center select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-12 -inset-y-6 rounded-full opacity-75"
        style={{
          background: isMono
            ? "radial-gradient(ellipse at center, rgba(255,255,255,0.12) 0%, rgba(59,130,246,0.08) 46%, transparent 78%)"
            : isLogo
              ? "radial-gradient(ellipse at center, rgba(249,171,25,0.16) 0%, rgba(245,32,41,0.1) 42%, rgba(42,164,221,0.06) 68%, transparent 80%)"
              : "radial-gradient(ellipse at center, rgba(56,189,248,0.18) 0%, rgba(56,189,248,0.05) 60%, transparent 78%)",
        }}
      />

      {/* Smooth GPU-only Y-Axis Drop + Pixar-style Bouncing "i" */}
      <div className="relative flex items-baseline justify-center font-avant text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl">
        {MATRIX_LETTERS.map((char, idx) => {
          const isPixarI = char === "i";

          if (isPixarI) {
            return (
              <motion.span
                key={`${cycle}-${idx}`}
                initial={{ opacity: 0, y: -420 }}
                animate={{ opacity: [0, 1, 1], y: [-420, 0, 0] }}
                transition={{
                  duration: 0.62,
                  delay: idx * 0.14,
                  times: [0, 0.72, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ willChange: "transform, opacity" }}
                className="inline-block"
              >
                <motion.span
                  animate={{
                    y: [0, 0, -78, 0, 0, -28, 0],
                    scaleX: [1, 1.24, 0.88, 1.14, 1, 1.06, 1],
                    scaleY: [1, 0.62, 1.16, 0.82, 1, 0.92, 1],
                  }}
                  transition={{
                    duration: 1.15,
                    delay: idx * 0.14 + 0.56,
                    repeat: Infinity,
                    repeatDelay: 0.2,
                    times: [0, 0.12, 0.38, 0.62, 0.7, 0.86, 1],
                    ease: "easeOut",
                  }}
                  style={{
                    transformOrigin: "bottom center",
                    willChange: "transform",
                  }}
                  data-snapshot-text="true"
                  className="inline-block"
                >
                  {char}
                </motion.span>
              </motion.span>
            );
          }

          return (
            <motion.span
              key={`${cycle}-${idx}`}
              initial={{ opacity: 0, y: -420 }}
              animate={{
                opacity: [0, 1, 1, 1],
                y: [-420, 8, -3, 0],
              }}
              transition={{
                duration: 0.62,
                delay: idx * 0.14,
                times: [0, 0.72, 0.88, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ willChange: "transform, opacity" }}
              data-snapshot-text="true"
              className="inline-block"
            >
              {char}
            </motion.span>
          );
        })}

        {/* Bouncing Accent Square/Dot Dropping Along Y-Axis Last */}
        <div className="relative ml-1 inline-block">
          <motion.span
            initial={{ opacity: 0, y: -440 }}
            animate={{
              opacity: [0, 1, 1, 1, 1],
              y: [-440, 4, -18, 0, 0],
            }}
            transition={{
              duration: 0.72,
              delay: MATRIX_LETTERS.length * 0.14 + 0.06,
              times: [0, 0.56, 0.76, 0.9, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              willChange: "transform, opacity",
              backgroundColor: isMono ? "#3B82F6" : isLogo ? "#F52029" : "#38BDF8",
              boxShadow: isMono
                ? "0 0 18px rgba(59,130,246,0.85)"
                : isLogo
                  ? "0 0 18px rgba(245,32,41,0.85)"
                  : "0 0 18px rgba(56,189,248,0.85)",
            }}
            data-snapshot-box="true"
            className="inline-block h-3 w-3 rounded-[3px] sm:h-4 sm:w-4"
          />

          {[-14, 0, 14].map((dx, sIdx) => (
            <motion.span
              key={dx}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                x: dx,
                y: sIdx === 1 ? -24 : -16,
                scale: [0, 1.15, 0],
              }}
              transition={{
                duration: 0.48,
                delay: MATRIX_LETTERS.length * 0.14 + 0.44 + sIdx * 0.04,
                ease: "easeOut",
              }}
              style={{ backgroundColor: sparkColors[sIdx] }}
              className="pointer-events-none absolute top-0 left-1/2 h-1.5 w-1.5 rounded-full"
            />
          ))}
        </div>
      </div>

      {/* Reveal "Web Infotech" right underneath once the Matrix. dot lands */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          delay: MATRIX_LETTERS.length * 0.14 + 0.52,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-2 font-avant text-base font-bold tracking-[0.26em] uppercase sm:text-xl lg:text-2xl"
      >
        {isMono ? (
          <span data-snapshot-text="true" className="text-zinc-200">
            Web Infotech
          </span>
        ) : isLogo ? (
          <>
            <span data-snapshot-text="true" style={{ color: "#F9AB19" }}>
              Web
            </span>{" "}
            <span data-snapshot-text="true" style={{ color: "#30BBFB" }}>
              Infotech
            </span>
          </>
        ) : (
          <span data-snapshot-text="true" className="text-sky-300">
            Web Infotech
          </span>
        )}
      </motion.p>
    </div>
  );
}
