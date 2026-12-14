"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FEATURE_ITEMS, FEATURE_SHOWCASE_COPY } from "@/lib/features";
import { FeatureWindowCard } from "@/components/FeatureShowcaseWindows";
import { setupSplitHeadingReveal } from "@/lib/splitReveal";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

export function FeatureShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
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
      start: "top 82%",
      stagger: 0.04,
    });
  }, [reducedMotion, isDesktop]);

  // Desktop 3D tilted rotating deck scrubbed smoothly across scroll progress
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !isDesktop || reducedMotion) return;

    const totalSteps = FEATURE_ITEMS.length - 1; // 3 transitions across 4 cards

    const updateCards = (progress: number) => {
      const continuous = Math.max(0, Math.min(totalSteps, progress * totalSteps));
      const nearest = Math.round(continuous);
      setActiveIndex((prev) => (prev === nearest ? prev : nearest));

      cardRefs.current.forEach((node, idx) => {
        if (!node) return;
        const offset = idx - continuous;
        const absOffset = Math.abs(offset);

        // Centered active card with crisp air gap to 3D tilted adjacent cards
        const translateY = offset * 314;
        const scale = Math.max(0.74, 1 - absOffset * 0.16);
        const rotateX = Math.max(-62, Math.min(62, -offset * 58));
        const opacity = Math.max(0, 1 - absOffset * 0.44);
        const zIndex = 30 - Math.round(absOffset * 10);

        node.style.transform = `translate3d(0, ${translateY.toFixed(
          2
        )}px, 0) scale(${scale.toFixed(4)}) rotateX(${rotateX.toFixed(2)}deg)`;
        node.style.opacity = opacity.toFixed(3);
        node.style.zIndex = String(zIndex);
        node.style.pointerEvents = absOffset < 0.45 ? "auto" : "none";
      });
    };

    updateCards(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        onUpdate: (self) => updateCards(self.progress),
      });
    }, section);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [isDesktop, reducedMotion]);

  const handleTabSelect = (index: number) => {
    if (!isDesktop || reducedMotion) {
      setActiveIndex(index);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;
    const totalScrollable = Math.max(
      1,
      section.offsetHeight - window.innerHeight
    );
    const targetProgress = index / (FEATURE_ITEMS.length - 1);
    const targetY = section.offsetTop + totalScrollable * targetProgress;
    scrollTo(targetY);
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="features-heading"
      className={
        isDesktop && !reducedMotion
          ? "relative scroll-mt-20 bg-td-bg text-td-ink lg:h-[340svh]"
          : "relative scroll-mt-20 bg-td-bg py-20 text-td-ink lg:py-28"
      }
    >
      {/* Desktop Sticky 2-Column Showcase */}
      {isDesktop ? (
        <div
          key="desktop-features"
          className={
            reducedMotion
              ? "mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-12 px-8 lg:flex-row lg:px-12"
              : "sticky top-0 flex h-[100svh] min-h-[580px] w-full items-center overflow-hidden xl:min-h-[680px]"
          }
        >
          <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-10 px-8 lg:px-12 xl:gap-16">
            {/* Left Column: Heading + 4 Interactive Numbered Steps */}
            <div className="w-full shrink-0 lg:w-[43%] lg:max-w-[540px]">
              <h2
                id="features-heading"
                ref={headingRef}
                className="text-[40px] font-normal leading-[1.06] tracking-[-0.04em] text-td-ink xl:text-[60px]"
              >
                {FEATURE_SHOWCASE_COPY.heading}
              </h2>

              <div className="mt-7 flex flex-col xl:mt-10">
                {FEATURE_ITEMS.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleTabSelect(idx)}
                      aria-expanded={active}
                      className="group w-full cursor-pointer text-left focus-visible:outline-none"
                    >
                      <div className="flex items-start gap-5 py-3.5 transition-colors duration-200">
                        <span
                          className={`mt-1 w-4 shrink-0 text-[13px] font-medium tabular-nums transition-colors duration-200 ${
                            active
                              ? "text-td-aqua"
                              : "text-td-ink/35 group-hover:text-td-ink/62"
                          }`}
                        >
                          {item.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3
                            className={`text-[18.5px] tracking-[-0.02em] transition-colors duration-200 xl:text-[20px] ${
                              active
                                ? "font-medium text-td-ink"
                                : "font-normal text-td-ink/42 group-hover:text-td-ink/74"
                            }`}
                          >
                            {item.title}
                          </h3>

                          <AnimatePresence initial={false}>
                            {active && (
                              <motion.div
                                initial={
                                  reducedMotion
                                    ? false
                                    : { height: 0, opacity: 0 }
                                }
                                animate={{ height: "auto", opacity: 1 }}
                                exit={
                                  reducedMotion
                                    ? undefined
                                    : { height: 0, opacity: 0 }
                                }
                                transition={{
                                  duration: reducedMotion ? 0 : 0.3,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="overflow-hidden"
                              >
                                <p className="pt-2.5 pr-4 text-[14.5px] font-normal leading-[1.6] text-td-ink/66">
                                  {item.description}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: 3D Tilted Window Stack (Static switcher if reduced motion) */}
            <div className="relative flex w-full items-center justify-center lg:w-[53%] lg:max-w-[640px]">
              {reducedMotion ? (
                <div className="h-[396px] w-full">
                  <FeatureWindowCard
                    index={activeIndex}
                    windowTitle={FEATURE_ITEMS[activeIndex].windowTitle}
                  />
                </div>
              ) : (
                <div
                  className="relative flex h-[540px] w-full items-center justify-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_86%,transparent_100%)] xl:h-[660px]"
                  style={{ perspective: "1200px" }}
                >
                  {FEATURE_ITEMS.map((item, idx) => (
                    <div
                      key={item.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className="absolute h-[396px] w-full will-change-transform"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <FeatureWindowCard
                        index={idx}
                        windowTitle={item.windowTitle}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Mobile & Tablet Responsive Stacked Showcase */
        <div key="mobile-features" className="mx-auto max-w-[680px] px-5 sm:px-8">
          <h2
            id="features-heading"
            ref={headingRef}
            className="text-[30px] font-normal leading-[1.08] tracking-[-0.035em] text-td-ink sm:text-[42px]"
          >
            {FEATURE_SHOWCASE_COPY.heading}
          </h2>

          <div className="mt-8 flex flex-col gap-10 sm:mt-10 sm:gap-12">
            {FEATURE_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="min-h-0 w-full sm:min-h-[340px]">
                  <FeatureWindowCard
                    index={idx}
                    windowTitle={item.windowTitle}
                  />
                </div>
                <div className="mt-5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[12.5px] font-medium tabular-nums text-td-aqua">
                      {item.number}
                    </span>
                    <h3 className="text-[20px] font-medium tracking-[-0.02em] text-td-ink">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-td-ink/66">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
