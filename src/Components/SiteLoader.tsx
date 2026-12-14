"use client";

import { useEffect, useState } from "react";
import { FOOTER_BRAND } from "@/lib/closing";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

export function SiteLoader() {
  const reducedMotion = useReducedMotionPreference();
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");

  useEffect(() => {
    if (reducedMotion) {
      setPhase("done");
      return;
    }

    let minDone = false;
    let loadDone = document.readyState === "complete";
    let removeTimer: ReturnType<typeof setTimeout> | null = null;

    const tryExit = () => {
      if (!minDone || !loadDone) return;
      setPhase((prev) => (prev === "visible" ? "exiting" : prev));
      removeTimer = setTimeout(() => {
        setPhase("done");
      }, 340);
    };

    const minTimer = setTimeout(() => {
      minDone = true;
      tryExit();
    }, 680);

    // Fallback ceiling in case slow external/cached assets delay window load
    const maxTimer = setTimeout(() => {
      minDone = true;
      loadDone = true;
      tryExit();
    }, 1500);

    const onLoad = () => {
      loadDone = true;
      tryExit();
    };

    if (!loadDone) {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      if (removeTimer) clearTimeout(removeTimer);
      window.removeEventListener("load", onLoad);
    };
  }, [reducedMotion]);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <div
      id="td-site-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading Techno Dorbit"
      className={`fixed inset-0 z-[180] flex flex-col items-center justify-center bg-td-bg/98 backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? "pointer-events-none scale-[1.03] opacity-0"
          : "opacity-100"
      }`}
    >
      {/* Subtle ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[320px] w-[320px] rounded-full opacity-55 blur-[90px]"
        style={{
          background:
            "radial-gradient(circle, rgba(var(--td-cyan-rgb), 0.36) 0%, rgba(var(--td-orbit-rgb), 0.22) 50%, transparent 76%)",
        }}
      />

      {/* Orbital Brand Ring + Center Medallion */}
      <div className="relative flex h-28 w-28 items-center justify-center">
        {/* Outer rotating cyan orbital arc */}
        <span
          aria-hidden="true"
          className="animate-td-spin-slow absolute inset-0 rounded-full border border-td-ink/10 border-t-td-cyan border-r-td-aqua/65 shadow-[0_0_28px_rgba(var(--td-cyan-rgb),0.2)]"
        />

        {/* Counter-rotating inner aqua orbit arc */}
        <span
          aria-hidden="true"
          className="animate-td-spin-reverse absolute inset-2.5 rounded-full border border-td-ink/8 border-b-td-aqua border-l-td-cyan/60"
        />

        {/* Core TD emblem frame */}
        <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-td-cyan/30 bg-[#070B13] shadow-[inset_0_1px_0_rgba(244,248,255,0.12),0_10px_30px_rgba(3,7,18,0.65)]">
          <img
            src={FOOTER_BRAND.logoSrc}
            alt={FOOTER_BRAND.logoAlt}
            width={300}
            height={300}
            loading="eager"
            decoding="sync"
            className="pointer-events-none -mt-1.5 h-[56px] w-[56px] select-none object-contain"
          />
        </div>
      </div>

      {/* Wordmark & Subtitle */}
      <div className="relative z-10 mt-6 flex flex-col items-center text-center">
        <p className="text-[19px] font-medium tracking-[-0.03em] text-td-ink sm:text-[21px]">
          Techno <span className="text-td-cyan">Dorbit</span>
        </p>
        <p className="mt-1 text-[10.5px] font-medium uppercase tracking-[0.22em] text-td-ink/55">
          Digital Solutions Studio
        </p>

        {/* Precision gradient sweep progress track */}
        <div
          aria-hidden="true"
          className="mt-4 h-[2px] w-36 overflow-hidden rounded-full bg-td-ink/12"
        >
          <span className="animate-td-loader-bar block h-full w-full rounded-full bg-gradient-to-r from-td-cyan via-td-aqua to-td-orbit" />
        </div>
      </div>
    </div>
  );
}
