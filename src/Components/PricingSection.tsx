"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import {
  PRICING_COPY,
  PRICING_PLANS,
  type PricingPlan,
} from "@/lib/pricing";
import { PricingAuroraCanvas } from "@/components/PricingAuroraCanvas";
import { setupSplitHeadingReveal } from "@/lib/splitReveal";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

function PricingTiltCard({
  plan,
  index,
  billYearly,
  reducedMotion,
  onSelectHref,
}: {
  plan: PricingPlan;
  index: number;
  billYearly: boolean;
  reducedMotion: boolean;
  onSelectHref: (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    const tiltX = (0.5 - py) * 6;
    const tiltY = (px - 0.5) * 6;

    node.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    node.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
    node.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    node.style.setProperty("--glare", "1");
  };

  const handlePointerLeave = () => {
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--glare", "0");
  };

  const rate = billYearly ? plan.yearlyMonthlyRate : plan.monthlyRate;
  const caption = billYearly ? plan.yearlyCaption : plan.monthlyCaption;

  return (
    <motion.div
      data-plan-id={plan.id}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reducedMotion ? 0 : 0.52,
        delay: reducedMotion ? 0 : index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <div className="h-full [perspective:1100px]">
        <div
          ref={cardRef}
          data-tilt-card={plan.id}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className={`relative grid h-full content-start gap-8 overflow-hidden rounded-[28px] border p-7 transition-transform duration-300 ease-out will-change-transform sm:p-8 sm:max-lg:grid-cols-2 sm:max-lg:gap-10 [transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] ${
            plan.featured
              ? "border-[#00D9FF]/30 bg-[#070B13] text-[#F4F8FF] shadow-[0_24px_80px_-24px_rgba(0,217,255,0.28)]"
              : "border-[#F4F8FF]/[0.08] bg-[#0B1220] text-[#F4F8FF]"
          }`}
        >
          {plan.featured && <PricingAuroraCanvas reducedMotion={reducedMotion} />}

          {/* Top luminous rim highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/70 to-transparent"
          />

          <div className="relative">
            <div className="flex h-7 items-center justify-between gap-2">
              <h3 className="text-xl font-medium tracking-[-0.02em] text-[#F4F8FF]">
                {plan.name}
              </h3>
              {plan.badge && (
                <span className="inline-flex h-7 items-center gap-2 rounded-full border border-[#F4F8FF]/12 bg-[#F4F8FF]/10 px-3 text-xs leading-none font-medium text-[#F4F8FF] backdrop-blur-sm">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-[#00E6B8] shadow-[0_0_8px_rgba(0,230,184,0.9)]"
                  />
                  {plan.badge}
                </span>
              )}
            </div>

            <p className="mt-2 text-[15px] leading-relaxed text-[#F4F8FF]/62 lg:min-h-12">
              {plan.description}
            </p>

            <p className="mt-8 flex items-end gap-2.5">
              <span className="text-[3.125rem] leading-none font-normal tracking-[-0.04em] text-[#F4F8FF] sm:text-[3.25rem]">
                <span className="relative -my-1 inline-flex overflow-hidden py-1">
                  <span className="sr-only">{rate}</span>
                  {reducedMotion ? (
                    <span
                      aria-hidden="true"
                      data-plan-price={plan.id}
                      className="inline-block tabular-nums"
                    >
                      {rate}
                    </span>
                  ) : (
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={rate}
                        aria-hidden="true"
                        data-plan-price={plan.id}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{
                          duration: 0.24,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-block tabular-nums"
                      >
                        {rate}
                      </motion.span>
                    </AnimatePresence>
                  )}
                </span>
              </span>
              <span className="pb-1 text-sm leading-[1.25] whitespace-pre-line text-[#F4F8FF]/62">
                {caption}
              </span>
            </p>

            <a
              href={plan.ctaHref}
              onClick={(e) => onSelectHref(e, plan.ctaHref)}
              className={`group mt-8 flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full px-6 text-[15px] leading-none font-medium whitespace-nowrap transition-[background-color,transform,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF] active:scale-[0.98] ${
                plan.featured
                  ? "bg-[#FFFFFF] text-[#070B13] hover:bg-[#FFFFFF]/88 hover:shadow-[0_10px_28px_-10px_rgba(0,217,255,0.45)]"
                  : "bg-[#F4F8FF] text-[#070B13] hover:bg-[#F4F8FF]/85"
              }`}
            >
              <span>{plan.ctaLabel}</span>
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.65}
                aria-hidden="true"
              />
            </a>
          </div>

          <ul className="relative flex flex-col gap-3 text-[15px] leading-snug text-[#F4F8FF]/88 sm:max-lg:pt-1">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-[#00E6B8]"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* Interactive radial cursor glare */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 [background:radial-gradient(360px_circle_at_var(--glare-x,50%)_var(--glare-y,50%),rgba(0,217,255,0.13),transparent_62%)]"
            style={{ opacity: "var(--glare, 0)" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function PricingSection() {
  const [billYearly, setBillYearly] = useState(true);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotionPreference();

  // Masked typography entrance reveal that cleanly reverts on completion & viewport resize
  useEffect(() => {
    return setupSplitHeadingReveal({
      heading: headingRef.current,
      description: copyRef.current,
      reducedMotion,
      start: "top 86%",
      stagger: 0.038,
      descY: 18,
      descDuration: 0.72,
      descDelay: 0.14,
    });
  }, [reducedMotion]);

  const handleSelectHref = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (target) {
      event.preventDefault();
      scrollTo(href);
    }
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="relative scroll-mt-24 overflow-hidden bg-[#070B13] pt-12 pb-24 text-[#F4F8FF] sm:pt-16 sm:pb-32"
    >
      {/* Subtle ambient glow matching site surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 h-[520px] bg-[radial-gradient(ellipse_60%_45%_at_50%_20%,rgba(23,107,255,0.08),rgba(0,217,255,0.04)_45%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Asymmetric Two-Column Editorial Header */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-16">
          <div>
            <h2
              id="pricing-title"
              ref={headingRef}
              className="max-w-[17ch] text-balance text-[clamp(2.125rem,4.2vw,3.75rem)] leading-[1.06] font-normal tracking-[-0.04em] text-[#F4F8FF]"
            >
              {PRICING_COPY.heading}
            </h2>
          </div>

          <div>
            <p
              ref={copyRef}
              className="max-w-[440px] text-[17px] leading-relaxed text-pretty text-[#F4F8FF]/62 lg:pb-1.5"
            >
              {PRICING_COPY.subtitle}
            </p>
          </div>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="mt-10 flex items-center gap-3.5">
          <button
            type="button"
            role="switch"
            aria-checked={billYearly}
            aria-label={PRICING_COPY.toggleLabel}
            onClick={() => setBillYearly((prev) => !prev)}
            className="group relative h-6 w-10 shrink-0 cursor-pointer rounded-full bg-[#F4F8FF]/18 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF] aria-checked:bg-[#00E6B8]"
          >
            <span className="pointer-events-none absolute top-0.5 left-0.5 size-5 rounded-full bg-[#F4F8FF] shadow-[0_1px_2px_rgba(3,7,18,0.35)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-aria-checked:translate-x-4" />
          </button>

          <button
            type="button"
            onClick={() => setBillYearly((prev) => !prev)}
            className="cursor-pointer text-[15px] text-[#F4F8FF]/88 transition-colors hover:text-[#F4F8FF]"
          >
            {PRICING_COPY.toggleLabel}
          </button>

          <span
            className={`flex h-6 items-center rounded-full px-2.5 text-xs leading-none font-medium transition-colors duration-200 ${
              billYearly
                ? "border border-[#00E6B8]/30 bg-[#00E6B8]/12 text-[#00E6B8]"
                : "border border-[#F4F8FF]/10 bg-[#F4F8FF]/[0.05] text-[#F4F8FF]/50"
            }`}
          >
            {PRICING_COPY.savingsBadge}
          </span>
        </div>

        {/* 3-Card Engagement Grid */}
        <div className="mt-8 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {PRICING_PLANS.map((plan, index) => (
            <PricingTiltCard
              key={plan.id}
              plan={plan}
              index={index}
              billYearly={billYearly}
              reducedMotion={reducedMotion}
              onSelectHref={handleSelectHref}
            />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-[#F4F8FF]/52">
          {PRICING_COPY.footnote}
        </p>
      </div>
    </section>
  );
}
