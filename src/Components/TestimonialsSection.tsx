"use client";

import { useEffect, useRef, useState } from "react";
import {
  TESTIMONIAL_COLUMNS,
  TESTIMONIALS_COPY,
  type TestimonialColumnSpec,
  type TestimonialItem,
} from "@/lib/testimonials";
import { setupSplitHeadingReveal } from "@/lib/splitReveal";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

function accentBadgeClass(accent: TestimonialItem["accent"]) {
  switch (accent) {
    case "cyan":
      return "border-td-cyan/35 bg-td-cyan/10 text-td-cyan";
    case "aqua":
      return "border-td-aqua/35 bg-td-aqua/10 text-td-aqua";
    case "blue":
      return "border-td-orbit/40 bg-td-orbit/14 text-td-cyan";
  }
}

function avatarRingGradient(accent: TestimonialItem["accent"]) {
  switch (accent) {
    case "cyan":
      return "from-td-cyan/35 to-td-orbit/35 text-td-cyan ring-td-cyan/35";
    case "aqua":
      return "from-td-aqua/35 to-td-cyan/30 text-td-aqua ring-td-aqua/35";
    case "blue":
      return "from-td-orbit/40 to-td-cyan/30 text-td-ink ring-td-orbit/40";
  }
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)] transition-colors duration-300 hover:border-td-cyan/40 sm:p-7">
      {/* Subtle accent top rim highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/45 to-transparent"
      />

      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-[-0.01em] ${accentBadgeClass(
              item.accent
            )}`}
          >
            {item.serviceTag}
          </span>
          <span
            aria-hidden="true"
            className="flex items-center gap-1.5 text-[11px] font-medium text-td-aqua"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-90" />
            <span>Core Solution</span>
          </span>
        </div>

        <p className="mt-5 text-[15px] leading-[1.65] font-normal text-td-ink/88 sm:text-[15.5px]">
          {item.quote}
        </p>
      </div>

      <footer className="mt-6 flex items-center gap-3 border-t border-td-ink/[0.08] pt-4">
        <span
          aria-hidden="true"
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[12px] font-semibold tracking-tight ring-1 ${avatarRingGradient(
            item.accent
          )}`}
        >
          {item.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[14px] font-medium text-td-ink">
            {item.author}
          </p>
          <p className="truncate text-[12.5px] text-td-ink/58">
            {item.role} &middot; {item.company}
          </p>
        </div>
      </footer>
    </article>
  );
}

function VerticalMarqueeColumn({
  column,
  running,
  visibilityClass,
}: {
  column: TestimonialColumnSpec;
  running: boolean;
  visibilityClass?: string;
}) {
  const animName =
    column.direction === "up" ? "td-marquee-up" : "td-marquee-down";

  return (
    <div
      data-column-id={column.id}
      data-direction={column.direction}
      className={`group relative h-full overflow-hidden ${visibilityClass ?? ""}`}
    >
      <div
        data-track
        className="flex flex-col will-change-transform group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
        style={{
          animationName: animName,
          animationDuration: `${column.durationSec}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          ...(running ? {} : { animationPlayState: "paused" }),
        }}
      >
        {/* First set */}
        <div className="flex flex-col gap-5 pb-5">
          {column.items.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>

        {/* Seamless duplicated set for jitter-free loop seam */}
        <div aria-hidden="true" className="flex flex-col gap-5 pb-5">
          {column.items.map((item) => (
            <TestimonialCard key={`${item.id}-dup`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);

  const reducedMotion = useReducedMotionPreference();
  const [inView, setInView] = useState(true);

  // Pause vertical marquees safely when scrolled outside viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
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

  return (
    <section
      id="customers"
      ref={sectionRef}
      aria-labelledby="testimonials-title"
      className="relative scroll-mt-24 bg-td-bg pb-24 text-td-ink sm:pb-36"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Two-Column Editorial Header */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-16">
          <div>
            <h2
              id="testimonials-title"
              ref={headingRef}
              className="max-w-[18ch] text-[34px] font-normal leading-[1.06] tracking-[-0.04em] text-td-ink sm:text-[44px] lg:text-[clamp(46px,4.1vw,58px)]"
            >
              {TESTIMONIALS_COPY.heading}
            </h2>
          </div>
          <div>
            <p
              ref={copyRef}
              className="max-w-[490px] text-[17px] leading-[1.62] text-td-ink/66 lg:pb-1.5"
            >
              {TESTIMONIALS_COPY.description}
            </p>
          </div>
        </div>

        {/* 3-Column Alternating Up / Down / Up Vertical Marquee Stage */}
        {reducedMotion ? (
          <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {TESTIMONIAL_COLUMNS.flatMap((col) => col.items.slice(0, 2)).map(
              (item) => (
                <TestimonialCard key={item.id} item={item} />
              )
            )}
          </div>
        ) : (
          <div
            className="relative mt-10 h-[440px] overflow-hidden sm:mt-16 sm:h-[580px] lg:h-[660px]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, #000 13%, #000 87%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, #000 13%, #000 87%, transparent 100%)",
            }}
          >
            <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {/* Column 1: Scrolls UP (visible across mobile, tablet, desktop) */}
              <VerticalMarqueeColumn
                column={TESTIMONIAL_COLUMNS[0]}
                running={inView}
              />

              {/* Column 2: Scrolls DOWN (visible tablet & desktop md+) */}
              <VerticalMarqueeColumn
                column={TESTIMONIAL_COLUMNS[1]}
                running={inView}
                visibilityClass="hidden md:block"
              />

              {/* Column 3: Scrolls UP (visible desktop lg+) */}
              <VerticalMarqueeColumn
                column={TESTIMONIAL_COLUMNS[2]}
                running={inView}
                visibilityClass="hidden lg:block"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
