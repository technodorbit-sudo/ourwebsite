"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HOW_IT_WORKS_COPY,
  LAYER_INDEX_NODES,
  PROCESS_STEPS,
} from "@/lib/howItWorks";
import { setupSplitHeadingReveal } from "@/lib/splitReveal";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_STEP_SCROLL_TARGETS = [0.06, 0.48, 0.88] as const;

function layerCardSurfaceClass(isActive: boolean) {
  return `absolute inset-0 rounded-[26px] border bg-td-panel/94 p-5 backdrop-blur-md transition-[border-color,box-shadow] duration-700 sm:rounded-[30px] sm:p-6 ${
    isActive
      ? "border-td-cyan/60 shadow-[0_0_72px_-16px_rgba(var(--td-cyan-rgb),0.55),inset_0_1px_0_rgba(244,248,255,0.12)]"
      : "border-td-ink/12 shadow-[var(--td-card-shadow),inset_0_1px_0_rgba(244,248,255,0.06)]"
  }`;
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stackRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const [activeStep, setActiveStep] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  const reducedMotion = useReducedMotionPreference();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  // Masked typography reveal that cleanly reverts on completion & viewport resize
  useEffect(() => {
    return setupSplitHeadingReveal({
      heading: headingRef.current,
      reducedMotion,
      start: "top 84%",
      stagger: 0.04,
    });
  }, [reducedMotion, isDesktop]);

  // Desktop scroll-linked isometric Z-layer expansion (--lift) & Z-rotation (--turn)
  useEffect(() => {
    const section = sectionRef.current;
    const stack = stackRef.current;
    if (!section || !stack) return;

    if (!isDesktop || reducedMotion) {
      stack.style.setProperty("--lift", "1.000");
      stack.style.setProperty("--turn", "0.500");
      setActiveStep(0);
      return;
    }

    const applyProgress = (raw: number) => {
      const p = Math.max(0, Math.min(1, raw));
      // Smoothly expand layers vertically across initial 50% scroll, then hold full separation
      const liftLinear = Math.min(1, p / 0.48);
      const lift = 1 - Math.pow(1 - liftLinear, 2.1);

      stack.style.setProperty("--lift", lift.toFixed(3));
      stack.style.setProperty("--turn", p.toFixed(3));

      const nextIdx = p < 0.3 ? 0 : p < 0.68 ? 1 : 2;
      setActiveStep((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    applyProgress(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
        onUpdate: (self) => applyProgress(self.progress),
      });
    }, section);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [isDesktop, reducedMotion]);

  const handleStepSelect = (index: number) => {
    if (!isDesktop || reducedMotion) {
      setActiveStep(index);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const frac = DESKTOP_STEP_SCROLL_TARGETS[index] ?? 0;
    scrollTo(section.offsetTop + scrollable * frac);
  };

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      aria-labelledby="steps-title"
      className={
        isDesktop && !reducedMotion
          ? "relative scroll-mt-20 bg-td-bg text-td-ink lg:h-[250svh]"
          : "relative scroll-mt-20 bg-td-bg pt-20 pb-16 text-td-ink sm:py-24 lg:py-28"
      }
    >
      <div
        key={isDesktop ? "desktop-steps" : "mobile-steps"}
        className={
          isDesktop && !reducedMotion
            ? "sticky top-0 flex h-[100svh] min-h-[580px] items-center overflow-hidden pt-6 xl:min-h-[640px]"
            : "flex items-center"
        }
      >
        <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
          {/* Left Column: Isometric 3-Layer Stack */}
          <div className="relative h-[350px] w-full [perspective:2000px] sm:h-[500px] lg:h-[620px]">
            <div
              ref={stackRef}
              className="absolute top-[65%] left-1/2 h-[215px] w-[285px] [--layer-step:112px] [transform-style:preserve-3d] sm:top-[62%] sm:h-[280px] sm:w-[390px] sm:[--layer-step:146px] lg:h-[310px] lg:w-[440px] lg:[--layer-step:162px]"
              style={{
                transform:
                  "translate(-50%, -50%) rotateX(58deg) rotateZ(calc(-42deg + var(--turn, 0.5) * 14deg))",
              }}
            >
              {/* Layer 1 (Bottom Plate): Scope & brand system */}
              <div
                className={layerCardSurfaceClass(activeStep === 0)}
                style={{
                  transform: "translateZ(calc(var(--lift, 1) * 0px))",
                }}
              >
                <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                  {Array.from({ length: 8 }).map((_, cellIdx) => {
                    const highlighted = cellIdx === 1 || cellIdx === 6;
                    return (
                      <span
                        key={cellIdx}
                        className={`h-11 rounded-xl sm:h-14 ${
                          highlighted
                            ? "bg-gradient-to-br from-td-cyan/32 to-td-aqua/26 ring-1 ring-td-cyan/30"
                            : "bg-td-ink/[0.08]"
                        }`}
                      />
                    );
                  })}
                </div>
                <span className="absolute bottom-4 left-5 text-[13px] font-medium tracking-[-0.01em] text-td-ink/92 sm:bottom-5 sm:left-6 sm:text-[14px]">
                  {PROCESS_STEPS[0].layerLabel}
                </span>
              </div>

              {/* Layer 2 (Middle Plate): Engineered core */}
              <div
                className={layerCardSurfaceClass(activeStep === 1)}
                style={{
                  transform:
                    "translateZ(calc(var(--lift, 1) * var(--layer-step, 146px)))",
                }}
              >
                <div className="relative h-[62%]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-28"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, rgba(var(--td-cyan-rgb),0.5) 1px, transparent 1.6px)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                  {LAYER_INDEX_NODES.map((node, nIdx) => (
                    <span
                      key={nIdx}
                      aria-hidden="true"
                      className="absolute h-2 w-2 rounded-full"
                      style={{
                        left: node.left,
                        top: node.top,
                        backgroundColor: node.tint,
                        boxShadow: `0 0 14px 2px ${node.tint}`,
                      }}
                    />
                  ))}
                </div>
                <span className="absolute bottom-4 left-5 text-[13px] font-medium tracking-[-0.01em] text-td-ink/92 sm:bottom-5 sm:left-6 sm:text-[14px]">
                  {PROCESS_STEPS[1].layerLabel}
                </span>
              </div>

              {/* Layer 3 (Top Plate): Live digital scale */}
              <div
                className={layerCardSurfaceClass(activeStep === 2)}
                style={{
                  transform:
                    "translateZ(calc(var(--lift, 1) * var(--layer-step, 146px) * 2))",
                }}
              >
                <div className="flex flex-col gap-2.5 sm:gap-3">
                  <span className="h-3 w-2/5 rounded-full bg-gradient-to-r from-td-cyan/85 to-td-aqua/80" />
                  <span className="h-2.5 w-full rounded-full bg-td-ink/12" />
                  <span className="h-2.5 w-11/12 rounded-full bg-td-ink/12" />
                  <span className="h-2.5 w-4/5 rounded-full bg-td-ink/12" />
                  <span className="h-2.5 w-full rounded-full bg-td-ink/12" />
                  <span className="h-2.5 w-3/5 rounded-full bg-td-ink/12" />
                </div>
                <span className="absolute bottom-4 left-5 text-[13px] font-medium tracking-[-0.01em] text-td-ink/92 sm:bottom-5 sm:left-6 sm:text-[14px]">
                  {PROCESS_STEPS[2].layerLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Heading + 3 Numbered Interactive Process Steps */}
          <div>
            <h2
              id="steps-title"
              ref={headingRef}
              className="max-w-[15ch] text-[34px] font-normal leading-[1.06] tracking-[-0.04em] text-td-ink sm:text-[44px] lg:text-[clamp(48px,4.15vw,60px)]"
            >
              {HOW_IT_WORKS_COPY.heading}
            </h2>

            <ol className="mt-10 flex flex-col gap-7 sm:mt-12">
              {PROCESS_STEPS.map((step, idx) => {
                const active = activeStep === idx;
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => handleStepSelect(idx)}
                      aria-current={active ? "step" : undefined}
                      className={`group flex w-full cursor-pointer gap-5 text-left transition-opacity duration-500 focus-visible:outline-none ${
                        active ? "opacity-100" : "opacity-42 hover:opacity-75"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[14px] font-medium tabular-nums transition-colors duration-500 ${
                          active
                            ? "bg-gradient-to-br from-td-cyan to-td-aqua text-td-btn-ink shadow-[0_0_24px_rgba(var(--td-cyan-rgb),0.45)]"
                            : "bg-td-navy text-td-ink/78 ring-1 ring-td-ink/12"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div>
                        <h3 className="text-[19px] leading-9 font-medium tracking-[-0.02em] text-td-ink sm:text-[20px]">
                          {step.title}
                        </h3>
                        <p className="mt-1 max-w-[40ch] text-[15px] leading-[1.6] text-td-ink/68">
                          {step.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
