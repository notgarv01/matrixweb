"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

export type MatrixTearPhase = "dropping" | "ripping" | "vanish";

interface GranolaRouteIntroProps {
  phase: MatrixTearPhase;
  stageRef: React.RefObject<HTMLDivElement | null>;
  onSnapshotReady?: () => void;
}

const TEAR_DURATION_MS = 1850;
const ERODE_DURATION_MS = 1950;

const VERT_SHADER = `
attribute vec2 a_pos;
varying vec2 v_uv;

void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SHADER = `
precision highp float;

varying vec2 v_uv;

uniform sampler2D u_tex;
uniform float u_aspect;
uniform float u_tear;
uniform float u_erode;
uniform float u_isMono;
uniform float u_isLogo;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.43);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm5(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    value += amp * noise(p);
    p = rot * p * 2.04 + vec2(13.1, 7.7);
    amp *= 0.5;
  }
  return value;
}

// Asymmetric hand-torn paper rip contour (deep jagged paper bays + crisp triangle teeth + fiber fuzz)
float tornContour1D(float x, float seed) {
  float drift = (noise(vec2(x * 2.9, seed)) - 0.5) * 0.095;
  float bays = (noise(vec2(x * 8.2, seed + 11.7)) - 0.5) * 0.056;
  float teeth = (abs(noise(vec2(x * 21.0, seed + 29.1)) - 0.5) * 2.0 - 0.5) * 0.032;
  float fine = (abs(noise(vec2(x * 58.0, seed + 53.3)) - 0.5) * 2.0 - 0.5) * 0.015;
  float fuzz = (noise(vec2(x * 165.0, seed + 91.9)) - 0.5) * 0.007;
  return drift + bays + teeth + fine + fuzz;
}

void main() {
  vec2 uv = v_uv;

  // Hand-torn diagonal angle higher on the right, lower on the left (like Granola Crunched)
  float tilt = (0.5 - uv.x) * 0.115;
  float bandCenter = 0.50 + tilt;

  float topNoise = tornContour1D(uv.x, 4.13);
  float botNoise = tornContour1D(uv.x, 19.71);

  float halfBand = 0.242 + 0.028 * (noise(vec2(uv.x * 2.4, 7.1)) - 0.5);
  float yTop = bandCenter - halfBand + topNoise;
  float yBot = bandCenter + halfBand + botNoise;

  // Signed distance into intact top/bottom flaps (> 0 inside remaining obsidian flaps, < 0 inside torn window)
  float dTop = yTop - uv.y;
  float dBot = uv.y - yBot;
  float flapSigned = max(dTop, dBot);

  // Right-to-Left tear front sweeping all the way past the left screen edge (1.14 -> -0.14)
  float tearEase = clamp(u_tear, 0.0, 1.0);
  float tearFront = mix(1.14, -0.14, tearEase);
  float frontNoise = tornContour1D(uv.y * 1.65, 37.9) * 0.58;
  float frontEdgeX = tearFront + frontNoise;
  float dxFromFront = uv.x - frontEdgeX; // > 0 on RIGHT (torn open), < 0 on LEFT (still peeling/intact)

  // Inside the central strip channel vertically?
  float inVertStrip = smoothstep(-0.0025, 0.0025, -flapSigned);
  float isOpenRightOfFront = smoothstep(-0.003, 0.003, dxFromFront);

  // Top & bottom flaps stay intact until "vanish"; inside the strip only right of frontEdgeX is transparent
  float vertKeep = smoothstep(-0.0025, 0.0025, flapSigned);
  float remainTearMask = mix(1.0, vertKeep, isOpenRightOfFront);

  // Subtle paper-grain texture over the whole obsidian sheet & rolled flap
  float grain = (noise(uv * vec2(u_aspect, 1.0) * 340.0) - 0.5) * 0.028;

  // Wide 3D Rolled Underside Paper Cylinder peeling Right -> Left (matching 00:00.625-00:01.000)
  float curlActive = step(0.002, tearEase) * step(tearEase, 0.998);
  float curlWidth = 0.115 * curlActive;
  float distLeftOfFront = -dxFromFront; // positive to the LEFT of frontEdgeX
  float inRollCylinder = inVertStrip * step(0.0, distLeftOfFront) * step(distLeftOfFront, curlWidth);

  // Wide soft contact shadow falling ONTO the intact Matrix sheet right ahead (left) of the roll
  float preCurlShadowZone = inVertStrip * step(curlWidth, distLeftOfFront) *
    smoothstep(curlWidth + 0.088, curlWidth, distLeftOfFront) * curlActive;

  // Crisp Expedia Route-66 Fractal Archipelago Vanish (00:11.000-00:11.625)
  float erodeEase = clamp(u_erode, 0.0, 1.0);
  vec2 aspUv = uv * vec2(u_aspect, 1.0);
  vec2 domainWarp = vec2(
    fbm5(aspUv * 2.3 + vec2(1.7, 5.1)),
    fbm5(aspUv * 2.3 + vec2(9.3, 2.8))
  ) * 0.28;

  float fjordRaw =
    fbm5(aspUv * 3.8 + domainWarp) * 0.56 +
    fbm5(aspUv * 9.8 - domainWarp * 0.6) * 0.28 +
    fbm5(aspUv * 24.0 + vec2(4.1, 8.2)) * 0.16;
  // Contrast-stretch fbm around 0.5 so distinct high-contrast archipelago islands break up across slabs
  float fjordField = clamp((fjordRaw - 0.5) * 2.15 + 0.5, 0.0, 1.0);

  vec2 radialScaled = (uv - vec2(0.5, 0.5)) * vec2(u_aspect * 0.76, 1.0);
  float radialDist = length(radialScaled) / max(0.82, u_aspect * 0.56);

  float landPotential = (1.0 - fjordField) * 0.66 + radialDist * 0.44;
  float waterRise = mix(-0.18, 1.32, erodeEase);
  float islandHeight = landPotential - waterRise;
  float remainErodeMask = smoothstep(0.0, 0.0055, islandHeight);

  float remainMask = min(remainTearMask, remainErodeMask);

  // Sample Matrix page texture
  vec4 matrixCol = texture2D(u_tex, clamp(uv, 0.001, 0.999));

  // Darken intact Matrix text slightly ahead of the curled strip shadow
  matrixCol.rgb *= mix(1.0, 0.48, preCurlShadowZone * 0.85);

  // Render the matte pale-silver underside of the rolled paper strip INSIDE the moving cylinder!
  if (inRollCylinder > 0.5 && remainErodeMask > 0.01) {
    float cylU = clamp(distLeftOfFront / max(0.0001, curlWidth), 0.0, 1.0); // 0 = torn right edge -> 1 = left fold
    float theta = cylU * 3.14159;
    float curveLit = sin(theta);
    float specBell = pow(max(0.0, sin(cylU * 2.55)), 1.7);

    // Underside of obsidian poster looks like shaded off-white uncoated matte cotton stock
    vec3 basePaper = mix(vec3(0.58, 0.60, 0.64), vec3(0.95, 0.96, 0.98), curveLit * 0.82 + specBell * 0.35);
    basePaper *= 1.0 - smoothstep(0.76, 1.0, cylU) * 0.42; // deep crease darkens into the fold seam on left

    // Faint reverse ink bleed through thin paper from flipped Matrix sheet
    vec2 bleedUv = vec2(clamp(uv.x - (1.0 - cylU) * 0.035, 0.001, 0.999), uv.y);
    vec3 bleedTex = texture2D(u_tex, bleedUv).rgb;
    basePaper = mix(basePaper, basePaper * (0.86 + bleedTex * 0.14), 0.35);
    basePaper += grain * 1.4;

    // Slight darkened shadow on the outer top/bottom rolled tip edges where the cylinder curls past tear teeth
    float tipRim = smoothstep(0.0, 0.016, min(abs(dTop), abs(dBot)));
    matrixCol.rgb = mix(basePaper * 0.72, basePaper, tipRim);
  }

  // Deckled uneven torn-paper cotton fiber core along top & bottom jagged rip borders
  float fiberJitter = noise(vec2(uv.x * 165.0, uv.y * 85.0));
  float deckleThickness = 0.0028 + fiberJitter * 0.0062;
  float onTopBotLip = step(0.0, flapSigned) * step(flapSigned, deckleThickness) * isOpenRightOfFront;
  float onCylinderRightTear = inVertStrip * step(0.0, distLeftOfFront) * step(distLeftOfFront, 0.0042 + fiberJitter * 0.003) * curlActive;
  float islandLip = step(0.0, islandHeight) * step(islandHeight, 0.0045 + fiberJitter * 0.004) * step(0.02, erodeEase);

  vec3 fiberWhite = u_isMono > 0.5
    ? vec3(0.90, 0.92, 0.96)
    : u_isLogo > 0.5
      ? vec3(0.94, 0.92, 0.89)
      : vec3(0.87, 0.92, 0.97);

  matrixCol.rgb += grain;
  matrixCol.rgb = mix(matrixCol.rgb, fiberWhite, clamp(onTopBotLip * 0.82 + onCylinderRightTear * 0.65, 0.0, 0.88) * remainErodeMask);
  matrixCol.rgb = mix(matrixCol.rgb, fiberWhite * 0.95, islandLip * 0.75 * remainMask);

  // Overhang contact shadow cast ONTO the live Homepage Hero just inside the open jagged cutout
  float heroTopBotShadow = isOpenRightOfFront * smoothstep(-0.026, 0.0, flapSigned) * (1.0 - step(0.0, flapSigned));
  float heroRollEdgeShadow = inVertStrip * smoothstep(0.026, 0.0, dxFromFront) * step(0.0, dxFromFront) * curlActive;
  float heroShadowAlpha = clamp(heroTopBotShadow * 0.52 + heroRollEdgeShadow * 0.44, 0.0, 0.60) *
    (1.0 - smoothstep(0.08, 0.62, erodeEase));

  float endFade = 1.0 - smoothstep(0.92, 1.0, erodeEase);
  float finalAlpha = max(remainMask, heroShadowAlpha) * endFade;
  vec3 finalRgb = mix(vec3(0.01, 0.012, 0.016), matrixCol.rgb, remainMask);

  gl_FragColor = vec4(finalRgb, clamp(finalAlpha, 0.0, 1.0));
}
`;

function easeSineInOut(t: number) {
  const c = Math.max(0, Math.min(1, t));
  return -(Math.cos(Math.PI * c) - 1) / 2;
}

function easeCubicOut(t: number) {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function applyCssTextTransform(text: string, transform: string) {
  if (transform === "uppercase") return text.toUpperCase();
  if (transform === "lowercase") return text.toLowerCase();
  if (transform === "capitalize") {
    return text.replace(/\b\w/g, (ch) => ch.toUpperCase());
  }
  return text;
}

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function captureMatrixSnapshot(stageEl: HTMLDivElement): HTMLCanvasElement | null {
  const stageRect = stageEl.getBoundingClientRect();
  if (stageRect.width < 16 || stageRect.height < 16) return null;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const snap = document.createElement("canvas");
  snap.width = Math.round(stageRect.width * dpr);
  snap.height = Math.round(stageRect.height * dpr);

  const ctx = snap.getContext("2d");
  if (!ctx) return null;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const stageCs = window.getComputedStyle(stageEl);
  ctx.fillStyle =
    stageCs.backgroundColor && stageCs.backgroundColor !== "rgba(0, 0, 0, 0)"
      ? stageCs.backgroundColor
      : "#050505";
  ctx.fillRect(0, 0, stageRect.width, stageRect.height);

  const paletteMode = document.documentElement.dataset.brandPalette || "mono";
  const auraGrad = ctx.createRadialGradient(
    stageRect.width * 0.5,
    stageRect.height * 0.5,
    12,
    stageRect.width * 0.5,
    stageRect.height * 0.5,
    Math.min(stageRect.width, stageRect.height) * 0.36,
  );
  if (paletteMode === "mono") {
    auraGrad.addColorStop(0, "rgba(37, 99, 235, 0.14)");
  } else if (paletteMode === "logo") {
    auraGrad.addColorStop(0, "rgba(249, 171, 25, 0.12)");
  } else {
    auraGrad.addColorStop(0, "rgba(56, 189, 248, 0.13)");
  }
  auraGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = auraGrad;
  ctx.fillRect(0, 0, stageRect.width, stageRect.height);

  const wallsCanvas = stageEl.querySelector<HTMLCanvasElement>(
    'canvas[data-webgl-walls="true"]',
  );
  if (wallsCanvas && wallsCanvas.width > 0 && wallsCanvas.height > 0) {
    const wr = wallsCanvas.getBoundingClientRect();
    ctx.drawImage(
      wallsCanvas,
      wr.left - stageRect.left,
      wr.top - stageRect.top,
      wr.width,
      wr.height,
    );
  }

  const boxes = stageEl.querySelectorAll<HTMLElement>('[data-snapshot-box="true"]');
  boxes.forEach((box) => {
    const r = box.getBoundingClientRect();
    const cs = window.getComputedStyle(box);
    const opacity = parseFloat(cs.opacity || "1");
    if (opacity <= 0.01 || r.width <= 0 || r.height <= 0) return;

    const x = r.left - stageRect.left;
    const y = r.top - stageRect.top;
    const radius = parseFloat(cs.borderRadius || "3") || 3;

    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = cs.backgroundColor;
    ctx.shadowColor = cs.backgroundColor;
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.roundRect(x, y, r.width, r.height, radius);
    ctx.fill();
    ctx.restore();
  });

  const texts = stageEl.querySelectorAll<HTMLElement>('[data-snapshot-text="true"]');
  texts.forEach((el) => {
    const rawText = el.textContent;
    if (!rawText) return;
    const cs = window.getComputedStyle(el);
    const opacity = parseFloat(cs.opacity || "1");
    if (opacity <= 0.01) return;

    const range = document.createRange();
    range.selectNodeContents(el);
    const rr = range.getBoundingClientRect();
    const r = rr.width > 0 && rr.height > 0 ? rr : el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;

    const renderedText = applyCssTextTransform(rawText.trim(), cs.textTransform);
    const fontSize = parseFloat(cs.fontSize || "16") || 16;

    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = cs.color;
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${fontSize}px ${cs.fontFamily}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    if ("letterSpacing" in ctx) {
      const ctxWithLs = ctx as CanvasRenderingContext2D & { letterSpacing: string };
      ctxWithLs.letterSpacing =
        cs.letterSpacing && cs.letterSpacing !== "normal"
          ? cs.letterSpacing
          : "0px";
    }

    const x = r.left - stageRect.left;
    const y = r.top - stageRect.top + r.height * 0.5;
    ctx.fillText(renderedText, x, y);
    ctx.restore();
  });

  return snap;
}

export function GranolaRouteIntro({
  phase,
  stageRef,
  onSnapshotReady,
}: GranolaRouteIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glStateRef = useRef<{
    gl: WebGLRenderingContext;
    program: WebGLProgram;
    buffer: WebGLBuffer;
    texture: WebGLTexture | null;
    uTex: WebGLUniformLocation | null;
    uAspect: WebGLUniformLocation | null;
    uTear: WebGLUniformLocation | null;
    uErode: WebGLUniformLocation | null;
    uIsMono: WebGLUniformLocation | null;
    uIsLogo: WebGLUniformLocation | null;
  } | null>(null);

  const capturedRef = useRef(false);
  const tearStartMsRef = useRef<number>(0);
  const erodeStartMsRef = useRef<number>(0);
  const onSnapshotReadyRef = useRef(onSnapshotReady);
  const phaseRef = useRef(phase);

  useEffect(() => {
    onSnapshotReadyRef.current = onSnapshotReady;
  }, [onSnapshotReady]);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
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

    const buffer = gl.createBuffer();
    if (!buffer) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    glStateRef.current = {
      gl,
      program,
      buffer,
      texture: null,
      uTex: gl.getUniformLocation(program, "u_tex"),
      uAspect: gl.getUniformLocation(program, "u_aspect"),
      uTear: gl.getUniformLocation(program, "u_tear"),
      uErode: gl.getUniformLocation(program, "u_erode"),
      uIsMono: gl.getUniformLocation(program, "u_isMono"),
      uIsLogo: gl.getUniformLocation(program, "u_isLogo"),
    };

    const handleResize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.round(window.innerHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      const st = glStateRef.current;
      if (st) {
        if (st.texture) st.gl.deleteTexture(st.texture);
        st.gl.deleteBuffer(st.buffer);
        st.gl.deleteProgram(st.program);
      }
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      glStateRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const st = glStateRef.current;
    if (!canvas || !st) return;

    const drawFrame = (tearVal: number, erodeVal: number) => {
      const { gl, program, texture, uTex, uAspect, uTear, uErode, uIsMono, uIsLogo } = st;
      if (!texture) return;

      const palette = document.documentElement.dataset.brandPalette || "mono";
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(uTex, 0);
      gl.uniform1f(uAspect, canvas.width / Math.max(1, canvas.height));
      gl.uniform1f(uTear, tearVal);
      gl.uniform1f(uErode, erodeVal);
      gl.uniform1f(uIsMono, palette === "mono" ? 1.0 : 0.0);
      gl.uniform1f(uIsLogo, palette === "logo" ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    if (phase === "ripping" && !capturedRef.current) {
      const stageEl = stageRef.current;
      if (stageEl) {
        const snapCanvas = captureMatrixSnapshot(stageEl);
        if (snapCanvas) {
          const { gl } = st;
          const tex = gl.createTexture();
          if (tex) {
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, snapCanvas);
            if (st.texture) gl.deleteTexture(st.texture);
            st.texture = tex;
            capturedRef.current = true;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.max(1, Math.round(window.innerWidth * dpr));
            canvas.height = Math.max(1, Math.round(window.innerHeight * dpr));
            drawFrame(0, 0);
            onSnapshotReadyRef.current?.();
          }
        }
      }
      tearStartMsRef.current = performance.now();
    }

    if (phase === "vanish" && erodeStartMsRef.current === 0) {
      erodeStartMsRef.current = performance.now();
    }

    if (phase === "dropping") return;

    let rafId = 0;
    const tick = (now: number) => {
      const currentPhase = phaseRef.current;
      let tearVal = 0;
      let erodeVal = 0;

      if (currentPhase === "ripping") {
        const t = (now - tearStartMsRef.current) / TEAR_DURATION_MS;
        tearVal = easeSineInOut(t);
        erodeVal = 0;
      } else if (currentPhase === "vanish") {
        tearVal = 1.0;
        const e = (now - erodeStartMsRef.current) / ERODE_DURATION_MS;
        erodeVal = easeCubicOut(e) * 0.42 + easeSineInOut(e) * 0.58;
      }

      drawFrame(tearVal, erodeVal);

      if (currentPhase === "ripping" || currentPhase === "vanish") {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [phase, stageRef]);

  const isVisible = phase === "ripping" || phase === "vanish";

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[200] h-full w-full transition-none ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
