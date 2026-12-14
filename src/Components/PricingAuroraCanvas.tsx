"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_res;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.05;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float t = u_time * 0.22;
  float q = fbm(p * 2.2 + vec2(t, -t * 0.7));
  float r = fbm(p * 2.8 + q * 1.45 + vec2(-t * 0.55, t * 0.8));

  // Diagonal aurora ribbons in Techno Dorbit cyan / aqua / orbit blue
  float ribbonA = smoothstep(0.28, 0.85, r) * (0.45 + 0.55 * uv.y);
  float ribbonB = smoothstep(0.38, 0.92, q) * (0.35 + 0.65 * (1.0 - uv.x));
  float topGlow = exp(-pow((uv.y - 0.92) * 2.1, 2.0)) * 0.55;

  vec3 midnight = vec3(0.027, 0.043, 0.075);
  vec3 navy = vec3(0.063, 0.102, 0.173);
  vec3 orbitBlue = vec3(0.090, 0.420, 1.000);
  vec3 electricCyan = vec3(0.000, 0.851, 1.000);
  vec3 aquaGreen = vec3(0.000, 0.902, 0.722);

  vec3 col = mix(midnight, navy, smoothstep(0.0, 1.0, uv.y));
  col += orbitBlue * ribbonB * 0.28;
  col += electricCyan * ribbonA * 0.24;
  col += aquaGreen * (ribbonA * ribbonB) * 0.48;
  col += mix(aquaGreen, electricCyan, uv.x) * topGlow * 0.36;

  // Soft vignette toward bottom corners so typography remains high contrast
  float vignette = smoothstep(1.15, 0.25, length(p * vec2(0.85, 0.9)));
  col = mix(midnight, col, 0.52 + 0.48 * vignette);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function PricingAuroraCanvas({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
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
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_pos");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uRes = gl.getUniformLocation(program, "u_res");

    gl.useProgram(program);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * 0.5));
      const h = Math.max(1, Math.round(canvas.clientHeight * 0.5));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rafId = 0;
    let visible = true;
    const start = performance.now();

    const draw = (now: number) => {
      if (!visible || document.hidden) {
        rafId = 0;
        return;
      }
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(draw);
    };

    const syncLoop = () => {
      if (visible && !document.hidden && !rafId) {
        rafId = requestAnimationFrame(draw);
      } else if ((!visible || document.hidden) && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        syncLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);
    document.addEventListener("visibilitychange", syncLoop);

    canvas.style.opacity = "1";
    syncLoop();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", syncLoop);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#070B13]">
      {/* Rich static fallback aurora gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 85% at 72% 8%, rgba(0, 230, 184, 0.32), rgba(0, 217, 255, 0.16) 40%, rgba(23, 107, 255, 0.12) 68%, rgba(7, 11, 19, 0.96) 100%)",
        }}
      />
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 size-full opacity-0 transition-opacity duration-500"
        />
      )}
    </div>
  );
}
