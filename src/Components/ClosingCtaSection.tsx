"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Phone } from "lucide-react";
import { CLOSING_CTA_COPY } from "@/lib/closing";
import { HeroCanvas } from "@/components/HeroCanvas";
import { LaptopShowcase } from "@/components/LaptopShowcase";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function ClosingCtaSection() {
  const outerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(1);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const outerEl = outerRef.current;
    const stageEl = stageRef.current;
    if (!outerEl || !stageEl) return;

    const applyProgress = (raw: number) => {
      const p = clamp01(raw);
      // Mirror HeroCanvas glow intensity cleanly: brighter while laptop peeks, calmer when headline lands
      progressRef.current = 1 - p * 0.72;

      const closeEase = smoothstep(0.08, 0.72, p);
      const copyEase = smoothstep(0.32, 0.76, p);

      const lidOpen = 1 - closeEase;
      const lidLift = 1 - closeEase * 0.72;
      const lidWake = clamp01(1 - closeEase * 1.45);
      const wordOpacity = clamp01(1 - closeEase * 1.45);
      const copyY = (1 - copyEase) * 28;

      stageEl.style.setProperty("--lid-open", lidOpen.toFixed(4));
      stageEl.style.setProperty("--lid-lift", lidLift.toFixed(4));
      stageEl.style.setProperty("--lid-wake", lidWake.toFixed(4));
      stageEl.style.setProperty("--word-opacity", wordOpacity.toFixed(4));
      stageEl.style.setProperty("--cta-copy-opacity", copyEase.toFixed(4));
      stageEl.style.setProperty("--cta-copy-y", `${copyY.toFixed(2)}px`);
      stageEl.dataset.ctaVisible = copyEase > 0.25 ? "true" : "false";
    };

    if (reducedMotion) {
      applyProgress(1);
      return;
    }

    applyProgress(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: outerEl,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => applyProgress(self.progress),
      });
    }, outerEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={outerRef}
      aria-labelledby="cta-title"
      className={
        reducedMotion
          ? "relative overflow-hidden bg-td-bg py-28 text-td-ink"
          : "relative h-[185svh] bg-td-bg text-td-ink"
      }
    >
      {/* Direct anchor at the resting bottom viewport where Closing CTA is centered */}
      <div
        id="contact"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[100svh]"
      />

      <div
        ref={stageRef}
        data-cta-visible={reducedMotion ? "true" : "false"}
        className={
          reducedMotion
            ? "relative mx-auto flex flex-col items-center px-5 py-14 text-center"
            : "group/closing sticky top-0 flex h-[100svh] min-h-[540px] w-full flex-col justify-end overflow-hidden px-5 pt-20 pb-4 text-center sm:px-6 sm:pt-24 xl:pt-28"
        }
      >
        <HeroCanvas progressRef={progressRef} reducedMotion={reducedMotion} />

        {/* Smooth top vignette so aurora merges seamlessly from the FAQ section above */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[34svh] bg-gradient-to-b from-td-bg via-td-bg/78 to-transparent"
        />

        {/* Smooth bottom vignette so aurora & chassis dissolve seamlessly into the Footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[36svh] bg-gradient-to-t from-td-bg via-td-bg/85 to-transparent"
        />

        {/* Photorealistic Techno Dorbit Laptop settling smoothly shut as CTA rises */}
        {!reducedMotion && (
          <div className="relative z-10 flex w-full justify-center pb-[1svh]">
            <LaptopShowcase reducedMotion={false} />
          </div>
        )}

        {/* Centered Closing CTA Headline + Actions */}
        <div
          className={
            reducedMotion
              ? "relative z-20 mx-auto flex max-w-[780px] flex-col items-center text-center"
              : "pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[100svh] min-h-[540px] flex-col items-center justify-center px-5 text-center group-data-[cta-visible=true]/closing:pointer-events-auto"
          }
          style={
            reducedMotion
              ? undefined
              : {
                  opacity: "var(--cta-copy-opacity, 0)",
                  transform: "translate3d(0, var(--cta-copy-y, 28px), 0)",
                }
          }
        >
          <h2
            id="cta-title"
            className="max-w-[16ch] text-balance text-[clamp(2.25rem,4.4vw,4.75rem)] leading-[1.08] font-normal tracking-[-0.04em] text-td-ink"
          >
            {CLOSING_CTA_COPY.heading}
          </h2>

          <p className="mt-5 max-w-[28rem] text-[15px] leading-relaxed text-pretty text-td-ink/84 sm:mt-6 sm:text-[16px] xl:mt-7">
            {CLOSING_CTA_COPY.subtitle}
          </p>

          <div className="mt-7 flex flex-col flex-wrap justify-center gap-3 sm:mt-8 sm:flex-row xl:mt-11">
            <a
              href={CLOSING_CTA_COPY.primaryHref}
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-td-ink px-6 text-[15px] leading-none font-medium whitespace-nowrap text-td-btn-ink shadow-[0_14px_34px_rgba(3,7,18,0.28)] transition-[background-color,transform] duration-200 hover:bg-td-ink/88 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-td-cyan active:scale-[0.98]"
            >
              <span>{CLOSING_CTA_COPY.primaryLabel}</span>
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>

            <a
              href={CLOSING_CTA_COPY.secondaryHref}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-td-ink/18 bg-td-ink/[0.08] px-6 text-[15px] leading-none font-medium whitespace-nowrap text-td-ink backdrop-blur-md transition-[background-color,border-color,transform] duration-200 hover:border-td-cyan/40 hover:bg-td-ink/[0.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-td-cyan active:scale-[0.98]"
            >
              <Phone className="size-4 text-td-aqua" strokeWidth={1.7} aria-hidden="true" />
              <span>{CLOSING_CTA_COPY.secondaryLabel}</span>
            </a>

            <a
              href={CLOSING_CTA_COPY.tertiaryHref}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-td-ink/18 bg-td-ink/[0.08] px-6 text-[15px] leading-none font-medium whitespace-nowrap text-td-ink backdrop-blur-md transition-[background-color,border-color,transform] duration-200 hover:border-td-cyan/40 hover:bg-td-ink/[0.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-td-cyan active:scale-[0.98]"
            >
              <Phone className="size-4 text-td-aqua" strokeWidth={1.7} aria-hidden="true" />
              <span>{CLOSING_CTA_COPY.tertiaryLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
