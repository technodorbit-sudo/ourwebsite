"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DESKTOP_HUB_PINS,
  DESKTOP_TRACES,
  MOBILE_HUB_PINS,
  MOBILE_TRACES,
  SERVICE_NODES,
  SERVICES_HUB_COPY,
  type ServiceNodeItem,
} from "@/lib/services";
import { SERVICE_HUB_NODE_SLUGS } from "@/lib/innerPages";
import { setupSplitHeadingReveal } from "@/lib/splitReveal";
import { ServiceLogoMark } from "@/components/ServiceLogos";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

interface TraceSpec {
  readonly id: string;
  readonly d: string;
  readonly grad: { readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number };
  readonly delayMs: number;
  readonly pulseDurationSec: number;
  readonly pulseDelaySec: number;
}

interface PinSpec {
  readonly left: string;
  readonly top: string;
  readonly pulseDurationSec: number;
  readonly flashDelaySec: number;
}

const COMET_LAYERS = [
  { dash: 0.26, width: 1.5, opacity: 0.28 },
  { dash: 0.14, width: 2, opacity: 0.55 },
  { dash: 0.05, width: 3, opacity: 1 },
] as const;

function CircuitTraceSvg({
  viewBox,
  traces,
  uid,
  revealed,
  reducedMotion,
  activeBranch,
}: {
  viewBox: string;
  traces: readonly TraceSpec[];
  uid: string;
  revealed: boolean;
  reducedMotion: boolean;
  activeBranch: number | null;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      fill="none"
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      <defs>
        {traces.map((trace) => (
          <linearGradient
            key={trace.id}
            id={`${uid}-${trace.id}`}
            gradientUnits="userSpaceOnUse"
            x1={trace.grad.x1}
            y1={trace.grad.y1}
            x2={trace.grad.x2}
            y2={trace.grad.y2}
          >
            <stop offset="0" stopColor="var(--td-aqua)" stopOpacity="0.24" />
            <stop offset="1" stopColor="var(--td-cyan)" stopOpacity="0.88" />
          </linearGradient>
        ))}
      </defs>

      {traces.map((trace, idx) => (
        <g key={trace.id}>
          <path
            d={trace.d}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={revealed ? 0 : 1}
            strokeWidth={1.5}
            stroke={`url(#${uid}-${trace.id})`}
            className="transition-[stroke-dashoffset] ease-out"
            style={{
              transitionDuration: reducedMotion ? "0ms" : "1500ms",
              transitionDelay: reducedMotion ? "0ms" : `${trace.delayMs}ms`,
            }}
          />
          <path
            d={trace.d}
            strokeWidth={1.8}
            stroke="var(--td-cyan)"
            className={`transition-opacity duration-300 ${
              activeBranch === idx ? "opacity-100" : "opacity-0"
            }`}
          />
          {revealed &&
            !reducedMotion &&
            COMET_LAYERS.map((layer) => (
              <path
                key={layer.dash}
                d={trace.d}
                pathLength={1}
                strokeDasharray={`${layer.dash} 3`}
                strokeWidth={layer.width}
                strokeLinecap="round"
                stroke="var(--td-cyan)"
                opacity={layer.opacity}
                style={
                  {
                    "--dash": layer.dash,
                    animation: `td-travel ${trace.pulseDurationSec}s linear ${trace.pulseDelaySec}s infinite both`,
                  } as React.CSSProperties
                }
              />
            ))}
        </g>
      ))}
    </svg>
  );
}

function ServiceNodeTile({
  node,
  pos,
  tileU,
  radiusU,
  logoU,
  revealed,
  reducedMotion,
  isHighlighted,
  showLabel,
  onActivate,
  onClearHover,
}: {
  node: ServiceNodeItem;
  pos: { readonly left: string; readonly top: string };
  tileU: number;
  radiusU: number;
  logoU: number;
  revealed: boolean;
  reducedMotion: boolean;
  isHighlighted: boolean;
  showLabel: boolean;
  onActivate: () => void;
  onClearHover?: () => void;
}) {
  return (
    <li
      className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-[opacity,transform] duration-700 ease-out ${
        revealed ? "scale-100 opacity-100" : "scale-90 opacity-0"
      }`}
      style={{
        left: pos.left,
        top: pos.top,
        transitionDelay: reducedMotion ? "0ms" : `${node.delayMs}ms`,
      }}
    >
      <button
        type="button"
        onMouseEnter={onClearHover ? onActivate : undefined}
        onMouseLeave={onClearHover}
        onFocus={onClearHover ? onActivate : undefined}
        onBlur={onClearHover}
        onClick={onActivate}
        aria-label={`${node.name}: ${node.tagline}`}
        aria-pressed={!showLabel ? isHighlighted : undefined}
        className={`relative flex cursor-pointer items-center justify-center border bg-td-panel shadow-[var(--td-card-shadow)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
          isHighlighted
            ? "border-td-cyan/75 shadow-[0_0_28px_rgba(var(--td-cyan-rgb),0.28)]"
            : "border-td-ink/[0.1] group-hover:border-td-cyan/60"
        }`}
        style={{
          width: `calc(var(--u) * ${tileU})`,
          height: `calc(var(--u) * ${tileU})`,
          borderRadius: `calc(var(--u) * ${radiusU})`,
        }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-td-ink/[0.06] to-transparent"
        />
        {/* Periodic glowing box flash matching signal arrival */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] border border-td-cyan/80 shadow-[0_0_26px_-6px_rgba(var(--td-cyan-rgb),0.85)]"
          style={{
            animation:
              revealed && !reducedMotion
                ? `td-flash ${node.pulseDurationSec}s linear ${node.flashDelaySec}s infinite both`
                : "none",
            opacity: revealed && !reducedMotion ? undefined : 0,
          }}
        />
        <span
          className="relative flex items-center justify-center"
          style={{
            width: `calc(var(--u) * ${logoU})`,
            height: `calc(var(--u) * ${logoU})`,
          }}
        >
          <ServiceLogoMark id={node.id} className="size-full" />
        </span>
      </button>

      {showLabel && (
        <span
          className={`pointer-events-none absolute top-full left-1/2 mt-2.5 -translate-x-1/2 whitespace-nowrap text-[12px] leading-none transition-colors duration-300 ${
            isHighlighted
              ? "text-td-ink"
              : "text-td-ink/60 group-hover:text-td-ink"
          }`}
        >
          {node.name}
        </span>
      )}
    </li>
  );
}

function CenterHubNode({
  revealed,
  reducedMotion,
  boxU,
  logoU,
  pins,
  activeBranch,
}: {
  revealed: boolean;
  reducedMotion: boolean;
  boxU: number;
  logoU: number;
  pins: readonly PinSpec[];
  activeBranch: number | null;
}) {
  return (
    <>
      <div
        className={`absolute -translate-x-1/2 -translate-y-1/2 transition-[opacity,transform] duration-700 ease-out ${
          revealed ? "scale-100 opacity-100" : "scale-90 opacity-0"
        }`}
        style={{
          left: "50%",
          top: "50%",
          width: `calc(var(--u) * ${boxU})`,
          height: `calc(var(--u) * ${boxU})`,
        }}
      >
        <span
          aria-hidden="true"
          className="absolute border border-td-cyan"
          style={{
            inset: "calc(var(--u) * -16)",
            borderRadius: "calc(var(--u) * 46)",
            opacity: 0.26,
          }}
        />
        <span
          aria-hidden="true"
          className="absolute border border-td-cyan"
          style={{
            inset: "calc(var(--u) * -32)",
            borderRadius: "calc(var(--u) * 62)",
            opacity: 0.13,
          }}
        />
        {revealed && !reducedMotion && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute border border-td-cyan"
            style={{
              animation:
                "td-ripple 4.4s cubic-bezier(0.2, 0.6, 0.3, 1) 3.7s infinite both",
            }}
          />
        )}
        <span
          className="relative flex size-full items-center justify-center overflow-hidden border border-td-cyan/45 bg-[#070B13] shadow-[0_0_70px_-16px_rgba(var(--td-cyan-rgb),0.55)]"
          style={{ borderRadius: `calc(var(--u) * 30)` }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 125%, rgba(var(--td-aqua-rgb), 0.38), transparent 72%)",
            }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-[22%] top-0 h-px bg-gradient-to-r from-transparent via-td-cyan to-transparent"
          />
          <img
            src="/logo.png"
            alt="Techno Dorbit Core Hub"
            width={300}
            height={300}
            className="relative object-contain"
            style={{
              width: `calc(var(--u) * ${logoU})`,
              height: `calc(var(--u) * ${logoU})`,
            }}
          />
        </span>
      </div>

      {pins.map((pin, pIdx) => (
        <span
          key={pIdx}
          aria-hidden="true"
          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-300 ${
            activeBranch === pIdx
              ? "bg-td-ink shadow-[0_0_12px_var(--td-cyan)]"
              : "bg-td-cyan"
          }`}
          style={{
            left: pin.left,
            top: pin.top,
            width: "calc(var(--u) * 7)",
            height: "calc(var(--u) * 7)",
          }}
        >
          {revealed && !reducedMotion && (
            <span
              aria-hidden="true"
              className="absolute -inset-[70%] rounded-full bg-td-cyan/65 blur-[3px]"
              style={{
                animation: `td-flash ${pin.pulseDurationSec}s linear ${pin.flashDelaySec}s infinite both`,
              }}
            />
          )}
        </span>
      ))}
    </>
  );
}

export function ServicesHub() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);
  const uid = useId().replace(/:/g, "");

  const reducedMotion = useReducedMotionPreference();
  const [inView, setInView] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState<string>("websites");
  const [hoveredBranch, setHoveredBranch] = useState<number | null>(null);

  const revealed = reducedMotion || inView;

  // Trigger circuit draw & tile pop when section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  // Masked typography entrance reveal that cleanly reverts on completion & viewport resize
  useEffect(() => {
    return setupSplitHeadingReveal({
      heading: headingRef.current,
      description: copyRef.current,
      scope: sectionRef.current,
      reducedMotion,
      start: "top 84%",
      stagger: 0.038,
    });
  }, [reducedMotion]);

  const activeService =
    SERVICE_NODES.find((node) => node.id === activeServiceId) ??
    SERVICE_NODES[0];

  const handleServiceActivate = (id: string, branchIndex: number) => {
    setActiveServiceId(id);
    setHoveredBranch(branchIndex);
  };

  return (
    <section
      id="integrations"
      ref={sectionRef}
      aria-labelledby="services-hub-title"
      className="relative scroll-mt-24 bg-td-bg pt-16 pb-24 text-td-ink sm:pt-20 sm:pb-36"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Two-Column Editorial Heading & Summary */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-16">
          <div>
            <h2
              id="services-hub-title"
              ref={headingRef}
              className="max-w-[17ch] text-[34px] font-normal leading-[1.06] tracking-[-0.04em] text-td-ink sm:text-[44px] lg:text-[clamp(48px,4.2vw,60px)]"
            >
              {SERVICES_HUB_COPY.heading}
            </h2>
          </div>
          <div>
            <p
              ref={copyRef}
              className="max-w-[490px] text-[17px] leading-[1.62] text-td-ink/66 lg:pb-1.5"
            >
              {SERVICES_HUB_COPY.description}
            </p>
          </div>
        </div>

        {/* Circuit Diagram Stage */}
        <div className="mt-14 sm:mt-20">
          {/* Desktop / Tablet Circuit Board (1000x380 viewBox, --u container units) */}
          <div className="[container-type:inline-size] max-md:hidden">
            <div style={{ "--u": "calc(100cqw / 1064)", padding: "calc(var(--u) * 32)" } as React.CSSProperties}>
              <div className="relative" style={{ aspectRatio: "1000 / 380" }}>
                <CircuitTraceSvg
                  viewBox="0 0 1000 380"
                  traces={DESKTOP_TRACES}
                  uid={uid}
                  revealed={revealed}
                  reducedMotion={reducedMotion}
                  activeBranch={hoveredBranch}
                />

                {/* 12 Peripheral Service Logo Cards */}
                <ul className="m-0 list-none p-0">
                  {SERVICE_NODES.map((node) => (
                    <ServiceNodeTile
                      key={node.id}
                      node={node}
                      pos={node.desktopPos}
                      tileU={64}
                      radiusU={19.2}
                      logoU={29}
                      revealed={revealed}
                      reducedMotion={reducedMotion}
                      isHighlighted={
                        hoveredBranch === node.branchIndex &&
                        activeServiceId === node.id
                      }
                      showLabel
                      onActivate={() =>
                        handleServiceActivate(node.id, node.branchIndex)
                      }
                      onClearHover={() => setHoveredBranch(null)}
                    />
                  ))}
                </ul>

                <CenterHubNode
                  revealed={revealed}
                  reducedMotion={reducedMotion}
                  boxU={104}
                  logoU={58}
                  pins={DESKTOP_HUB_PINS}
                  activeBranch={hoveredBranch}
                />
              </div>
            </div>
          </div>

          {/* Mobile Vertical Circuit Board (< 768px) + Interactive Service Caption */}
          <div className="mx-auto max-w-[340px] sm:max-w-[380px] md:hidden">
            <div
              className="[container-type:inline-size]"
              style={{ "--u": "calc(100cqw / 312)", padding: "calc(var(--u) * 24)" } as React.CSSProperties}
            >
              <div className="relative" style={{ aspectRatio: "264 / 608" }}>
                <CircuitTraceSvg
                  viewBox="0 0 264 608"
                  traces={MOBILE_TRACES}
                  uid={uid}
                  revealed={revealed}
                  reducedMotion={reducedMotion}
                  activeBranch={activeService.branchIndex}
                />

                <ul className="m-0 list-none p-0">
                  {SERVICE_NODES.map((node) => (
                    <ServiceNodeTile
                      key={node.id}
                      node={node}
                      pos={node.mobilePos}
                      tileU={48}
                      radiusU={14.4}
                      logoU={22}
                      revealed={revealed}
                      reducedMotion={reducedMotion}
                      isHighlighted={activeServiceId === node.id}
                      showLabel={false}
                      onActivate={() =>
                        handleServiceActivate(node.id, node.branchIndex)
                      }
                    />
                  ))}
                </ul>

                <CenterHubNode
                  revealed={revealed}
                  reducedMotion={reducedMotion}
                  boxU={88}
                  logoU={50}
                  pins={MOBILE_HUB_PINS}
                  activeBranch={activeService.branchIndex}
                />
              </div>
            </div>

            {/* Active Mobile Service Readout Card (shows name & description on tap without cluttering circuit diagram) */}
            <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-td-ink/12 bg-td-panel/90 px-4 py-3 text-left shadow-[var(--td-card-shadow)]">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-td-cyan/30 bg-td-bg p-1.5">
                  <ServiceLogoMark id={activeService.id} className="size-full" />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-td-ink">
                    {activeService.name}
                  </p>
                  <p className="truncate text-[12px] text-td-ink/64">
                    {activeService.tagline}
                  </p>
                </div>
              </div>
              <Link
                href={`/services/${SERVICE_HUB_NODE_SLUGS[activeService.id]}`}
                className="shrink-0 text-[12px] font-medium text-td-cyan hover:text-td-aqua"
              >
                Details &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Interactive Caption Bar (subtle selected service tagline above CTA) */}
        <p className="mt-8 hidden text-center text-[13px] text-td-ink/60 md:block">
          <span className="font-medium text-td-cyan">
            {activeService.name}
          </span>{" "}
          — {activeService.tagline}{" "}
          <Link
            href={`/services/${SERVICE_HUB_NODE_SLUGS[activeService.id]}`}
            className="ml-1.5 font-medium text-td-aqua underline underline-offset-4 transition-colors hover:text-td-cyan"
          >
            View service details &rarr;
          </Link>
        </p>

        {/* Bottom Primary & Services Directory CTA Pills */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-3.5">
          <Link
            href="/contact"
            className="group relative inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-td-ink px-6 text-[15px] leading-none font-medium whitespace-nowrap text-td-btn-ink shadow-[0_14px_34px_rgba(3,7,18,0.28)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(var(--td-cyan-rgb),0.28)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan sm:w-auto"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-td-cyan via-td-aqua to-td-cyan opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
            />
            <span className="relative z-10 flex items-center gap-2 transition-colors group-hover:text-td-btn-ink">
              <span>{SERVICES_HUB_COPY.ctaLabel}</span>
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </span>
          </Link>

          <Link
            href="/services"
            className="inline-flex h-12 w-full shrink-0 items-center justify-center rounded-full border border-td-ink/14 bg-td-panel px-5 text-[14.5px] font-medium whitespace-nowrap text-td-ink/86 transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-cyan sm:w-auto"
          >
            Explore All 10 Services
          </Link>
        </div>
      </div>
    </section>
  );
}
