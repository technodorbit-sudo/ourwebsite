"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Moon, Palette, Sun } from "lucide-react";
import { ACCENT_PRESETS, getAccentPreset } from "@/lib/theme";
import { useSiteTheme } from "@/components/ThemeProvider";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ThemeCustomizerWidget() {
  const { accent, mode, setAccent, toggleMode } = useSiteTheme();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionPreference();

  const activePreset = getAccentPreset(accent);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (target && !wrapperRef.current?.contains(target)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none fixed right-3 bottom-3 z-50 flex flex-col items-end sm:right-5 sm:bottom-5"
    >
      {/* Accent Color Popover Card */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="td-accent-popover"
            role="dialog"
            aria-label="Accent color selector"
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 10, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.96 }
            }
            transition={{
              duration: reducedMotion ? 0 : 0.22,
              ease: EASE_OUT_EXPO,
            }}
            className="pointer-events-auto mb-3 w-[238px] origin-bottom-right rounded-[20px] border border-td-ink/12 bg-td-panel/96 p-2 text-td-ink shadow-[0_24px_60px_rgba(3,7,18,0.48),inset_0_1px_0_rgba(244,248,255,0.06)] backdrop-blur-2xl"
          >
            <p className="px-3 pt-1.5 pb-2 text-[12px] font-medium text-td-ink/55">
              Accent color
            </p>

            <ul className="flex flex-col gap-0.5" role="listbox" aria-label="Accent colors">
              {ACCENT_PRESETS.map((preset) => {
                const selected = preset.id === accent;
                return (
                  <li key={preset.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        setAccent(preset.id);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[14px] px-3 py-2 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                        selected
                          ? "bg-td-ink/[0.08]"
                          : "hover:bg-td-ink/[0.05]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="h-6 w-6 shrink-0 rounded-full ring-1 ring-black/15"
                          style={{ backgroundColor: preset.swatch }}
                        />
                        <span className="min-w-0">
                          <span className="block truncate text-[13.5px] font-semibold leading-[1.25] text-td-ink">
                            {preset.name}
                          </span>
                          <span className="block truncate text-[11.5px] leading-[1.3] text-td-ink/58">
                            {preset.description}
                          </span>
                        </span>
                      </span>

                      {selected && (
                        <Check
                          className="size-4 shrink-0 text-td-ink"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating Circle Controls: Accent Picker + Light/Dark Toggle */}
      <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label={`Choose accent color (current: ${activePreset.name})`}
          className="td-nav-pill group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-td-ink transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan sm:h-11 sm:w-11"
        >
          <Palette className="size-[17px] sm:size-[18px]" strokeWidth={1.75} aria-hidden="true" />
          <span
            aria-hidden="true"
            className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full ring-2 ring-td-bg transition-colors duration-200 sm:h-3 sm:w-3"
            style={{ backgroundColor: activePreset.swatch }}
          />
        </button>

        <button
          type="button"
          onClick={toggleMode}
          aria-label={
            mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="td-nav-pill flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-td-ink transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan sm:h-11 sm:w-11"
        >
          {mode === "dark" ? (
            <Sun className="size-[17px] sm:size-[18px]" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Moon className="size-[17px] sm:size-[18px]" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
