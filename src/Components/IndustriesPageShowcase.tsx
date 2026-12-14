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
  Briefcase,
  Building,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Factory,
  GraduationCap,
  HeartPulse,
  ShoppingCart,
  Sparkles,
} from "lucide-react";
import { HeroCanvas } from "@/components/HeroCanvas";
import {
  ClosingConsultBanner,
  EASE_OUT_EXPO,
  SplitHeading,
  TiltGlassCard,
} from "@/components/KineticPrimitives";
import { ServiceLogoMark } from "@/components/ServiceLogos";
import { SERVICE_DETAIL_PAGES } from "@/lib/innerPages";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

interface IndustryProfile {
  id: string;
  name: string;
  tagline: string;
  headline: string;
  description: string;
  icon: "shop" | "factory" | "health" | "edu" | "realestate" | "services";
  focusAreas: readonly string[];
  serviceSlugs: readonly string[];
}

const INDUSTRIES: readonly IndustryProfile[] = [
  {
    id: "retail",
    name: "Retail & D2C Brands",
    tagline: "High-converting commerce storefronts",
    headline: "Sell products clearly across India and international shipping zones",
    description:
      "Launch fast Shopify or WordPress stores paired with standout packaging/brand identity, product flyers, SEO visibility and Google & Meta shopping campaigns.",
    icon: "shop",
    focusAreas: [
      "Clean product catalogs, variants & mobile checkout UX",
      "UPI, Razorpay & multi-currency payment integrations",
      "Product promo creatives, ads & 2D showcase videos",
    ],
    serviceSlugs: [
      "shopify-development",
      "digital-marketing",
      "graphic-design-branding",
      "seo-services",
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing & B2B Trade",
    tagline: "Inventory, orders & dealer workflows",
    headline: "Replace scattered spreadsheets with integrated ERP & dealer portals",
    description:
      "Track stock movement, purchase approvals, B2B dealer pricing and dispatch updates accurately through bespoke ERP & CRM workflows plus professional corporate sites.",
    icon: "factory",
    focusAreas: [
      "Custom ERP inventory & workflow management",
      "B2B quote requests & customer CRM tracking",
      "Corporate catalogs, printed brochures & technical profiles",
    ],
    serviceSlugs: [
      "erp-development",
      "crm-development",
      "custom-website-development",
      "graphic-design-branding",
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare & Clinics",
    tagline: "Trust-first websites & patient bookings",
    headline: "Help patients discover your clinic and schedule effortlessly",
    description:
      "Build reassuring, mobile-friendly healthcare portals, WhatsApp appointment coordination, patient follow-up CRM records and local search visibility.",
    icon: "health",
    focusAreas: [
      "Mobile-responsive doctor & treatment directories",
      "Local & technical SEO for higher patient inquiries",
      "Structured follow-up systems & patient explainer graphics",
    ],
    serviceSlugs: [
      "wordpress-development",
      "seo-services",
      "crm-development",
      "animated-videos-motion-graphics",
    ],
  },
  {
    id: "education",
    name: "Education & EdTech",
    tagline: "Student inquiries, portals & explainers",
    headline: "Attract learners and simplify admissions across digital channels",
    description:
      "Connect clear course websites, lead CRM counselors, custom mobile student companions and engaging 2D animated explainer videos in one cohesive setup.",
    icon: "edu",
    focusAreas: [
      "Inquiry pipelines & admission counselor CRM boards",
      "2D animated course explainers & promotional videos",
      "Search & social campaigns built for admissions growth",
    ],
    serviceSlugs: [
      "custom-website-development",
      "application-development",
      "animated-videos-motion-graphics",
      "digital-marketing",
    ],
  },
  {
    id: "realestate",
    name: "Real Estate & Infrastructure",
    tagline: "Property showcases, brochures & CRM",
    headline: "Showcase developments and manage buyer inquiries seamlessly",
    description:
      "Pair visual project websites, architectural digital brochures and flyers with sales follow-up CRM systems and targeted Google & Meta Ads campaigns.",
    icon: "realestate",
    focusAreas: [
      "Property landing pages with structured site-visit requests",
      "Print brochures, flyers, pamphlets & motion walkthroughs",
      "Automated lead capture into sales team CRM",
    ],
    serviceSlugs: [
      "wordpress-development",
      "crm-development",
      "graphic-design-branding",
      "digital-marketing",
    ],
  },
  {
    id: "services",
    name: "Professional Services & SaaS",
    tagline: "Credible authority & scalable apps",
    headline: "Win discerning clients with tailored software and search presence",
    description:
      "Whether an international consultancy, logistics startup or software company, combine bespoke apps, clean brand positioning and technical SEO under one roof.",
    icon: "services",
    focusAreas: [
      "Custom web & mobile software engineering",
      "Technical SEO & authority positioning across markets",
      "Cohesive identity guidelines & promotional videos",
    ],
    serviceSlugs: [
      "custom-website-development",
      "application-development",
      "seo-services",
      "animated-videos-motion-graphics",
    ],
  },
];

function SectorIcon({ icon }: { icon: IndustryProfile["icon"] }) {
  const cls = "size-4.5";
  if (icon === "shop") return <ShoppingCart className={cls} strokeWidth={1.7} />;
  if (icon === "factory") return <Factory className={cls} strokeWidth={1.7} />;
  if (icon === "health") return <HeartPulse className={cls} strokeWidth={1.7} />;
  if (icon === "edu") return <GraduationCap className={cls} strokeWidth={1.7} />;
  if (icon === "realestate") return <Building className={cls} strokeWidth={1.7} />;
  return <Briefcase className={cls} strokeWidth={1.7} />;
}

export function IndustriesPageShowcase() {
  const reducedMotion = useReducedMotionPreference();
  const progressRef = useRef<number>(0.42);
  const heroWrapRef = useRef<HTMLElement | null>(null);
  const [activeId, setActiveId] = useState<string>(INDUSTRIES[0].id);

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

  const activeIndustry =
    INDUSTRIES.find((i) => i.id === activeId) ?? INDUSTRIES[0];
  const recommended = SERVICE_DETAIL_PAGES.filter((s) =>
    activeIndustry.serviceSlugs.includes(s.slug)
  );

  return (
    <div className="relative overflow-x-clip bg-td-bg text-td-ink">
      {/* 1. WebGL Aurora Hero */}
      <section
        ref={heroWrapRef}
        aria-labelledby="industries-hero-heading"
        className="relative overflow-hidden bg-td-bg pt-32 pb-20 sm:pt-40 sm:pb-28"
      >
        <HeroCanvas progressRef={progressRef} reducedMotion={reducedMotion} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-td-bg via-td-bg/85 to-transparent"
        />

        <div className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-8 flex justify-center">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-td-ink/60">
              <li className="inline-flex items-center gap-1.5">
                <Link href="/" className="transition-colors hover:text-td-cyan">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="size-3.5 text-td-ink/38" aria-hidden="true" />
                <span className="text-td-ink/88">Industries</span>
              </li>
            </ol>
          </nav>

          <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
            <span className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-td-ink/14 bg-td-bg/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-td-cyan backdrop-blur-md sm:text-[12px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-td-aqua" aria-hidden="true" />
              <span>INDUSTRIES WE SERVE</span>
            </span>

            <SplitHeading
              id="industries-hero-heading"
              as="h1"
              reducedMotion={reducedMotion}
              className="text-balance text-[36px] font-normal leading-[1.06] tracking-[-0.038em] text-td-ink sm:text-[54px] lg:text-[62px]"
            >
              Practical technology built for real-world businesses
            </SplitHeading>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.72,
                delay: reducedMotion ? 0 : 0.2,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-6 max-w-[700px] text-[16px] leading-[1.7] text-td-ink/78 sm:text-[18.5px]"
            >
              Every sector operates with different customer habits, compliance needs and daily workflows. See how Techno Dorbit pairs web, software, branding and marketing across industries in India and globally.
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : 0.25,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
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
                href="/services"
                className="inline-flex h-12 items-center justify-center rounded-full border border-td-ink/14 bg-td-panel/85 px-7 text-[14.5px] font-medium text-td-ink/86 backdrop-blur-md transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-cyan"
              >
                Explore Services
              </Link>
            </motion.div>

            <motion.a
              href="#industry-explorer"
              animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
              className="mt-10 inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-ink/52 transition-colors hover:text-td-cyan"
            >
              <span>Browse Sector Solutions</span>
              <ArrowDown className="size-3.5 text-td-cyan" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* 2. Interactive Industry Spotlight Explorer */}
      <section
        id="industry-explorer"
        aria-labelledby="industry-explorer-heading"
        className="relative border-y border-td-ink/[0.08] bg-td-deep py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                <Cpu className="size-3.5 text-td-aqua" />
                <span>Sector Playbooks</span>
              </span>
              <SplitHeading
                id="industry-explorer-heading"
                reducedMotion={reducedMotion}
                className="mt-3 max-w-[19ch] text-[32px] font-normal leading-[1.08] tracking-[-0.035em] text-td-ink sm:text-[44px]"
              >
                Tailored capability stacks across six core sectors
              </SplitHeading>
            </div>
            <p className="max-w-[460px] text-[16px] leading-[1.65] text-td-ink/68">
              Select a sector to view how websites, eCommerce, ERP/CRM systems and marketing combine into one cohesive setup.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,4.5fr)_minmax(0,7.5fr)] lg:items-start">
            {/* Left Sector Switcher Column */}
            <div
              role="tablist"
              aria-label="Industries served by Techno Dorbit"
              className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1"
            >
              {INDUSTRIES.map((sector) => {
                const active = sector.id === activeId;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(sector.id)}
                    className={`relative flex w-full cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                      active
                        ? "border-td-cyan/50 bg-td-panel shadow-[0_14px_34px_rgba(var(--td-cyan-rgb),0.14)]"
                        : "border-td-ink/[0.08] bg-td-panel/55 opacity-80 hover:border-td-cyan/28 hover:opacity-100"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="industryTabRail"
                        className="pointer-events-none absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-td-cyan to-td-aqua"
                      />
                    )}
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        active
                          ? "border-td-cyan/45 bg-td-cyan/15 text-td-cyan"
                          : "border-td-ink/12 bg-td-bg/85 text-td-aqua/80"
                      }`}
                    >
                      <SectorIcon icon={sector.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-medium text-td-ink">
                        {sector.name}
                      </span>
                      <span className="block truncate text-[12px] text-td-ink/56">
                        {sector.tagline}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Active Sector Blueprint Canvas */}
            <div className="min-w-0 overflow-hidden rounded-[26px] border border-td-cyan/24 bg-td-panel p-6 shadow-[var(--td-card-shadow)] sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndustry.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reducedMotion ? 0 : 0.25, ease: EASE_OUT_EXPO }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-td-ink/[0.08] pb-5">
                    <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                      <Sparkles className="size-3.5 text-td-aqua" />
                      <span>{activeIndustry.name}</span>
                    </span>
                    <span className="rounded-full border border-td-ink/10 bg-td-bg/80 px-3 py-1 text-[11px] font-medium text-td-ink/65">
                      India &amp; Global Delivery
                    </span>
                  </div>

                  <h3 className="mt-6 text-[23px] font-medium leading-[1.22] tracking-[-0.025em] text-td-ink sm:text-[28px]">
                    {activeIndustry.headline}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.68] text-td-ink/72">
                    {activeIndustry.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 rounded-2xl border border-td-ink/[0.08] bg-td-bg/70 p-4">
                    {activeIndustry.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 text-[13.5px] text-td-ink/86"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-td-aqua" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-td-ink/50">
                      Recommended Capabilities
                    </span>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {recommended.map((svc) => (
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

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-td-ink/[0.08] pt-5">
                    <Link
                      href={`/contact?service=${encodeURIComponent(activeIndustry.name)}`}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-td-ink px-6 text-[14px] font-medium text-td-btn-ink transition-colors hover:bg-td-cyan"
                    >
                      <span>Plan For {activeIndustry.name}</span>
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sector-Wide Cards Quick Overview */}
      <section className="relative bg-td-bg py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((sector, idx) => (
              <TiltGlassCard
                key={`card-${sector.id}`}
                delay={(idx % 3) * 0.06}
                reducedMotion={reducedMotion}
                className="justify-between"
              >
                <div>
                  <span className="inline-flex size-10 items-center justify-center rounded-xl border border-td-cyan/28 bg-td-cyan/10 text-td-cyan">
                    <SectorIcon icon={sector.icon} />
                  </span>
                  <h3 className="mt-6 text-[19px] font-medium text-td-ink">
                    {sector.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.62] text-td-ink/68">
                    {sector.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(sector.id);
                    document
                      .getElementById("industry-explorer")
                      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
                  }}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-medium text-td-cyan hover:text-td-aqua"
                >
                  <span>Inspect Sector Stack</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </TiltGlassCard>
            ))}
          </div>
        </div>
      </section>

      <ClosingConsultBanner
        heading="Operating in a specialized industry?"
        subtitle="We customize web platforms, internal software, branding and campaigns around your exact business rules across India and international markets."
      />
    </div>
  );
}
