"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { HERO_COPY } from "@/lib/hero";
import { HeroCanvas } from "@/components/HeroCanvas";
import { LaptopShowcase } from "@/components/LaptopShowcase";
import { setupSplitHeadingReveal } from "@/lib/splitReveal";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const copyBlockRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const progressRef = useRef<number>(0);

  const reducedMotion = useReducedMotionPreference();
  const { scrollTo } = useSmoothScroll();

  // Subtle magnetic cursor attraction for the hero CTA button
  const magnetX = useMotionValue(0);
  const magnetY = useMotionValue(0);
  const smoothX = useSpring(magnetX, { stiffness: 260, damping: 22, mass: 0.4 });
  const smoothY = useSpring(magnetY, { stiffness: 260, damping: 22, mass: 0.4 });

  // Word-by-word masked reveal that cleanly reverts on completion & viewport resize
  useEffect(() => {
    return setupSplitHeadingReveal({
      heading: headingRef.current,
      reducedMotion,
      useScrollTrigger: false,
      duration: 0.85,
      stagger: 0.036,
    });
  }, [reducedMotion]);

  // GSAP ScrollTrigger scrub: smoothly lifts & opens laptop while receding hero text
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    if (!sectionEl || !stageEl) return;

    const applyProgress = (raw: number) => {
      const p = Math.max(0, Math.min(1, raw));
      progressRef.current = p;

      // Copy fades away cleanly over initial 28% scroll
      const copyFade = Math.max(0, 1 - p / 0.28);
      const copyLift = -(p / 0.28) * 34;

      // Laptop lifts & opens smoothly across 0.04..0.68 scroll range
      const liftRaw = Math.max(0, Math.min(1, (p - 0.02) / 0.6));
      const openRaw = Math.max(0, Math.min(1, (p - 0.08) / 0.56));
      const lidLift = 1 - Math.pow(1 - liftRaw, 3);
      const lidOpen = 1 - Math.pow(1 - openRaw, 2.4);

      // Oversized Techno Dorbit background wordmark rises cleanly above the lid
      const wordOpacity = Math.max(0, Math.min(1, (p - 0.12) / 0.36));

      // Display wakes cleanly from sleek asleep lid at y=0 into full workspace UI
      const lidWake = Math.max(0, Math.min(1, (p - 0.04) / 0.32));

      stageEl.style.setProperty("--copy-opacity", copyFade.toFixed(4));
      stageEl.style.setProperty("--copy-y", `${copyLift.toFixed(2)}px`);
      stageEl.style.setProperty("--lid-lift", lidLift.toFixed(4));
      stageEl.style.setProperty("--lid-open", lidOpen.toFixed(4));
      stageEl.style.setProperty("--lid-wake", lidWake.toFixed(4));
      stageEl.style.setProperty("--word-opacity", wordOpacity.toFixed(4));
      stageEl.dataset.heroInteractive = copyFade > 0.15 ? "true" : "false";
    };

    if (reducedMotion) {
      applyProgress(1);
      return;
    }

    applyProgress(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => applyProgress(self.progress),
      });
    }, sectionEl);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleCtaPointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const node = ctaRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    magnetX.set(((event.clientX - rect.left) / rect.width - 0.5) * 10);
    magnetY.set(((event.clientY - rect.top) / rect.height - 0.5) * 8);
  };

  const handleCtaPointerLeave = () => {
    magnetX.set(0);
    magnetY.set(0);
  };

  const handleOpenLaptopCta = () => {
    const el = sectionRef.current;
    if (!el) return;
    // Scroll cleanly down to the open laptop display inside Section 2
    const targetY =
      el.offsetTop + Math.max(0, el.offsetHeight - window.innerHeight) * 0.85;
    scrollTo(targetY);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className={
        reducedMotion
          ? "relative bg-td-bg pt-28 pb-20 text-td-ink"
          : "relative h-[220svh] bg-td-bg text-td-ink"
      }
    >
      <div
        ref={stageRef}
        data-hero-interactive="true"
        className={
          reducedMotion
            ? "group/hero relative mx-auto flex flex-col items-center px-5 text-center"
            : "group/hero sticky top-0 flex h-[100svh] min-h-[580px] w-full flex-col justify-between overflow-hidden px-5 pt-20 pb-4 text-center sm:px-6 sm:pt-24 xl:pt-28"
        }
      >
        <HeroCanvas progressRef={progressRef} reducedMotion={reducedMotion} />

        {/* Soft floor vignette ensuring lower keyboard silhouette blends cleanly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[28svh] bg-gradient-to-t from-td-bg via-td-bg/82 to-transparent"
        />

        {/* Hero Copy Block (Fades upward cleanly as scroll opens laptop) */}
        <div
          ref={copyBlockRef}
          className="pointer-events-none relative z-30 mx-auto flex max-w-[920px] flex-col items-center pt-[6svh] group-data-[hero-interactive=true]/hero:pointer-events-auto sm:pt-[7.5svh] xl:pt-[11.5svh]"
          style={
            reducedMotion
              ? undefined
              : {
                  opacity: "var(--copy-opacity, 1)",
                  transform: "translate3d(0, var(--copy-y, 0px), 0)",
                }
          }
        >
          <span className="mb-3.5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-td-ink/14 bg-td-bg/75 px-3 py-1 text-[9.5px] font-medium uppercase tracking-[0.07em] text-td-cyan backdrop-blur-md sm:mb-4 sm:gap-2 sm:px-3.5 sm:text-[11.5px] sm:tracking-[0.14em] xl:mb-5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-td-aqua" aria-hidden="true" />
            <span className="whitespace-nowrap">{HERO_COPY.eyebrow}</span>
          </span>

          <h1
            id="hero-heading"
            ref={headingRef}
            className="max-w-[860px] text-balance text-[32px] font-normal leading-[1.08] tracking-[-0.035em] text-td-ink sm:text-[42px] lg:text-[46px] xl:text-[54px]"
          >
            {HERO_COPY.headline}
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.72,
              delay: reducedMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 max-w-[660px] text-[14.5px] font-normal leading-[1.6] text-pretty text-td-ink/82 sm:mt-4 sm:text-[15.5px] xl:mt-6"
          >
            {HERO_COPY.subheadline}
          </motion.p>

          {/* Primary Contrast Pill CTA with Animated Sweep + Magnetic Micro-Interaction */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.72,
              delay: reducedMotion ? 0 : 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 sm:mt-6 xl:mt-8"
          >
            <motion.button
              ref={ctaRef}
              type="button"
              onClick={handleOpenLaptopCta}
              onPointerMove={handleCtaPointerMove}
              onPointerLeave={handleCtaPointerLeave}
              style={reducedMotion ? undefined : { x: smoothX, y: smoothY }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              className="group relative inline-flex h-[48px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-td-ink px-6 text-[15px] font-medium tracking-[-0.01em] text-td-btn-ink shadow-[0_14px_34px_rgba(3,7,18,0.28)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(var(--td-cyan-rgb),0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan"
            >
              {/* Animated Accent fill sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-td-cyan via-td-aqua to-td-cyan opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
              />
              <span className="relative z-10 flex items-center gap-2.5 transition-colors duration-250 group-hover:text-td-btn-ink">
                <span>{HERO_COPY.ctaLabel}</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </motion.button>
          </motion.div>

          {/* Scroll Cue (in normal flow below CTA so short laptops never overlap buttons) */}
          {!reducedMotion && (
            <div className="pointer-events-none mt-4 flex items-center justify-center gap-2 text-[13px] font-normal tracking-[-0.01em] text-td-ink/78 sm:mt-5 xl:mt-6">
              <span>{HERO_COPY.scrollCuePrefix}</span>
              <motion.span
                animate={{ y: [0, 3.5, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
              >
                <ArrowDown className="h-3.5 w-3.5 text-td-cyan" strokeWidth={1.75} />
              </motion.span>
              <span>{HERO_COPY.scrollCueSuffix}</span>
            </div>
          )}
        </div>

        {/* Centered Laptop Stage Overlay */}
        <div
          className={
            reducedMotion
              ? "relative z-20 w-full"
              : "pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 pt-24 sm:pt-28 xl:pt-36"
          }
        >
          <LaptopShowcase reducedMotion={reducedMotion} />
        </div>
      </div>
    </section>
  );
}
