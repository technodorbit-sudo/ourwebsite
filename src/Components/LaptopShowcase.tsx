"use client";

import { useState } from "react";
import {
  ArrowUp,
  Cpu,
  Folder,
  Globe,
  Layers,
  Minus,
  Search,
  Sparkles,
  Square,
  Terminal,
  X,
} from "lucide-react";
import {
  HERO_COPY,
  HERO_SERVICES_PREVIEW,
  HERO_WORKSPACE_FEED,
  HERO_WORKSPACE_METRICS,
} from "@/lib/hero";

interface KeySpec {
  label?: string;
  grow?: number;
  align?: "left" | "center" | "right";
}

// Realistic 5-row studio laptop keycap proportion matching reference MacBook deck
const KEY_ROWS: KeySpec[][] = [
  [
    { label: "esc", grow: 1.15, align: "left" },
    { label: "1" },
    { label: "2" },
    { label: "3" },
    { label: "4" },
    { label: "5" },
    { label: "6" },
    { label: "7" },
    { label: "8" },
    { label: "9" },
    { label: "0" },
    { label: "-" },
    { label: "=" },
    { label: "delete", grow: 1.6, align: "right" },
  ],
  [
    { label: "tab", grow: 1.55, align: "left" },
    { label: "Q" },
    { label: "W" },
    { label: "E" },
    { label: "R" },
    { label: "T" },
    { label: "Y" },
    { label: "U" },
    { label: "I" },
    { label: "O" },
    { label: "P" },
    { label: "[" },
    { label: "]" },
    { label: "\\" },
  ],
  [
    { label: "caps", grow: 1.8, align: "left" },
    { label: "A" },
    { label: "S" },
    { label: "D" },
    { label: "F" },
    { label: "G" },
    { label: "H" },
    { label: "J" },
    { label: "K" },
    { label: "L" },
    { label: ";" },
    { label: "'" },
    { label: "return", grow: 1.9, align: "right" },
  ],
  [
    { label: "shift", grow: 2.3, align: "left" },
    { label: "Z" },
    { label: "X" },
    { label: "C" },
    { label: "V" },
    { label: "B" },
    { label: "N" },
    { label: "M" },
    { label: "," },
    { label: "." },
    { label: "/" },
    { label: "shift", grow: 2.35, align: "right" },
  ],
  [
    { label: "fn", grow: 1.0 },
    { label: "ctrl", grow: 1.0 },
    { label: "opt", grow: 1.15 },
    { label: "cmd", grow: 1.4 },
    { label: "", grow: 5.4 },
    { label: "cmd", grow: 1.4 },
    { label: "opt", grow: 1.15 },
    { label: "◀", grow: 0.9 },
    { label: "▲▼", grow: 0.9 },
    { label: "▶", grow: 0.9 },
  ],
];

function KeyboardDeck() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full select-none"
      style={{
        transformOrigin: "top center",
        transform: "rotateX(59deg)",
        WebkitMaskImage:
          "linear-gradient(to bottom, #000 18%, rgba(0,0,0,0.78) 54%, rgba(0,0,0,0.12) 86%, transparent 98%)",
        maskImage:
          "linear-gradient(to bottom, #000 18%, rgba(0,0,0,0.78) 54%, rgba(0,0,0,0.12) 86%, transparent 98%)",
      }}
    >
      {/* Precision obsidian hinge recess & machined clutch bar */}
      <div
        className="mx-auto h-[5px] w-full sm:h-[7px]"
        style={{
          background:
            "linear-gradient(180deg, #020306 0%, #0D1422 45%, #162033 72%, #04060B 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(0, 0, 0, 0.95), 0 1px 0 rgba(244, 248, 255, 0.08)",
        }}
      />

      {/* Space-black anodized unibody palmrest & keyboard deck */}
      <div
        className="relative mx-auto w-full px-3 pt-2.5 pb-10 sm:px-5 sm:pt-3 sm:pb-14"
        style={{
          background:
            "linear-gradient(180deg, #101520 0%, #0A0E16 32%, #06090F 72%, #04060B 100%)",
          borderBottomLeftRadius: "18px",
          borderBottomRightRadius: "18px",
          boxShadow:
            "inset 0 1px 0 rgba(244, 248, 255, 0.14), inset 1px 0 0 rgba(244, 248, 255, 0.04), inset -1px 0 0 rgba(244, 248, 255, 0.04)",
        }}
      >
        {/* Subtle ambient display screen glow reflecting off dark aluminum & top keys */}
        <div
          className="pointer-events-none absolute inset-x-[12%] top-0 h-20"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(var(--td-cyan-rgb), 0.2), rgba(var(--td-aqua-rgb), 0.07) 48%, transparent 75%)",
          }}
        />

        {/* Speaker Grilles + Deep Recessed Keyboard Well */}
        <div className="relative z-10 mx-auto flex w-full max-w-[94%] items-stretch gap-2 sm:gap-2.5">
          {/* Left Speaker Micro-Perforation */}
          <div
            className="hidden w-[5.5%] rounded-sm opacity-30 sm:block"
            style={{
              backgroundImage:
                "radial-gradient(rgba(3, 5, 9, 0.95) 0.9px, transparent 0.9px)",
              backgroundSize: "3px 3px",
              boxShadow: "inset 0 1px 4px rgba(0, 0, 0, 0.65)",
            }}
          />

          {/* Recessed Dark Well (no flat outline boxes) */}
          <div
            className="flex flex-1 flex-col gap-[2px] rounded-[6px] bg-[#030509] p-[4px] sm:gap-[3px] sm:p-[6px]"
            style={{
              boxShadow:
                "inset 0 2px 5px rgba(0,0,0,0.95), inset 0 0 0 1px rgba(0,0,0,0.85), 0 1px 0 rgba(244,248,255,0.05)",
            }}
          >
            {KEY_ROWS.map((row, rIdx) => (
              <div key={rIdx} className="flex gap-[2px] sm:gap-[3px]">
                {row.map((keySpec, kIdx) => (
                  <span
                    key={kIdx}
                    style={{
                      flexGrow: keySpec.grow ?? 1,
                      background:
                        "linear-gradient(180deg, #161C27 0%, #0E121B 68%, #0A0D14 100%)",
                      boxShadow:
                        "inset 0 0.8px 0 rgba(244,248,255,0.10), 0 1.5px 2px rgba(0,0,0,0.92)",
                    }}
                    className={`flex items-center rounded-[2.5px] px-[3px] text-[5px] font-medium tracking-tight text-[#D3F2FF]/36 sm:rounded-[3.5px] sm:px-1 sm:text-[6.5px] ${
                      rIdx === 0 ? "h-3 sm:h-4" : "h-3.5 sm:h-4.5"
                    } ${
                      keySpec.align === "left"
                        ? "justify-start"
                        : keySpec.align === "right"
                        ? "justify-end"
                        : "justify-center"
                    }`}
                  >
                    {keySpec.label ?? ""}
                  </span>
                ))}
              </div>
            ))}
          </div>

          {/* Right Speaker Micro-Perforation */}
          <div
            className="hidden w-[5.5%] rounded-sm opacity-30 sm:block"
            style={{
              backgroundImage:
                "radial-gradient(rgba(3, 5, 9, 0.95) 0.9px, transparent 0.9px)",
              backgroundSize: "3px 3px",
              boxShadow: "inset 0 1px 4px rgba(0, 0, 0, 0.65)",
            }}
          />
        </div>

        {/* Flush Glass Force-Touch Trackpad Indentation */}
        <div
          className="relative z-10 mx-auto mt-2.5 h-8 w-[36%] rounded-[5px] sm:mt-3.5 sm:h-12 sm:rounded-[6px]"
          style={{
            background: "linear-gradient(180deg, #080B12 0%, #06090F 100%)",
            boxShadow:
              "inset 0 1px 2px rgba(0,0,0,0.9), inset 0 0 0 0.75px rgba(244,248,255,0.045)",
          }}
        />
      </div>
    </div>
  );
}

function StudioScreenUI() {
  const [selectedRowId, setSelectedRowId] = useState<string>(
    HERO_WORKSPACE_FEED[0].id
  );

  const selectedItem =
    HERO_WORKSPACE_FEED.find((i) => i.id === selectedRowId) ??
    HERO_WORKSPACE_FEED[0];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[8px] bg-[#060911] sm:rounded-[11px]">
      {/* Painterly Atmospheric Wallpaper with Luminous Satin Dunes Behind Dark Glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 82% at 50% 18%, rgba(var(--td-cyan-rgb), 0.36) 0%, rgba(var(--td-orbit-rgb), 0.42) 48%, #070B13 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] -bottom-[14%] h-[64%] w-[78%] rounded-[50%] blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(var(--td-aqua-rgb), 0.44) 0%, rgba(var(--td-cyan-rgb), 0.22) 48%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[6%] -bottom-[10%] h-[60%] w-[68%] rounded-[50%] blur-xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(var(--td-cyan-rgb), 0.42) 0%, rgba(var(--td-orbit-rgb), 0.30) 48%, transparent 76%)",
        }}
      />

      {/* Sculpted Smooth Satin Horizon Ridges */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 500"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <defs>
          <linearGradient id="tdWave1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--td-aqua)" stopOpacity="0.42" />
            <stop offset="55%" stopColor="var(--td-cyan)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0B192E" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="tdWave2" x1="0.2" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="var(--td-orbit)" stopOpacity="0.38" />
            <stop offset="50%" stopColor="var(--td-cyan)" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#060A12" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="tdRimLight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--td-aqua)" stopOpacity="0" />
            <stop offset="32%" stopColor="var(--td-aqua)" stopOpacity="0.58" />
            <stop offset="72%" stopColor="var(--td-cyan)" stopOpacity="0.62" />
            <stop offset="100%" stopColor="var(--td-orbit)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 364 C170 288 320 398 505 328 C645 276 735 304 800 278 L800 500 L0 500 Z"
          fill="url(#tdWave1)"
        />
        <path
          d="M0 364 C170 288 320 398 505 328 C645 276 735 304 800 278"
          fill="none"
          stroke="url(#tdRimLight)"
          strokeWidth="1.75"
        />
        <path
          d="M0 422 C205 374 370 452 568 380 C692 338 756 368 800 354 L800 500 L0 500 Z"
          fill="url(#tdWave2)"
        />
      </svg>

      {/* Top micro spacing + Minimalist Camera Optic inside top bezel */}
      <div className="relative z-20 flex h-3 w-full items-center justify-center sm:h-4">
        <span
          aria-hidden="true"
          className="h-1 w-1 rounded-full bg-[#132033] ring-1 ring-[#1E334D]/60 sm:h-1.5 sm:w-1.5"
        />
      </div>

      {/* Centered Frosted Studio Workspace App Window */}
      <div className="relative z-10 mx-auto my-auto flex w-[80%] max-w-[455px] overflow-hidden rounded-lg border border-[#F4F8FF]/14 bg-[#060912]/86 shadow-[0_24px_60px_rgba(2,6,14,0.88)] backdrop-blur-xl sm:rounded-xl">
        {/* Subtle Left Navigation Rail */}
        <div className="hidden w-8 shrink-0 flex-col items-center justify-between border-r border-[#F4F8FF]/8 bg-[#0A111D]/78 py-2.5 sm:flex">
          <div className="flex flex-col items-center gap-2">
            <span className="flex h-4.5 w-4.5 items-center justify-center rounded-[5px] bg-gradient-to-br from-td-cyan to-td-orbit text-[8px] font-bold text-[#070B13]">
              TD
            </span>
            <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-[5px] bg-[#101A2C] text-td-aqua">
              <Sparkles className="h-3 w-3" strokeWidth={1.8} />
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-[5px] text-[#F4F8FF]/40">
              <Globe className="h-3 w-3" strokeWidth={1.6} />
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-[5px] text-[#F4F8FF]/40">
              <Cpu className="h-3 w-3" strokeWidth={1.6} />
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-[5px] text-[#F4F8FF]/40">
              <Layers className="h-3 w-3" strokeWidth={1.6} />
            </span>
          </div>
          <span className="h-3.5 w-3.5 rounded-full bg-[#101A2C] ring-1 ring-td-cyan/35" />
        </div>

        {/* Main Workspace Content */}
        <div className="flex min-w-0 flex-1 flex-col p-2.5 sm:p-3.5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10.5px] font-medium tracking-[-0.02em] text-[#F4F8FF] sm:text-[13px]">
                Good morning,{" "}
                <span className="text-td-cyan">Techno Dorbit</span>
              </p>
              <p className="text-[7.5px] text-[#F4F8FF]/55 sm:text-[9px]">
                10 core digital solutions ready for your business
              </p>
            </div>
            <div
              aria-hidden="true"
              className="flex items-center gap-1.5 text-[#F4F8FF]/35"
            >
              <Minus className="h-2.5 w-2.5" strokeWidth={1.6} />
              <Square className="h-2 w-2" strokeWidth={1.6} />
              <X className="h-2.5 w-2.5" strokeWidth={1.6} />
            </div>
          </div>

          {/* Two-column body: Active pipeline feed + right metrics */}
          <div className="mt-2 grid grid-cols-1 gap-1.5 sm:mt-2.5 sm:grid-cols-[1.55fr_0.9fr] sm:gap-2">
            {/* Feed list */}
            <div className="flex flex-col gap-1">
              {HERO_WORKSPACE_FEED.map((item, fIdx) => {
                const active = item.id === selectedRowId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedRowId(item.id)}
                    className={`w-full cursor-pointer rounded-md border px-2 py-1 text-left transition-all duration-200 sm:rounded-lg sm:px-2 sm:py-1.5 ${
                      fIdx === 3 ? "hidden sm:block" : ""
                    } ${
                      active
                        ? "border-td-cyan/40 bg-[#101A2C]/92 shadow-[inset_0_1px_0_rgba(244,248,255,0.08)]"
                        : "border-transparent bg-[#F4F8FF]/[0.025] hover:bg-[#101A2C]/55"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[8.5px] font-medium text-[#F4F8FF] sm:text-[9.5px]">
                        {item.title}
                      </span>
                      <span className="shrink-0 rounded-full bg-td-aqua/18 px-1.5 py-[1px] text-[6.5px] font-medium text-td-aqua sm:text-[7.5px]">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[7px] text-[#F4F8FF]/55 sm:text-[8px]">
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Metrics Stack */}
            <div className="hidden flex-col gap-1.5 sm:flex">
              {HERO_WORKSPACE_METRICS.map((metric, idx) => (
                <div
                  key={metric.id}
                  className="rounded-lg border border-[#F4F8FF]/8 bg-[#0D1627]/88 p-1.5"
                >
                  <div className="flex items-baseline gap-1">
                    <span className="text-[11px] font-semibold tracking-tight text-[#F4F8FF]">
                      {metric.figure}
                    </span>
                    <span className="text-[8px] text-[#F4F8FF]/72">
                      {metric.title}
                    </span>
                  </div>
                  <p className="text-[7px] text-[#F4F8FF]/45">
                    {metric.subtitle}
                  </p>
                  {idx === 0 && (
                    <div className="mt-1 flex items-center gap-1">
                      {HERO_SERVICES_PREVIEW.map((_, d) => (
                        <span
                          key={d}
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor:
                              d % 3 === 0
                                ? "var(--td-cyan)"
                                : d % 3 === 1
                                ? "var(--td-aqua)"
                                : "var(--td-orbit)",
                          }}
                        />
                      ))}
                    </div>
                  )}
                  {idx === 1 && (
                    <svg
                      viewBox="0 0 90 16"
                      className="mt-1 h-2.5 w-full"
                      fill="none"
                    >
                      <path
                        d="M2 13 C18 11, 26 9, 40 10 C55 11, 66 5, 88 2"
                        stroke="var(--td-aqua)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                  {idx === 2 && (
                    <div className="mt-1 flex h-2.5 items-end gap-1">
                      {[35, 52, 48, 70, 62, 85, 95].map((h, b) => (
                        <span
                          key={b}
                          style={{ height: `${h}%` }}
                          className="w-1.5 rounded-t-[1px] bg-gradient-to-t from-td-orbit to-td-cyan"
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Command Input Strip */}
          <div className="mt-2 flex items-center justify-between rounded-md border border-[#F4F8FF]/10 bg-[#0D1525]/95 px-2.5 py-1 sm:mt-2.5 sm:rounded-lg sm:py-1">
            <span className="truncate text-[7.5px] text-[#F4F8FF]/55 sm:text-[8.5px]">
              Selected: {selectedItem.category} — {selectedItem.title}
            </span>
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-td-cyan to-td-aqua text-[#070B13]">
              <ArrowUp className="h-2.5 w-2.5" strokeWidth={2.5} />
            </span>
          </div>
        </div>
      </div>

      {/* Sleek Translucent Bottom OS Dock */}
      <div
        aria-hidden="true"
        className="relative z-20 flex items-center justify-between border-t border-[#F4F8FF]/[0.06] bg-[#04070D]/80 px-3 py-1 backdrop-blur-md sm:px-4 sm:py-1.5"
      >
        <div className="flex items-center gap-1.5 text-[6.5px] text-[#F4F8FF]/45 sm:text-[7.5px]">
          <span className="h-1.5 w-1.5 rounded-full bg-td-aqua" />
          <span>India &amp; Global Delivery</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[4px] bg-[#101A2C]/90 text-[#F4F8FF]/55 sm:h-4 sm:w-4">
            <Terminal className="h-2 w-2" strokeWidth={1.75} />
          </span>
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[4px] bg-[#101A2C]/90 text-[#F4F8FF]/55 sm:h-4 sm:w-4">
            <Search className="h-2 w-2" strokeWidth={1.75} />
          </span>
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[4px] bg-[#101A2C]/90 text-[#F4F8FF]/55 sm:h-4 sm:w-4">
            <Folder className="h-2 w-2" strokeWidth={1.75} />
          </span>
          <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-gradient-to-br from-td-cyan to-td-aqua text-[#070B13] shadow-[0_0_8px_rgba(var(--td-cyan-rgb),0.4)] sm:h-4.5 sm:w-4.5">
            <Sparkles className="h-2.5 w-2.5" strokeWidth={2} />
          </span>
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[4px] bg-[#101A2C]/90 text-[#F4F8FF]/55 sm:h-4 sm:w-4">
            <Globe className="h-2 w-2" strokeWidth={1.75} />
          </span>
        </div>

        <span className="text-[6.5px] text-[#F4F8FF]/45 sm:text-[7.5px]">
          Techno Dorbit
        </span>
      </div>

      {/* Subtle Photorealistic Tempered-Glass Screen Specular Reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-25"
        style={{
          background:
            "linear-gradient(118deg, rgba(244,248,255,0.06) 0%, rgba(244,248,255,0.016) 34%, transparent 52%)",
        }}
      />
    </div>
  );
}

interface LaptopShowcaseProps {
  reducedMotion: boolean;
}

export function LaptopShowcase({ reducedMotion }: LaptopShowcaseProps) {
  return (
    <div
      className={
        reducedMotion
          ? "relative mx-auto mt-20 w-[min(90vw,590px)] xl:w-[min(68vw,660px)]"
          : "pointer-events-none relative mx-auto w-[min(90vw,590px)] will-change-transform xl:w-[min(68vw,660px)]"
      }
      style={
        reducedMotion
          ? undefined
          : {
              transform:
                "translate3d(0, calc((1 - var(--lid-lift, 0)) * 39svh), 0) scale(calc(0.84 + var(--lid-lift, 0) * 0.14))",
            }
      }
    >
      {/* Oversized luminous wordmark rising cleanly above display lid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[99.5%] z-0 flex justify-center overflow-visible"
        style={
          reducedMotion
            ? { opacity: 0.92 }
            : {
                opacity: "var(--word-opacity, 0)",
                transform:
                  "translate3d(0, calc((1 - var(--word-opacity, 0)) * 30px), 0)",
              }
        }
      >
        <span className="bg-gradient-to-b from-td-ink/95 via-td-cyan/72 to-td-aqua/15 bg-clip-text pb-2 text-[clamp(32px,5.6vw,78px)] font-medium leading-[0.9] tracking-[-0.04em] text-transparent whitespace-nowrap select-none">
          {HERO_COPY.backdropBrand}
        </span>
      </div>

      {/* 3D Perspective Hardware Stage */}
      <div
        className="pointer-events-auto relative z-10"
        style={{ perspective: "1350px" }}
      >
        {/* Obsidian Space-Black Anodized Aluminum Display Lid */}
        <div
          className="relative aspect-[16/10] w-full rounded-t-[13px] rounded-b-[3px] bg-[#05070B] p-[6px] sm:rounded-t-[18px] sm:rounded-b-[4px] sm:p-[8px]"
          style={
            reducedMotion
              ? {
                  boxShadow:
                    "inset 0 1px 0 rgba(244,248,255,0.22), inset 0 0 0 1px rgba(244,248,255,0.08), 0 -14px 48px rgba(var(--td-cyan-rgb), 0.16), 0 26px 68px rgba(2,5,12,0.55)",
                }
              : {
                  transformOrigin: "bottom center",
                  transform:
                    "rotateX(calc(-74deg * (1 - var(--lid-open, 0))))",
                  transformStyle: "preserve-3d",
                  boxShadow:
                    "inset 0 1px 0 rgba(244,248,255,0.22), inset 0 0 0 1px rgba(244,248,255,0.08), 0 -14px 48px rgba(var(--td-cyan-rgb), 0.16), 0 26px 68px rgba(2,5,12,0.55)",
                }
          }
        >
          <StudioScreenUI />
          {/* Dark sleep glaze when folded at scrollY=0, fades smoothly as screen wakes */}
          {!reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] z-30 rounded-[8px] bg-[#04060B] sm:inset-[8px] sm:rounded-[11px]"
              style={{ opacity: "calc(0.94 * (1 - var(--lid-wake, 0)))" }}
            />
          )}
        </div>

        {/* Sculpted Keyboard Base with Bottom Stage Fade */}
        <KeyboardDeck />
      </div>
    </div>
  );
}
