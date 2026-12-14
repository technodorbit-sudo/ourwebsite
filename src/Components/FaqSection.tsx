"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CornerDownRight } from "lucide-react";
import { FAQ_COPY, FAQ_ITEMS } from "@/lib/faq";
import { setupSplitHeadingReveal } from "@/lib/splitReveal";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

export function FaqSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);
  const panelId = useId();

  const reducedMotion = useReducedMotionPreference();
  const [activeIndex, setActiveIndex] = useState(0);
  const [inViewStarted, setInViewStarted] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const activeItem = FAQ_ITEMS[activeIndex] ?? FAQ_ITEMS[0];

  // Start initial typing animation once #faq enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInViewStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Typewriter character stream for the active answer
  useEffect(() => {
    const targetLen = activeItem.answer.length;
    if (reducedMotion || !inViewStarted) return;

    let frame = 0;
    let current = 0;
    let lastTick = performance.now();

    const step = (now: number) => {
      const elapsed = now - lastTick;
      if (elapsed >= 18) {
        const increment = Math.max(1, Math.floor((elapsed / 18) * 2));
        current = Math.min(targetLen, current + increment);
        lastTick = now;
        setCharCount(current);
      }
      if (current < targetLen) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [activeItem.answer, inViewStarted, reducedMotion]);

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
    });
  }, [reducedMotion]);

  const handleSelectQuestion = (idx: number) => {
    setInViewStarted(true);
    setActiveIndex(idx);
    if (!reducedMotion) {
      setCharCount(0);
    }
  };

  const visibleAnswer = reducedMotion
    ? activeItem.answer
    : inViewStarted
      ? activeItem.answer.slice(0, charCount)
      : "";

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby="faq-title"
      className="relative scroll-mt-24 overflow-hidden bg-td-bg pt-14 pb-16 text-td-ink sm:pt-18 sm:pb-24"
    >
      {/* Subtle radial backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 h-[480px]"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 68% 32%, rgba(var(--td-cyan-rgb), 0.08), rgba(var(--td-orbit-rgb), 0.05) 50%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 lg:px-12">
        {/* Left Column: Heading, Subtitle, Interactive Question List */}
        <div>
          <h2
            id="faq-title"
            ref={headingRef}
            className="text-balance text-[clamp(2.125rem,4.2vw,3.75rem)] leading-[1.06] font-normal tracking-[-0.04em] text-td-ink"
          >
            {FAQ_COPY.heading}
          </h2>

          <p
            ref={copyRef}
            className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-pretty text-td-ink/66"
          >
            {FAQ_COPY.subtitle}
          </p>

          <ul className="mt-9 flex flex-col gap-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <motion.li
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.45,
                    delay: reducedMotion ? 0 : idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <button
                    type="button"
                    data-faq-btn={item.id}
                    aria-pressed={isSelected}
                    aria-controls={panelId}
                    onClick={() => handleSelectQuestion(idx)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[22px] py-3.5 pr-4 pl-5 text-left text-[15px] leading-snug font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-td-cyan ${
                      isSelected
                        ? "bg-td-ink text-td-btn-ink shadow-[0_12px_30px_-14px_rgba(var(--td-cyan-rgb),0.38)]"
                        : "border border-td-ink/[0.08] bg-td-panel text-td-ink/86 hover:border-td-cyan/35 hover:bg-td-navy hover:text-td-ink"
                    }`}
                  >
                    <span>{item.question}</span>
                    <CornerDownRight
                      className={`size-4 shrink-0 transition-opacity duration-300 ${
                        isSelected
                          ? "text-td-btn-ink opacity-100"
                          : "text-td-ink opacity-30 group-hover:text-td-cyan group-hover:opacity-80"
                      }`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* Right Column: Sticky Live Answer Console Window */}
        <div className="lg:pt-2">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:sticky lg:top-28"
          >
            <div className="relative flex flex-col overflow-hidden rounded-[26px] border border-td-ink/[0.1] bg-td-panel shadow-[var(--td-card-shadow)]">
              {/* Top luminous rim highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/70 to-transparent"
              />

              {/* Subtle window chrome */}
              <div className="flex h-11 shrink-0 items-center gap-1.5 border-b border-td-ink/[0.06] px-4">
                <span className="size-2.5 rounded-full bg-td-ink/16" />
                <span className="size-2.5 rounded-full bg-td-ink/16" />
                <span className="size-2.5 rounded-full bg-td-ink/16" />
                <span className="ml-3 text-[13px] leading-none text-td-ink/55">
                  {FAQ_COPY.consoleTitle}
                </span>
              </div>

              <div className="min-h-0 flex-1">
                <div
                  id={panelId}
                  aria-live="polite"
                  className="flex min-h-[380px] flex-col gap-3 p-5 sm:p-6"
                >
                  {/* Right-aligned Question Prompt Bubble */}
                  <p
                    data-faq-active-question
                    className="ml-auto max-w-[86%] rounded-[20px] rounded-br-md bg-td-ink px-4 py-2.5 text-sm leading-snug font-medium text-td-btn-ink"
                  >
                    {activeItem.question}
                  </p>

                  {/* Left-aligned Live Answer Bubble */}
                  <div className="max-w-[94%] rounded-[20px] rounded-bl-md border border-td-ink/[0.08] bg-td-navy/90 px-4 py-3.5 text-[15px] leading-relaxed text-td-ink/90">
                    <span className="sr-only">{activeItem.answer}</span>
                    <span className="relative block">
                      <span className="invisible">{activeItem.answer}</span>
                      <span
                        aria-hidden="true"
                        data-faq-typed
                        className="absolute inset-0"
                      >
                        {visibleAnswer}
                        {!reducedMotion && (
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-block h-[1.05em] w-[1.5px] translate-y-[0.18em] animate-td-caret bg-td-aqua"
                          />
                        )}
                      </span>
                    </span>

                    <p className="mt-3 flex h-7 w-fit items-center gap-2 rounded-full border border-td-ink/[0.08] bg-td-panel pr-3 pl-1.5 text-xs leading-none text-td-ink/64">
                      <span className="flex size-4 items-center justify-center rounded-full bg-td-aqua/18 text-[10px] font-medium text-td-aqua">
                        1
                      </span>
                      <span data-faq-source>{activeItem.sourceLabel}</span>
                    </p>
                  </div>

                  {/* Direct Contact Links */}
                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 text-sm text-td-ink/62">
                    <a
                      href={`mailto:${FAQ_COPY.contactEmail}`}
                      className="group inline-flex w-fit items-center gap-1.5 rounded-full transition-colors duration-200 hover:text-td-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-td-cyan"
                    >
                      <span>
                        {FAQ_COPY.footerPrompt} {FAQ_COPY.contactEmail}
                      </span>
                      <ArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-td-cyan"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </a>
                    <span aria-hidden="true" className="text-td-ink/25">
                      •
                    </span>
                    <a
                      href={FAQ_COPY.contactPhoneHref}
                      className="inline-flex items-center rounded-full text-td-aqua transition-colors duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-td-aqua"
                    >
                      Call {FAQ_COPY.contactPhone}
                    </a>
                    <span aria-hidden="true" className="text-td-ink/25">
                      •
                    </span>
                    <a
                      href={FAQ_COPY.secondaryPhoneHref}
                      className="inline-flex items-center rounded-full text-td-aqua transition-colors duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-td-aqua"
                    >
                      {FAQ_COPY.secondaryPhone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
