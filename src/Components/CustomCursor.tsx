"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

type CursorMode = "default" | "interactive" | "text";

const INTERACTIVE_SELECTOR =
  'a, button, summary, [role="button"], [role="tab"], [role="option"], [role="menuitem"], label[for], [data-cursor="interactive"]';
const TEXT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="submit"]):not([type="button"]), textarea, select, [contenteditable="true"]';

export function CustomCursor() {
  const reducedMotion = useReducedMotionPreference();
  const [enabled, setEnabled] = useState(false);

  const coreRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const pointerMql = window.matchMedia("(hover: hover) and (pointer: fine)");
    let active = pointerMql.matches;
    setEnabled(active);
    if (active) {
      document.documentElement.classList.add("td-custom-cursor");
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let ringX = targetX;
    let ringY = targetY;
    let visible = false;
    let pressed = false;
    let mode: CursorMode = "default";
    let rafId: number | null = null;

    const applyVisualState = () => {
      const core = coreRef.current;
      const ring = ringRef.current;
      if (!core || !ring) return;

      core.style.opacity = active && visible ? "1" : "0";
      ring.style.opacity = !active || !visible || mode === "text" ? "0" : "1";

      core.dataset.mode = mode;
      core.dataset.pressed = String(pressed);
      ring.dataset.mode = mode;
      ring.dataset.pressed = String(pressed);

      const coreScale = pressed ? 0.78 : 1;
      core.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${coreScale})`;
      const ringScale = pressed ? 0.84 : 1;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${ringScale})`;
    };

    const updateCorePosition = () => {
      const core = coreRef.current;
      if (!core) return;
      const coreScale = pressed ? 0.78 : 1;
      core.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${coreScale})`;
    };

    const tickRing = () => {
      const ring = ringRef.current;
      if (!ring) {
        rafId = null;
        return;
      }

      if (reducedMotion) {
        ringX = targetX;
        ringY = targetY;
      } else {
        ringX += (targetX - ringX) * 0.28;
        ringY += (targetY - ringY) * 0.28;
      }

      const ringScale = pressed ? 0.84 : 1;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${ringScale})`;

      const dist = Math.hypot(targetX - ringX, targetY - ringY);
      if (dist > 0.35 && visible) {
        rafId = requestAnimationFrame(tickRing);
      } else {
        ringX = targetX;
        ringY = targetY;
        ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${ringScale})`;
        rafId = null;
      }
    };

    const startRingLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tickRing);
      }
    };

    const resolveMode = (target: EventTarget | null, x: number, y: number): CursorMode => {
      const el =
        target instanceof Element
          ? target
          : typeof document !== "undefined"
          ? document.elementFromPoint(x, y)
          : null;
      if (!el) return "default";
      if (el.closest(TEXT_SELECTOR)) return "text";
      if (el.closest(INTERACTIVE_SELECTOR)) return "interactive";
      return "default";
    };

    const onPointerChange = (e: MediaQueryListEvent) => {
      active = e.matches;
      setEnabled(active);
      if (!active) {
        visible = false;
        document.documentElement.classList.remove("td-custom-cursor");
        applyVisualState();
      } else {
        document.documentElement.classList.add("td-custom-cursor");
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!active || event.pointerType === "touch") {
        visible = false;
        document.documentElement.classList.remove("td-custom-cursor");
        applyVisualState();
        return;
      }

      if (!document.documentElement.classList.contains("td-custom-cursor")) {
        document.documentElement.classList.add("td-custom-cursor");
      }

      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        ringX = targetX;
        ringY = targetY;
        visible = true;
      }
      mode = resolveMode(event.target, targetX, targetY);

      updateCorePosition();
      applyVisualState();
      startRingLoop();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!active || event.pointerType === "touch") return;
      pressed = true;
      mode = resolveMode(event.target, event.clientX, event.clientY);
      applyVisualState();
    };

    const onPointerUp = () => {
      pressed = false;
      applyVisualState();
    };

    const onLeave = () => {
      visible = false;
      pressed = false;
      applyVisualState();
    };

    const onTouchStart = () => {
      visible = false;
      document.documentElement.classList.remove("td-custom-cursor");
      applyVisualState();
    };

    pointerMql.addEventListener("change", onPointerChange);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("touchstart", onTouchStart, { passive: true });

    return () => {
      document.documentElement.classList.remove("td-custom-cursor");
      if (rafId !== null) cancelAnimationFrame(rafId);
      pointerMql.removeEventListener("change", onPointerChange);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("touchstart", onTouchStart);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200] overflow-hidden">
      {/* Trailing Precision Orbital Ring (replaces default arrow cursor) */}
      <div
        ref={ringRef}
        data-mode="default"
        data-pressed="false"
        className="td-cursor-ring fixed top-0 left-0 opacity-0 transition-[width,height,border-color,background-color,opacity] duration-200 ease-out"
      >
        <span className="animate-td-spin-slow pointer-events-none absolute inset-0 rounded-full">
          <span className="td-cursor-sat td-cursor-sat-top" />
          <span className="td-cursor-sat td-cursor-sat-bottom" />
        </span>
      </div>

      {/* Zero-lag Core Orbital Point / Interactive Pulse / Text Beam */}
      <div
        ref={coreRef}
        data-mode="default"
        data-pressed="false"
        className="td-cursor-core fixed top-0 left-0 opacity-0 transition-[width,height,border-radius,background-color,box-shadow,opacity] duration-150 ease-out"
      />
    </div>
  );
}
