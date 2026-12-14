"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Globe,
  Maximize2,
  Palette,
  X,
} from "lucide-react";
import { BrochureFlipbook } from "@/components/BrochureFlipbook";
import { HeroCanvas } from "@/components/HeroCanvas";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import {
  ClosingConsultBanner,
  EASE_OUT_EXPO,
  SplitHeading,
  TiltGlassCard,
} from "@/components/KineticPrimitives";
import {
  AROMINES_BROCHURE,
  FEATURED_PROJECTS,
  GRAPHIC_DESIGN_LOGOS,
  PORTFOLIO_FILTERS,
  type FeaturedProject,
  type PortfolioFilter,
} from "@/lib/projects";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

function getFilterCount(filter: PortfolioFilter): number {
  switch (filter) {
    case "Websites":
      return FEATURED_PROJECTS.length;
    case "Brochure & Print":
      return 1;
    case "Brand Logos":
      return GRAPHIC_DESIGN_LOGOS.length;
    default:
      return FEATURED_PROJECTS.length + 1 + GRAPHIC_DESIGN_LOGOS.length;
  }
}

function getWebsitesGridClass(total: number): string {
  if (total === 5) {
    return "grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-6 lg:gap-7";
  }
  if (total === 3 || total === 6) {
    return "grid grid-cols-1 gap-6 md:grid-cols-2 md:auto-rows-fr xl:grid-cols-3 lg:gap-7";
  }
  return "grid grid-cols-1 gap-6 md:grid-cols-2 md:auto-rows-fr lg:gap-8";
}

function getWebsiteCardSlotClass(idx: number, total: number): string {
  if (total !== 5) return "";
  if (idx === 3) return "md:col-span-2 lg:col-span-3";
  if (idx === 4) return "md:col-span-4 lg:col-span-3";
  return "md:col-span-2 lg:col-span-2";
}

function ProjectBrowserPreview({
  project,
  onExpand,
  widePreview = false,
  eager = true,
}: {
  project: FeaturedProject;
  onExpand: (project: FeaturedProject) => void;
  widePreview?: boolean;
  eager?: boolean;
}) {
  const topChrome = (
    <div className="flex items-center justify-between gap-3 border-b border-td-ink/10 bg-td-panel/90 px-3.5 py-2">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-td-ink/20" />
        <span className="h-2 w-2 rounded-full bg-td-ink/20" />
        <span className="h-2 w-2 rounded-full bg-td-cyan/60" />
      </div>

      <span className="truncate text-[11px] font-medium tracking-[0.02em] text-td-ink/70">
        {project.name}
      </span>

      {project.previewImage ? (
        <Maximize2
          className="size-3.5 shrink-0 text-td-cyan transition-transform duration-200 group-hover/preview:scale-110"
          aria-hidden="true"
        />
      ) : (
        <span className="text-[10.5px] font-medium text-td-cyan/80">
          UI Showcase
        </span>
      )}
    </div>
  );

  if (project.previewImage) {
    return (
      <button
        type="button"
        onClick={() => onExpand(project)}
        aria-label={`Expand preview of ${project.name}`}
        className="group/preview relative flex w-full cursor-pointer flex-col overflow-hidden rounded-[18px] border border-td-ink/12 bg-td-bg text-left shadow-[0_14px_36px_rgba(3,7,18,0.2)] transition-all duration-300 hover:border-td-aqua/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan"
      >
        {topChrome}
        <div
          className={`relative w-full overflow-hidden bg-td-bg ${
            widePreview ? "aspect-[16/10] lg:aspect-[21/10]" : "aspect-[16/10]"
          }`}
        >
          <img
            src={project.previewImage}
            alt={project.previewAlt}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            style={
              project.previewObjectPosition
                ? { objectPosition: project.previewObjectPosition }
                : undefined
            }
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/preview:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-td-ink/10"
          />
        </div>
      </button>
    );
  }

  return (
    <div className="relative flex w-full flex-col overflow-hidden rounded-[18px] border border-td-ink/12 bg-td-bg shadow-[0_14px_36px_rgba(3,7,18,0.2)]">
      {topChrome}
      <div className="relative min-h-[218px] w-full overflow-hidden bg-td-bg sm:aspect-[16/10] sm:min-h-0">
        <div className="relative flex h-full min-h-[218px] w-full flex-col justify-between overflow-hidden bg-td-bg p-3.5 sm:min-h-0 sm:p-4">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.previewFrame.accentClass}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(var(--td-cyan-rgb),0.2)_1px,transparent_1px)] [background-size:20px_20px] opacity-30"
          />

          <div className="relative z-10 flex items-center justify-between gap-2 border-b border-td-ink/10 pb-1.5">
            <span className="truncate text-[12px] font-semibold tracking-[-0.02em] text-td-ink">
              {project.name}
            </span>
            <span className="shrink-0 rounded-full border border-td-cyan/35 bg-td-panel/80 px-2 py-0.5 text-[9.5px] font-medium text-td-cyan">
              {project.industry}
            </span>
          </div>

          <div className="relative z-10 my-auto py-1.5">
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-td-cyan/30 bg-td-panel/85 px-2 py-0.5 text-[8.5px] font-medium uppercase tracking-[0.09em] text-td-cyan">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-td-aqua"
                aria-hidden="true"
              />
              <span className="truncate">{project.previewFrame.eyebrow}</span>
            </span>

            <p className="mt-1.5 line-clamp-2 text-[14.5px] font-medium leading-[1.22] tracking-[-0.025em] text-td-ink sm:text-[15.5px]">
              {project.previewFrame.headline}
            </p>

            <div className="mt-2.5 flex flex-wrap gap-1">
              {project.previewFrame.pills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-td-ink/12 bg-td-panel/85 px-2 py-0.5 text-[9.5px] font-medium text-td-ink/82 backdrop-blur-sm"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-2 pt-1 text-[10.5px] text-td-ink/65">
            <span className="truncate">{project.region}</span>
            <span className="shrink-0 font-medium text-td-aqua">
              {project.deliverableTags[0]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsPageShowcase() {
  const reducedMotion = useReducedMotionPreference();
  const { setScrollLocked } = useSmoothScroll();
  const progressRef = useRef<number>(0.42);
  const heroWrapRef = useRef<HTMLElement | null>(null);
  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  const [activeFilter, setActiveFilter] =
    useState<PortfolioFilter>("All Works");
  const [expandedProject, setExpandedProject] =
    useState<FeaturedProject | null>(null);
  const [isTallExpandedPreview, setIsTallExpandedPreview] = useState(false);

  useEffect(() => {
    const heroEl = heroWrapRef.current;
    if (!heroEl || reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroEl,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = Math.min(1, 0.35 + self.progress * 0.65);
        },
      });
    }, heroEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!expandedProject) {
      setScrollLocked(false);
      return;
    }
    setScrollLocked(true);
    if (modalScrollRef.current) {
      modalScrollRef.current.scrollTop = 0;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpandedProject(null);
        setIsTallExpandedPreview(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      setScrollLocked(false);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expandedProject, setScrollLocked]);

  const showWebsites =
    activeFilter === "All Works" || activeFilter === "Websites";
  const showBrochure =
    activeFilter === "All Works" || activeFilter === "Brochure & Print";
  const showLogos =
    activeFilter === "All Works" || activeFilter === "Brand Logos";

  return (
    <div className="relative overflow-x-clip bg-td-bg text-td-ink">
      {/* 1. Focused Portfolio Hero */}
      <section
        ref={heroWrapRef}
        aria-labelledby="projects-hero-heading"
        className="relative overflow-hidden bg-td-bg pt-26 pb-10 sm:pt-30 sm:pb-12 xl:pt-36 xl:pb-16"
      >
        <HeroCanvas progressRef={progressRef} reducedMotion={reducedMotion} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-td-bg via-td-bg/85 to-transparent"
        />

        <div className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-4 flex justify-center xl:mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-td-ink/60">
              <li className="inline-flex items-center gap-1.5">
                <Link href="/" className="transition-colors hover:text-td-cyan">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight
                  className="size-3.5 text-td-ink/38"
                  aria-hidden="true"
                />
                <span className="text-td-ink/88">Projects</span>
              </li>
            </ol>
          </nav>

          <div className="mx-auto flex max-w-[860px] flex-col items-center text-center">
            <span className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-td-ink/14 bg-td-bg/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-td-cyan backdrop-blur-md sm:text-[12px]">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-td-aqua"
                aria-hidden="true"
              />
              <span>OUR WORK &amp; CLIENT PORTFOLIO</span>
            </span>

            <SplitHeading
              id="projects-hero-heading"
              as="h1"
              reducedMotion={reducedMotion}
              className="text-balance text-[34px] font-normal leading-[1.06] tracking-[-0.038em] text-td-ink sm:text-[52px] lg:text-[60px]"
            >
              Websites, print brochures and brand identities
            </SplitHeading>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.65,
                delay: reducedMotion ? 0 : 0.16,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-5 max-w-[660px] text-[15.5px] leading-[1.68] text-td-ink/76 sm:text-[18px]"
            >
              Selected projects delivered by Techno Dorbit — featuring client web flagships, interactive multi-page print catalogues and bespoke logo marks.
            </motion.p>

            {/* Filter Dock */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : 0.22,
                ease: EASE_OUT_EXPO,
              }}
              role="tablist"
              aria-label="Filter projects by discipline"
              className="mt-8 grid w-full max-w-[440px] grid-cols-2 gap-1.5 rounded-[22px] border border-td-ink/[0.1] bg-td-panel/80 p-1.5 backdrop-blur-md sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center"
            >
              {PORTFOLIO_FILTERS.map((filter) => {
                const active = activeFilter === filter;
                const count = getFilterCount(filter);
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative flex cursor-pointer items-center justify-center rounded-full px-3 py-2 text-[12.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan sm:px-4 sm:text-[13px] ${
                      active
                        ? "text-td-btn-ink"
                        : "text-td-ink/70 hover:text-td-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="portfolioTabPill"
                        transition={{
                          duration: reducedMotion ? 0 : 0.28,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="absolute inset-0 rounded-full bg-td-ink shadow-[0_8px_22px_rgba(3,7,18,0.2)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{filter}</span>
                      <span
                        className={`text-[11px] ${
                          active ? "text-td-btn-ink/70" : "text-td-ink/45"
                        }`}
                      >
                        ({count})
                      </span>
                    </span>
                  </button>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Unified Portfolio Showcase */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] space-y-16 px-5 pt-4 pb-20 sm:space-y-20 sm:px-8 sm:pb-24 lg:px-12">
        {/* A. Website Launches (2-Col Balanced Grid, Zero External Website Links) */}
        {showWebsites && (
          <section id="featured-works" aria-labelledby="websites-heading">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2.5 border-b border-td-ink/[0.08] pb-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <Globe className="size-4 shrink-0 text-td-aqua" aria-hidden="true" />
                <h2
                  id="websites-heading"
                  className="text-[18px] font-medium tracking-[-0.02em] text-td-ink sm:text-[21px]"
                >
                  Websites, CRM &amp; Digital Platforms
                </h2>
              </div>
              <span className="shrink-0 text-[12px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                {String(FEATURED_PROJECTS.length).padStart(2, "0")} Projects
              </span>
            </div>

            <div className={getWebsitesGridClass(FEATURED_PROJECTS.length)}>
              {FEATURED_PROJECTS.map((project, idx) => {
                const isWideRowCard =
                  FEATURED_PROJECTS.length === 5 && idx >= 3;

                return (
                  <div
                    key={project.id}
                    className={getWebsiteCardSlotClass(
                      idx,
                      FEATURED_PROJECTS.length
                    )}
                  >
                    <TiltGlassCard
                      layout
                      delay={(idx % 3) * 0.05}
                      reducedMotion={reducedMotion}
                      className="group justify-between p-5 sm:p-6"
                    >
                      <div>
                        <ProjectBrowserPreview
                          project={project}
                          onExpand={setExpandedProject}
                          widePreview={isWideRowCard}
                          eager={idx < 3}
                        />

                        <div
                          className={`${
                            isWideRowCard ? "mt-4" : "mt-5"
                          } flex flex-wrap items-center justify-between gap-2`}
                        >
                          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                            {project.number} &middot; {project.industry}
                          </span>
                          <span className="text-[12px] text-td-ink/58">
                            {project.region}
                          </span>
                        </div>

                        <h3 className="mt-2 text-[21px] font-medium tracking-[-0.03em] text-td-ink sm:text-[22px]">
                          {project.name}
                        </h3>

                        <p className="mt-1.5 text-[13.5px] font-medium text-td-aqua/90">
                          {project.tagline}
                        </p>

                        <p className="mt-2 text-[13.5px] leading-[1.6] text-td-ink/72">
                          {project.summary}
                        </p>
                      </div>

                      <div
                        className={`${
                          isWideRowCard ? "mt-4 pt-3.5" : "mt-5 pt-4"
                        } flex flex-wrap items-center gap-2 border-t border-td-ink/[0.08]`}
                      >
                        {project.previewImage && (
                          <button
                            type="button"
                            onClick={() => setExpandedProject(project)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-td-ink px-3.5 py-2 text-[12.5px] font-medium text-td-btn-ink transition-transform duration-200 hover:-translate-y-0.5"
                          >
                            <Maximize2 className="size-3.5" aria-hidden="true" />
                            <span>Expand Preview</span>
                          </button>
                        )}

                        <Link
                          href={`/contact?service=${encodeURIComponent(project.inquiryTopic)}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-td-ink/16 bg-td-bg px-3.5 py-2 text-[12.5px] font-medium text-td-ink/88 transition-colors hover:border-td-aqua/50 hover:text-td-aqua"
                        >
                          <span>Build Similar</span>
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </TiltGlassCard>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* B. Interactive 3D Print Brochure Booklet */}
        {showBrochure && (
          <section id="brochure-booklet" aria-labelledby="brochure-heading">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2.5 border-b border-td-ink/[0.08] pb-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <BookOpen className="size-4 shrink-0 text-td-aqua" aria-hidden="true" />
                <h2
                  id="brochure-heading"
                  className="text-[18px] font-medium tracking-[-0.02em] text-td-ink sm:text-[21px]"
                >
                  Graphic Design &middot; Interactive Brochure Booklet
                </h2>
              </div>
              <span className="shrink-0 text-[12px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                {AROMINES_BROCHURE.pageCount} Pages &middot; Interactive 3D
              </span>
            </div>

            <TiltGlassCard
              delay={0.04}
              reducedMotion={reducedMotion}
              className="p-4 sm:p-6 lg:p-7"
            >
              <BrochureFlipbook
                brochure={AROMINES_BROCHURE}
                reducedMotion={reducedMotion}
              />
            </TiltGlassCard>
          </section>
        )}

        {/* C. Brand Identity & Custom Logos */}
        {showLogos && (
          <section id="graphic-design" aria-labelledby="logos-heading">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2.5 border-b border-td-ink/[0.08] pb-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <Palette className="size-4 shrink-0 text-td-aqua" aria-hidden="true" />
                <h2
                  id="logos-heading"
                  className="text-[18px] font-medium tracking-[-0.02em] text-td-ink sm:text-[21px]"
                >
                  Graphic Design &middot; Brand Logos
                </h2>
              </div>
              <span className="shrink-0 text-[12px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                {String(GRAPHIC_DESIGN_LOGOS.length).padStart(2, "0")} Identities
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {GRAPHIC_DESIGN_LOGOS.map((logo, idx) => (
                <TiltGlassCard
                  key={logo.id}
                  delay={idx * 0.05}
                  reducedMotion={reducedMotion}
                  className="group justify-between p-4 sm:p-5"
                >
                  <div>
                    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#F8FAFC] p-6 ring-1 ring-inset ring-black/[0.06]">
                      <img
                        src={logo.imageSrc}
                        alt={logo.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="mt-4">
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                        {logo.number} &middot; {logo.category}
                      </span>
                      <h3 className="mt-1 text-[21px] font-medium tracking-[-0.025em] text-td-ink">
                        {logo.clientName}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.55] text-td-ink/70">
                        {logo.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-td-ink/[0.08] pt-3.5">
                    {logo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-td-ink/10 bg-td-bg/85 px-2.5 py-0.5 text-[11px] font-medium text-td-ink/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltGlassCard>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox Zoom Preview Modal for Website Screenshots */}
      <AnimatePresence>
        {expandedProject?.previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${expandedProject.name} Preview`}
            data-lenis-prevent
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
            onClick={() => {
              setExpandedProject(null);
              setIsTallExpandedPreview(false);
            }}
          >
            <div
              className="relative flex max-h-full w-full max-w-[980px] flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-white">
                <div className="flex items-center gap-3">
                  <span className="text-[14px] font-medium text-white/90">
                    {expandedProject.name} &middot; {expandedProject.industry}
                  </span>
                  {isTallExpandedPreview && (
                    <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] text-white/80">
                      Scroll to explore full page
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setExpandedProject(null);
                    setIsTallExpandedPreview(false);
                  }}
                  aria-label="Close project preview"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div
                ref={modalScrollRef}
                data-lenis-prevent
                onWheel={(e) => e.stopPropagation()}
                className="max-h-[calc(100vh-132px)] overflow-y-auto overscroll-contain rounded-xl border border-white/15 bg-td-bg shadow-2xl sm:max-h-[78vh]"
              >
                <img
                  src={
                    expandedProject.expandedPreviewImage ??
                    expandedProject.previewImage
                  }
                  alt={expandedProject.previewAlt}
                  onLoad={(e) => {
                    const img = e.currentTarget;
                    setIsTallExpandedPreview(
                      img.naturalHeight > img.naturalWidth * 1.15
                    );
                  }}
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ClosingConsultBanner
        heading="Have a website, brochure or brand identity in mind?"
        subtitle="Share your goals with Techno Dorbit and let us design and build a standout flagship for your business."
      />
    </div>
  );
}
