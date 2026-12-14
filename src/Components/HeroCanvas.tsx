"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { getAccentPreset } from "@/lib/theme";
import { useSiteTheme } from "@/components/ThemeProvider";

interface StreakParticle {
  angle: number;
  distance: number;
  speed: number;
  length: number;
  thickness: number;
  alpha: number;
  tintIndex: number;
  glow: boolean;
}

interface HeroCanvasProps {
  progressRef: MutableRefObject<number>;
  reducedMotion: boolean;
}

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Domain-warped FBM aurora shader supporting dynamic accent themes and light/dark mode
const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_progress;
  uniform vec3 u_bg;
  uniform vec3 u_surface;
  uniform vec3 u_orbit;
  uniform vec3 u_primary;
  uniform vec3 u_secondary;
  uniform float u_is_light;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.03 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res;
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    float t = u_time * 0.11;

    // Sweeping organic diagonal flow coordinates
    vec2 flowP = vec2(p.x * 0.85 + p.y * 0.45, p.y * 1.1 - p.x * 0.35);

    vec2 q = vec2(
      fbm(flowP * 1.15 + vec2(t * 0.55, -t * 0.35)),
      fbm(flowP * 1.15 + vec2(4.6 - t * 0.4, 1.9 + t * 0.5))
    );

    float r = fbm(flowP * 1.55 + 1.55 * q + vec2(t * 0.22, -t * 0.18));

    // Sculpted aurora silk curtains & ridges (avoids circular center blob)
    float ribbon = smoothstep(0.18, 0.86, r + 0.22 * q.y);
    float ridge = pow(clamp(1.0 - abs(r - 0.54) * 3.4, 0.0, 1.0), 2.2);

    // Sculpted aurora silk curtains rising cleanly behind wordmark & open display
    float horizon = smoothstep(0.0, 0.78, 1.0 - abs(uv.y - 0.56) * 1.38);
    float sideVeil = smoothstep(0.0, 0.92, 1.0 - pow(abs(uv.x - 0.5) * 1.45, 2.0));
    float field = mix(0.28, 1.0, 0.58 * horizon + 0.42 * sideVeil);

    float openLift = mix(1.0, 1.24, smoothstep(0.05, 0.75, u_progress));

    // Dynamic palette uniforms driven by active Accent + Light/Dark theme
    vec3 col = mix(u_bg, u_surface, smoothstep(0.15, 0.85, ribbon) * field);
    vec3 silkTone = mix(u_primary, u_secondary, smoothstep(0.25, 0.82, q.x));

    if (u_is_light > 0.5) {
      // Airy tinted daylight silk veil over pale alabaster canvas
      vec3 lightVeil = mix(u_orbit, silkTone, 0.55);
      col = mix(col, mix(u_bg, u_orbit, 0.22), pow(ribbon, 1.5) * 0.42 * field);
      col = mix(col, mix(u_bg, lightVeil, 0.34), (ridge * 0.45 + pow(ribbon, 2.2) * 0.28) * field * openLift);
    } else {
      col += u_orbit * pow(ribbon, 1.7) * (0.28 + 0.18 * q.x) * field * openLift;
      col += silkTone * (ridge * 0.34 + pow(ribbon, 2.6) * 0.22) * field * openLift;
    }

    // Smooth vignette floor so lower keyboard deck melts into surface background seamlessly
    float bottomFloor = smoothstep(0.10, 0.40, uv.y);
    col = mix(u_bg, col, bottomFloor);

    // Subtle per-pixel dither eliminates gradient banding
    col += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) / 255.0;

    gl_FragColor = vec4(col, 1.0);
  }
`;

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

export function HeroCanvas({ progressRef, reducedMotion }: HeroCanvasProps) {
  const { accent, mode } = useSiteTheme();
  const themeRef = useRef({ accent, mode });
  themeRef.current = { accent, mode };

  const containerRef = useRef<HTMLDivElement | null>(null);
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const streakCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const grainRef = useRef<HTMLDivElement | null>(null);

  // Subtle matte cinema grain pattern (128x128 monochrome noise tile)
  useEffect(() => {
    const grainEl = grainRef.current;
    if (!grainEl) return;
    const tile = document.createElement("canvas");
    tile.width = 128;
    tile.height = 128;
    const gctx = tile.getContext("2d");
    if (!gctx) return;
    const img = gctx.createImageData(128, 128);
    let seed = 1337;
    for (let i = 0; i < img.data.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const v = (seed & 255);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 28;
    }
    gctx.putImageData(img, 0, 0);
    grainEl.style.backgroundImage = `url(${tile.toDataURL("image/png")})`;
  }, []);

  // WebGL flowing aurora + tapered radial warp streaks
  useEffect(() => {
    const container = containerRef.current;
    const glCanvas = glCanvasRef.current;
    const streakCanvas = streakCanvasRef.current;
    if (!container || !glCanvas || !streakCanvas) return;

    const sctx = streakCanvas.getContext("2d");
    const gl =
      glCanvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
      }) || glCanvas.getContext("experimental-webgl");

    let program: WebGLProgram | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uProgress: WebGLUniformLocation | null = null;
    let uBg: WebGLUniformLocation | null = null;
    let uSurface: WebGLUniformLocation | null = null;
    let uOrbit: WebGLUniformLocation | null = null;
    let uPrimary: WebGLUniformLocation | null = null;
    let uSecondary: WebGLUniformLocation | null = null;
    let uIsLight: WebGLUniformLocation | null = null;

    if (gl && gl instanceof WebGLRenderingContext) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (vs && fs) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.useProgram(program);
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
              gl.STATIC_DRAW
            );
            const loc = gl.getAttribLocation(program, "a_pos");
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

            uRes = gl.getUniformLocation(program, "u_res");
            uTime = gl.getUniformLocation(program, "u_time");
            uProgress = gl.getUniformLocation(program, "u_progress");
            uBg = gl.getUniformLocation(program, "u_bg");
            uSurface = gl.getUniformLocation(program, "u_surface");
            uOrbit = gl.getUniformLocation(program, "u_orbit");
            uPrimary = gl.getUniformLocation(program, "u_primary");
            uSecondary = gl.getUniformLocation(program, "u_secondary");
            uIsLight = gl.getUniformLocation(program, "u_is_light");
          } else {
            program = null;
          }
        }
      }
    }

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let lastScrollP = progressRef.current;
    let scrollBoost = 0;
    let streaksCleared = true;

    let cachedKey = "";
    let cachedIsLight = false;
    let cachedOrbit: [number, number, number] = [0, 0, 0];
    let cachedPrimary: [number, number, number] = [0, 0, 0];
    let cachedSecondary: [number, number, number] = [0, 0, 0];
    let cachedStreakPalette: [number, number, number][] = [];

    const syncThemeCache = () => {
      const { accent: curAccent, mode: curMode } = themeRef.current;
      const nextKey = `${curAccent}:${curMode}`;
      if (nextKey === cachedKey) return;
      cachedKey = nextKey;
      cachedIsLight = curMode === "light";
      const preset = getAccentPreset(curAccent);
      const shaderColors = cachedIsLight ? preset.shader.light : preset.shader.dark;
      cachedOrbit = shaderColors.orbit;
      cachedPrimary = shaderColors.primary;
      cachedSecondary = shaderColors.secondary;
      const toRgb255 = (c: [number, number, number]): [number, number, number] => [
        Math.round(c[0] * 255),
        Math.round(c[1] * 255),
        Math.round(c[2] * 255),
      ];
      cachedStreakPalette = [
        cachedIsLight ? [11, 18, 32] : [244, 248, 255],
        toRgb255(cachedPrimary),
        toRgb255(cachedSecondary),
        toRgb255(cachedOrbit),
      ];
    };
    syncThemeCache();

    const particles: StreakParticle[] = Array.from({ length: 115 }, (_, i) => {
      const goldenAngle = ((i * 137.508 + (i % 5) * 11) % 360) * (Math.PI / 180);
      return {
        angle: goldenAngle,
        distance: 0.14 + ((i * 37) % 100) / 115,
        speed: 0.0022 + (i % 9) * 0.00065,
        length: 26 + (i % 6) * 20,
        thickness: i % 5 === 0 ? 2 : i % 2 === 0 ? 1.4 : 0.95,
        alpha: 0.34 + (i % 5) * 0.14,
        tintIndex: i % 4,
        glow: i % 3 === 0,
      };
    });

    const resize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      // 0.5x shader resolution renders smooth volumetric gradients with 4x lower GPU fill rate
      const glScale = 0.5;
      glCanvas.width = Math.max(1, Math.round(width * glScale));
      glCanvas.height = Math.max(1, Math.round(height * glScale));
      if (gl && gl instanceof WebGLRenderingContext && program) {
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      }

      streakCanvas.width = Math.max(1, Math.round(width * dpr));
      streakCanvas.height = Math.max(1, Math.round(height * dpr));
      sctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderStreaks = (p: number, advance: boolean) => {
      if (!sctx) return;
      syncThemeCache();

      const visibility = Math.max(0, Math.min(1, (p - 0.14) / 0.42));
      if (program && visibility <= 0.01) {
        if (!streaksCleared) {
          sctx.clearRect(0, 0, width, height);
          streaksCleared = true;
        }
        return;
      }

      sctx.clearRect(0, 0, width, height);
      streaksCleared = false;

      // Fallback silky wash if WebGL unavailable
      if (!program) {
        const g = sctx.createLinearGradient(0, 0, width, height);
        g.addColorStop(0, cachedIsLight ? "#F5F7FC" : "#070B13");
        g.addColorStop(0.5, cachedIsLight ? "#E3ECF8" : "#101A2C");
        g.addColorStop(1, cachedIsLight ? "#F5F7FC" : "#070B13");
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, width, height);
        if (visibility <= 0.01) return;
      }

      const originX = width * 0.5;
      const originY = height * 0.5;
      const maxRadius = Math.hypot(width, height) * 0.64;
      const [pr, pg, pb] = cachedStreakPalette[1];
      const [tr, tg, tb] = cachedIsLight ? [11, 18, 32] : [244, 248, 255];

      sctx.lineCap = "round";
      for (const s of particles) {
        if (advance) {
          s.distance += s.speed * (0.55 + visibility * 1.45 + scrollBoost * 6);
          if (s.distance > 1.06) {
            s.distance = 0.14 + (s.distance % 0.1);
          }
        }

        const innerR = s.distance * maxRadius;
        const tailLen =
          s.length * (0.4 + visibility * 0.95 + Math.min(0.6, scrollBoost * 3));
        const outerR = innerR + tailLen;

        const x1 = originX + Math.cos(s.angle) * innerR;
        const y1 = originY + Math.sin(s.angle) * innerR;
        const x2 = originX + Math.cos(s.angle) * outerR;
        const y2 = originY + Math.sin(s.angle) * outerR;

        const edgeFade = Math.sin(Math.min(1, s.distance) * Math.PI);
        const alpha = Math.min(1, s.alpha * visibility * edgeFade);
        if (alpha <= 0.015) continue;

        const [r, g, b] = cachedStreakPalette[s.tintIndex % cachedStreakPalette.length];
        const grad = sctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
        grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.55).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${tr}, ${tg}, ${tb}, ${alpha.toFixed(3)})`);

        sctx.beginPath();
        sctx.moveTo(x1, y1);
        sctx.lineTo(x2, y2);

        if (s.glow) {
          // Soft double-pass stroke avoids slow software canvas shadowBlur on every frame
          sctx.strokeStyle = `rgba(${pr}, ${pg}, ${pb}, ${(alpha * 0.22).toFixed(3)})`;
          sctx.lineWidth = s.thickness * 2.5;
          sctx.stroke();
        }

        sctx.strokeStyle = grad;
        sctx.lineWidth = s.thickness;
        sctx.stroke();
      }
    };

    const drawShaderFrame = (timeSec: number, p: number) => {
      if (gl && gl instanceof WebGLRenderingContext && program) {
        syncThemeCache();

        gl.uniform2f(uRes, glCanvas.width, glCanvas.height);
        gl.uniform1f(uTime, timeSec);
        gl.uniform1f(uProgress, p);
        gl.uniform3fv(
          uBg,
          cachedIsLight ? [0.961, 0.969, 0.988] : [0.027, 0.043, 0.075]
        );
        gl.uniform3fv(
          uSurface,
          cachedIsLight ? [0.89, 0.925, 0.973] : [0.055, 0.095, 0.168]
        );
        gl.uniform3fv(uOrbit, cachedOrbit);
        gl.uniform3fv(uPrimary, cachedPrimary);
        gl.uniform3fv(uSecondary, cachedSecondary);
        gl.uniform1f(uIsLight, cachedIsLight ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    if (reducedMotion) {
      drawShaderFrame(2.4, 1);
      renderStreaks(1, false);
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    const renderLoop = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const p = progressRef.current;
      const deltaP = Math.abs(p - lastScrollP);
      lastScrollP = p;
      scrollBoost = Math.max(scrollBoost * 0.88, deltaP);

      drawShaderFrame(now * 0.001, p);
      renderStreaks(p, true);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const syncLoop = () => {
      if (isVisible && !document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(renderLoop);
      } else if ((!isVisible || document.hidden) && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(container);
    document.addEventListener("visibilitychange", syncLoop);

    syncLoop();

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncLoop);
      window.removeEventListener("resize", resize);
    };
  }, [progressRef, reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-td-bg"
    >
      {/* WebGL Domain-Warped Aurora Silk Backdrop */}
      <canvas ref={glCanvasRef} className="absolute inset-0 size-full" />

      {/* Whisper-subtle geometric orbital curves */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full opacity-45"
      >
        <ellipse
          cx="720"
          cy="520"
          rx="540"
          ry="440"
          stroke="var(--td-ink)"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <ellipse
          cx="720"
          cy="520"
          rx="800"
          ry="620"
          stroke="var(--td-cyan)"
          strokeOpacity="0.08"
          strokeWidth="1"
        />
      </svg>

      {/* Scroll-activated radial light streaks */}
      <canvas ref={streakCanvasRef} className="absolute inset-0 size-full" />

      {/* Matte tactile film-grain layer eliminating flat banding */}
      <div
        ref={grainRef}
        className="pointer-events-none absolute inset-0 bg-repeat opacity-45 mix-blend-soft-light"
      />

      {/* Seamless floor fade into page background */}
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-td-bg via-td-bg/80 to-transparent" />
    </div>
  );
}
