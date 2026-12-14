"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Film,
  Globe2,
  Layers,
  Mail,
  Phone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { HeroCanvas } from "@/components/HeroCanvas";
import {
  EASE_OUT_EXPO,
  SplitHeading,
  TiltGlassCard,
} from "@/components/KineticPrimitives";
import { ServiceLogoMark } from "@/components/ServiceLogos";
import { FOOTER_BRAND } from "@/lib/closing";
import { getContactPhones } from "@/lib/contactNumbers";
import {
  SERVICE_CATEGORIES,
  SERVICE_DETAIL_PAGES,
  SERVICES_OVERVIEW_COPY,
  type ServiceCategory,
} from "@/lib/innerPages";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

interface DisciplineShortcut {
  category: Exclude<ServiceCategory, "All">;
  countLabel: string;
  subtitle: string;
  icon: "globe" | "cpu" | "growth" | "motion";
}

const DISCIPLINE_SHORTCUTS: readonly DisciplineShortcut[] = [
  {
    category: "Web & eCommerce",
    countLabel: "03 Services",
    subtitle: "Custom Web, WP & Shopify",
    icon: "globe",
  },
  {
    category: "Software & Systems",
    countLabel: "03 Services",
    subtitle: "CRM, ERP & Mobile Apps",
    icon: "cpu",
  },
  {
    category: "Growth & Marketing",
    countLabel: "02 Services",
    subtitle: "SEO, Google & Meta Ads",
    icon: "growth",
  },
  {
    category: "Branding & Video",
    countLabel: "02 Services",
    subtitle: "Logos, Print & 2D Motion",
    icon: "motion",
  },
];

interface EcosystemStage {
  number: string;
  title: string;
  tag: string;
  summary: string;
  outcome: string;
  slugs: readonly string[];
}

const ECOSYSTEM_STAGES: readonly EcosystemStage[] = [
  {
    number: "01",
    title: "Build Your Presence",
    tag: "Brand & Web Foundation",
    summary:
      "Establish a cohesive visual identity and launch a fast custom-coded website, WordPress corporate site or Shopify online store designed for visitors.",
    outcome: "Credible first impression across desktop & mobile storefront touchpoints.",
    slugs: [
      "custom-website-development",
      "wordpress-development",
      "shopify-development",
      "graphic-design-branding",
    ],
  },
  {
    number: "02",
    title: "Automate Operations",
    tag: "Internal Workflow Systems",
    summary:
      "Replace scattered spreadsheets with tailored CRM lead tracking, integrated ERP inventory & billing workflows and scalable mobile business applications.",
    outcome: "Streamlined team operations, structured pipelines and reliable data.",
    slugs: [
      "crm-development",
      "erp-development",
      "application-development",
    ],
  },
  {
    number: "03",
    title: "Grow Online Reach",
    tag: "Visibility & Campaigns",
    summary:
      "Drive qualified search and campaign inquiries through technical SEO, Google Ads, Meta Ads, social media marketing and 2D animated explainer videos.",
    outcome: "Compounding search visibility and clear campaign conversion tracking.",
    slugs: [
      "seo-services",
      "digital-marketing",
      "animated-videos-motion-graphics",
    ],
  },
];

function DisciplineIcon({ icon }: { icon: DisciplineShortcut["icon"] }) {
  const cls = "size-4.5";
  if (icon === "globe") return <Globe2 className={cls} strokeWidth={1.7} />;
  if (icon === "cpu") return <Cpu className={cls} strokeWidth={1.7} />;
  if (icon === "growth") return <TrendingUp className={cls} strokeWidth={1.7} />;
  return <Film className={cls} strokeWidth={1.7} />;
}

export function ServicesPageShowcase() {
  const reducedMotion = useReducedMotionPreference();
  const progressRef = useRef<number>(0.42);
  const heroWrapRef = useRef<HTMLElement | null>(null);

  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("All");
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  // Subtle WebGL scroll illumination sync matching Homepage & About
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

  const visibleServices =
    selectedCategory === "All"
      ? SERVICE_DETAIL_PAGES
      : SERVICE_DETAIL_PAGES.filter((s) => s.category === selectedCategory);

  const activeStage =
    ECOSYSTEM_STAGES[activeStageIndex] ?? ECOSYSTEM_STAGES[0];
  const stageServices = SERVICE_DETAIL_PAGES.filter((s) =>
    activeStage.slugs.includes(s.slug)
  );

  const handleHeroJump = (category: Exclude<ServiceCategory, "All">) => {
    setSelectedCategory(category);
    const el = document.getElementById("services-directory");
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <div className="relative overflow-x-clip bg-td-bg text-td-ink">
      {/* 1. Centered WebGL Aurora Hero Banner */}
      <section
        ref={heroWrapRef}
        aria-labelledby="services-hero-heading"
        className="relative overflow-hidden bg-td-bg pt-28 pb-14 sm:pt-30 sm:pb-16 xl:pt-38 xl:pb-24"
      >
        <HeroCanvas progressRef={progressRef} reducedMotion={reducedMotion} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-td-bg via-td-bg/85 to-transparent"
        />

        <div className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-4 flex justify-center sm:mb-5 xl:mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-td-ink/60">
              <li className="inline-flex items-center gap-1.5">
                <Link href="/" className="transition-colors hover:text-td-cyan">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="size-3.5 text-td-ink/38" aria-hidden="true" />
                <span className="text-td-ink/88">Services</span>
              </li>
            </ol>
          </nav>

          <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
            <span className="mb-3.5 inline-flex max-w-full items-center gap-2 rounded-full border border-td-ink/14 bg-td-bg/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-td-cyan backdrop-blur-md sm:mb-4 sm:text-[12px] xl:mb-6">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-td-aqua" aria-hidden="true" />
              <span>{SERVICES_OVERVIEW_COPY.eyebrow}</span>
            </span>

            <SplitHeading
              id="services-hero-heading"
              as="h1"
              reducedMotion={reducedMotion}
              className="text-balance text-[34px] font-normal leading-[1.06] tracking-[-0.038em] text-td-ink sm:text-[44px] lg:text-[48px] xl:text-[62px]"
            >
              {SERVICES_OVERVIEW_COPY.headline}
            </SplitHeading>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.72,
                delay: reducedMotion ? 0 : 0.2,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-4 max-w-[700px] text-[15.5px] leading-[1.65] text-td-ink/78 sm:text-[16.5px] xl:mt-6 xl:text-[18.5px]"
            >
              {SERVICES_OVERVIEW_COPY.description}
            </motion.p>

            {/* Quick Discipline Launcher Bar */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.72,
                delay: reducedMotion ? 0 : 0.3,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-6 grid w-full max-w-[1080px] grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 xl:mt-8"
            >
              {DISCIPLINE_SHORTCUTS.map((item) => {
                const active = selectedCategory === item.category;
                return (
                  <button
                    key={item.category}
                    type="button"
                    onClick={() => handleHeroJump(item.category)}
                    className={`group flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-left backdrop-blur-md transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                      active
                        ? "border-td-cyan/55 bg-td-navy-alt/95 shadow-[0_12px_30px_rgba(var(--td-cyan-rgb),0.18)]"
                        : "border-td-ink/12 bg-td-panel/80 hover:border-td-cyan/38 hover:bg-td-panel"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        active
                          ? "border-td-cyan/45 bg-td-cyan/15 text-td-cyan"
                          : "border-td-ink/12 bg-td-bg/85 text-td-aqua/85 group-hover:text-td-cyan"
                      }`}
                    >
                      <DisciplineIcon icon={item.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-[13.5px] font-medium text-td-ink">
                          {item.category}
                        </span>
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] text-td-ink/58">
                        {item.subtitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : 0.18,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-6 flex flex-wrap items-center justify-center gap-3.5 xl:mt-8"
            >
              <Link
                href="/contact"
                className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-td-ink px-7 text-[15px] font-medium text-td-btn-ink shadow-[0_14px_34px_rgba(3,7,18,0.28)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(var(--td-cyan-rgb),0.28)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-td-cyan via-td-aqua to-td-cyan opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                />
                <span className="relative z-10 flex items-center gap-2 transition-colors group-hover:text-td-btn-ink">
                  <span>Start a Project</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>

              <Link
                href="/about"
                className="inline-flex h-12 items-center justify-center rounded-full border border-td-ink/14 bg-td-panel/85 px-7 text-[14.5px] font-medium text-td-ink/86 backdrop-blur-md transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-cyan"
              >
                About Techno Dorbit
              </Link>
            </motion.div>

            <motion.a
              href="#services-directory"
              animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
              className="mt-6 inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-ink/52 transition-colors hover:text-td-cyan xl:mt-10"
            >
              <span>Browse Full Service Matrix</span>
              <ArrowDown className="size-3.5 text-td-cyan" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* 2. Kinetic All-10 Services Marquee Strip */}
      <div className="border-y border-td-ink/[0.06] bg-td-deep/75 py-5">
        <div className="mx-auto max-w-[1440px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <ul
            className={`flex w-max items-center gap-3 ${
              reducedMotion ? "" : "animate-td-marquee hover:[animation-play-state:paused]"
            }`}
          >
            {[0, 1].map((pass) =>
              SERVICE_DETAIL_PAGES.map((svc) => (
                <li key={`${pass}-${svc.slug}`} aria-hidden={pass === 1}>
                  <Link
                    href={`/services/${svc.slug}`}
                    tabIndex={pass === 1 ? -1 : undefined}
                    className="inline-flex items-center gap-2.5 rounded-full border border-td-ink/10 bg-td-panel px-4 py-2 text-[13px] text-td-ink/85 transition-colors hover:border-td-cyan/40 hover:text-td-cyan"
                  >
                    <span className="h-4 w-4 shrink-0">
                      <ServiceLogoMark id={svc.logoId} className="size-full" />
                    </span>
                    <span className="text-[11px] font-semibold tabular-nums text-td-cyan">
                      {svc.number}
                    </span>
                    <span className="font-medium">{svc.name}</span>
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      {/* 3. Interactive Filterable 10-Service Architecture Directory */}
      <section
        id="services-directory"
        aria-label="All Techno Dorbit services"
        className="relative bg-td-bg py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-td-aqua" aria-hidden="true" />
                <span>Capability Directory</span>
              </span>
              <SplitHeading
                reducedMotion={reducedMotion}
                className="mt-3 max-w-[19ch] text-[32px] font-normal leading-[1.08] tracking-[-0.035em] text-td-ink sm:text-[44px] lg:text-[50px]"
              >
                Every capability engineered to scale together
              </SplitHeading>
            </div>

            <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-td-ink/10 bg-td-panel px-4 py-2 text-[13px] text-td-ink/75">
              <span className="h-2 w-2 rounded-full bg-td-aqua" aria-hidden="true" />
              <span>
                Showing <strong className="font-semibold text-td-ink">{visibleServices.length}</strong>{" "}
                {selectedCategory === "All" ? "Core Services" : `in ${selectedCategory}`}
              </span>
            </div>
          </div>

          {/* Animated Sliding Filter Pill Tabs */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="mt-10 flex flex-wrap items-center gap-2 rounded-[22px] border border-td-ink/[0.08] bg-td-panel/75 p-2 backdrop-blur-md sm:inline-flex"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === "All"
                  ? SERVICE_DETAIL_PAGES.length
                  : SERVICE_DETAIL_PAGES.filter((s) => s.category === category).length;

              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                    active
                      ? "text-td-btn-ink"
                      : "text-td-ink/68 hover:text-td-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="servicesFilterPill"
                      transition={{
                        duration: reducedMotion ? 0 : 0.3,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="absolute inset-0 rounded-full bg-td-ink shadow-[0_8px_22px_rgba(3,7,18,0.22)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{category}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        active ? "text-td-btn-ink/72" : "text-td-ink/42"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive 3D Tilt Service Cards Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {visibleServices.map((service, idx) => (
              <TiltGlassCard
                key={service.slug}
                layout
                delay={(idx % 2) * 0.06}
                reducedMotion={reducedMotion}
                className="group justify-between sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-td-cyan/28 bg-td-bg p-2.5 shadow-[inset_0_1px_0_rgba(244,248,255,0.06)] transition-colors group-hover:border-td-cyan/50">
                        <ServiceLogoMark id={service.logoId} className="size-full" />
                      </span>
                      <div>
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                          {service.number} &middot; {service.category}
                        </span>
                        <h2 className="mt-0.5 text-[21px] font-medium tracking-[-0.025em] text-td-ink sm:text-[23px]">
                          {service.name}
                        </h2>
                      </div>
                    </div>

                    <span className="hidden rounded-full border border-td-ink/10 bg-td-bg/85 px-2.5 py-1 text-[11px] font-medium tabular-nums text-td-ink/52 sm:inline-flex">
                      #{service.number}
                    </span>
                  </div>

                  <p className="mt-4 text-[15px] leading-[1.68] text-td-ink/72">
                    {service.summary}
                  </p>

                  <p className="mt-4 border-l-2 border-td-cyan/45 pl-3 text-[13px] leading-[1.55] text-td-ink/62">
                    {service.outcomeFocus}
                  </p>

                  <ul className="mt-5 grid gap-2.5 border-t border-td-ink/[0.08] pt-5 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-start gap-2 text-[13.5px] text-td-ink/84"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-td-aqua"
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-td-ink/[0.08] pt-5">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-[14.5px] font-medium text-td-cyan transition-colors duration-200 hover:text-td-aqua"
                  >
                    <span>Explore {service.shortName}</span>
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href={`/contact?service=${encodeURIComponent(service.name)}`}
                    className="inline-flex items-center gap-1 rounded-full border border-td-ink/14 bg-td-bg px-3.5 py-1.5 text-[12.5px] font-medium text-td-ink/84 transition-colors duration-200 hover:border-td-aqua/50 hover:text-td-aqua"
                  >
                    <span>Request Scope</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </TiltGlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Connected Digital Ecosystem (Homepage Workflow Aesthetic) */}
      <section
        id="connected-ecosystem"
        aria-labelledby="connected-ecosystem-heading"
        className="relative border-y border-td-ink/[0.08] bg-td-deep py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
          style={{
            background:
              "radial-gradient(ellipse 68% 50% at 72% 18%, rgba(var(--td-cyan-rgb), 0.1), rgba(var(--td-orbit-rgb), 0.05) 55%, transparent 80%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5.5fr)_minmax(0,6.5fr)] lg:items-start lg:gap-16">
            {/* Left Interactive 3-Stage Stepper */}
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                <Layers className="size-3.5 text-td-aqua" />
                <span>Integrated Ecosystem</span>
              </span>
              <SplitHeading
                id="connected-ecosystem-heading"
                reducedMotion={reducedMotion}
                className="mt-3 max-w-[17ch] text-[30px] font-normal leading-[1.1] tracking-[-0.03em] text-td-ink sm:text-[42px]"
              >
                Every service works better when connected together
              </SplitHeading>
              <p className="mt-4 max-w-[490px] text-[15.5px] leading-[1.68] text-td-ink/68">
                Instead of coordinating separate freelancers for web design, custom software, branding and ads, you gain one team keeping design, performance and marketing aligned.
              </p>

              <div className="mt-9 flex flex-col gap-3.5">
                {ECOSYSTEM_STAGES.map((stage, idx) => {
                  const active = idx === activeStageIndex;
                  return (
                    <button
                      key={stage.number}
                      type="button"
                      onClick={() => setActiveStageIndex(idx)}
                      onFocus={() => setActiveStageIndex(idx)}
                      aria-expanded={active}
                      className={`group flex w-full cursor-pointer items-start gap-4 rounded-[22px] border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                        active
                          ? "border-td-cyan/45 bg-td-panel shadow-[0_16px_42px_rgba(var(--td-cyan-rgb),0.14)]"
                          : "border-td-ink/[0.08] bg-td-panel/55 opacity-78 hover:border-td-ink/20 hover:opacity-100"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold transition-all duration-300 ${
                          active
                            ? "bg-gradient-to-br from-td-cyan to-td-aqua text-td-btn-ink shadow-[0_0_20px_rgba(var(--td-cyan-rgb),0.45)]"
                            : "border border-td-ink/14 bg-td-navy-alt text-td-ink/75"
                        }`}
                      >
                        {stage.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                          Step {stage.number} &middot; {stage.tag}
                        </span>
                        <h3 className="mt-1 text-[18px] font-medium text-td-ink">
                          {stage.title}
                        </h3>
                        <p className="mt-1.5 text-[14px] leading-[1.62] text-td-ink/68">
                          {stage.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive Architecture Stage Preview Window */}
            <div className="relative min-w-0 overflow-hidden rounded-[26px] border border-td-ink/14 bg-td-panel shadow-[var(--td-card-shadow)] lg:sticky lg:top-24 xl:top-28">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/65 to-transparent"
              />

              {/* Window Chrome Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-td-ink/[0.08] bg-td-navy/70 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-td-ink/18" />
                    <span className="size-2.5 rounded-full bg-td-ink/18" />
                    <span className="size-2.5 rounded-full bg-td-ink/18" />
                  </div>
                  <span className="text-[12px] font-medium text-td-ink/72">
                    Connected Delivery Blueprint
                  </span>
                </div>

                <span className="rounded-full border border-td-cyan/28 bg-td-cyan/10 px-2.5 py-0.5 text-[11px] font-medium text-td-cyan">
                  Stage {activeStage.number} &middot; {activeStage.tag}
                </span>
              </div>

              {/* Animated SVG Signal Connector Diagram */}
              <div className="border-b border-td-ink/[0.07] bg-td-bg/55 px-5 py-4 sm:px-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 rounded-xl border border-td-ink/12 bg-td-panel px-3 py-1.5 text-[11.5px] font-medium text-td-ink">
                    <span className="h-2 w-2 rounded-full bg-td-cyan" />
                    <span>Scope Brief</span>
                  </div>

                  <div className="relative h-6 flex-1 overflow-hidden">
                    <svg
                      viewBox="0 0 220 24"
                      fill="none"
                      className="h-full w-full"
                      aria-hidden="true"
                    >
                      <line
                        x1="4"
                        y1="12"
                        x2="216"
                        y2="12"
                        stroke="currentColor"
                        strokeOpacity="0.16"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      {!reducedMotion && (
                        <motion.circle
                          r="3.5"
                          cy="12"
                          fill="var(--td-cyan)"
                          initial={{ cx: 10, opacity: 0.4 }}
                          animate={{ cx: [10, 210], opacity: [0.4, 1, 0.4] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </svg>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-td-cyan/35 bg-td-navy-alt px-3 py-1.5 text-[11.5px] font-medium text-td-cyan">
                    <Sparkles className="size-3.5 text-td-aqua" />
                    <span>Stage {activeStage.number} Stack</span>
                  </div>

                  <div className="hidden h-6 flex-1 overflow-hidden sm:block">
                    <svg
                      viewBox="0 0 220 24"
                      fill="none"
                      className="h-full w-full"
                      aria-hidden="true"
                    >
                      <line
                        x1="4"
                        y1="12"
                        x2="216"
                        y2="12"
                        stroke="currentColor"
                        strokeOpacity="0.16"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      {!reducedMotion && (
                        <motion.circle
                          r="3.5"
                          cy="12"
                          fill="var(--td-aqua)"
                          initial={{ cx: 10, opacity: 0.4 }}
                          animate={{ cx: [10, 210], opacity: [0.4, 1, 0.4] }}
                          transition={{
                            duration: 2.2,
                            delay: 0.85,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </svg>
                  </div>

                  <div className="hidden items-center gap-2 rounded-xl border border-td-aqua/30 bg-td-panel px-3 py-1.5 text-[11.5px] font-medium text-td-ink sm:flex">
                    <span className="h-2 w-2 rounded-full bg-td-aqua" />
                    <span>Outcome</span>
                  </div>
                </div>
              </div>

              {/* Active Stage Live Services & Outcome */}
              <div className="p-6 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.number}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.25,
                      ease: EASE_OUT_EXPO,
                    }}
                  >
                    <h3 className="text-[22px] font-medium tracking-[-0.02em] text-td-ink">
                      {activeStage.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-td-ink/72">
                      {activeStage.summary}
                    </p>

                    <div className="mt-6">
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-td-ink/50">
                        Included Services In Stage {activeStage.number}
                      </span>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {stageServices.map((svc) => (
                          <Link
                            key={svc.slug}
                            href={`/services/${svc.slug}`}
                            className="group flex items-center justify-between gap-3 rounded-2xl border border-td-ink/[0.09] bg-td-bg/85 p-3 transition-all duration-200 hover:border-td-cyan/45 hover:bg-td-navy-alt"
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-td-ink/12 bg-td-panel p-1.5">
                                <ServiceLogoMark id={svc.logoId} className="size-full" />
                              </span>
                              <span className="min-w-0 text-[13px] font-medium leading-snug text-td-ink">
                                {svc.name}
                              </span>
                            </span>
                            <ChevronRight className="size-4 shrink-0 text-td-ink/38 transition-transform group-hover:translate-x-0.5 group-hover:text-td-cyan" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-td-cyan/22 bg-td-bg/75 p-4">
                      <p className="min-w-0 flex-1 text-[13px] leading-snug text-td-ink/75">
                        <strong className="font-medium text-td-cyan">Outcome: </strong>
                        {activeStage.outcome}
                      </p>
                      <Link
                        href="/contact"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-td-ink px-4 py-2 text-[12.5px] font-medium text-td-btn-ink transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <span>Discuss Stage {activeStage.number}</span>
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Ambient Closing Consultation Banner */}
      <section
        aria-label="Start a project with Techno Dorbit"
        className="relative overflow-hidden bg-td-bg py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] border border-td-cyan/24 bg-gradient-to-b from-td-navy-alt/95 to-td-panel/98 px-5 py-12 text-center shadow-[var(--td-card-shadow)] sm:px-12 sm:py-16">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/65 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 65% 75% at 50% 0%, rgba(var(--td-cyan-rgb), 0.14) 0%, transparent 72%)",
              }}
            />

            <div className="relative z-10 mx-auto max-w-[740px]">
              <h2 className="text-balance text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-td-ink sm:text-[40px] lg:text-[46px]">
                Ready to build something reliable for your business?
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-td-ink/70 sm:text-[16.5px]">
                Tell us which services you need—whether a single project or a full digital transformation across web, software, branding and marketing.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/contact"
                  className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-td-ink px-6 text-[15px] font-medium text-td-btn-ink shadow-[0_14px_34px_rgba(3,7,18,0.28)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(var(--td-cyan-rgb),0.28)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-td-cyan via-td-aqua to-td-cyan opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  />
                  <span className="relative z-10 flex items-center gap-2 transition-colors group-hover:text-td-btn-ink">
                    <span>Start a Project</span>
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Link>

                <a
                  href={FOOTER_BRAND.emailHref}
                  className="inline-flex h-12 max-w-full items-center justify-center gap-2 rounded-full border border-td-ink/14 bg-td-panel px-4 text-[14px] font-medium text-td-ink transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-cyan sm:px-5 sm:text-[14.5px]"
                >
                  <Mail className="size-4 text-td-cyan" aria-hidden="true" />
                  <span>{FOOTER_BRAND.email}</span>
                </a>

                {getContactPhones().map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-td-ink/14 bg-td-panel px-5 text-[14.5px] font-medium text-td-aqua transition-colors duration-200 hover:border-td-aqua/45"
                  >
                    <Phone className="size-4" aria-hidden="true" />
                    <span>{item.number}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
