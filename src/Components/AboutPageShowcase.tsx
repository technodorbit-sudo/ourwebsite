"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Compass,
  Cpu,
  Eye,
  Globe2,
  HardDrive,
  KeyRound,
  Layers,
  Mail,
  Phone,
  Plus,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { HeroCanvas } from "@/components/HeroCanvas";
import {
  EASE_OUT_EXPO,
  SplitHeading,
  TiltGlassCard,
} from "@/components/KineticPrimitives";
import { ASSURANCE_PILLARS, type AssuranceIconId } from "@/lib/assurance";
import { FOOTER_BRAND } from "@/lib/closing";
import { getContactPhones } from "@/lib/contactNumbers";
import { ABOUT_PAGE_COPY } from "@/lib/innerPages";
import { MARQUEE_PARTNERS } from "@/lib/marquee";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

const ASSURANCE_META: Record<
  string,
  { badge: string; highlights: readonly string[] }
> = {
  "source-ownership": {
    badge: "Your Brand · Your Code",
    highlights: [
      "Full custom code & store ownership",
      "Logos, prints & 2D video master files",
      "Zero lock-in on domains or ad accounts",
    ],
  },
  "security-built-in": {
    badge: "Performance & Security",
    highlights: [
      "Mobile-first responsive layouts",
      "HTTPS protection & clean database schemas",
      "Pre-launch cross-device testing",
    ],
  },
  "role-based-access": {
    badge: "Plain Business Clarity",
    highlights: [
      "Zero confusing technical jargon",
      "Interactive milestone previews",
      "Direct communication with builders",
    ],
  },
  "clean-docs-support": {
    badge: "Post-Launch Partnership",
    highlights: [
      "Technical & ongoing SEO tuning",
      "Google & Meta Ads campaign support",
      "Feature upgrades & brand updates",
    ],
  },
};

function PillarBadgeIcon({ idx }: { idx: number }) {
  const cls = "size-5";
  if (idx === 0) return <Globe2 className={cls} strokeWidth={1.6} />;
  if (idx === 1) return <Cpu className={cls} strokeWidth={1.6} />;
  return <Sparkles className={cls} strokeWidth={1.6} />;
}

function ValueBadgeIcon({ idx }: { idx: number }) {
  const cls = "size-5";
  if (idx === 0) return <Compass className={cls} strokeWidth={1.6} />;
  if (idx === 1) return <Cpu className={cls} strokeWidth={1.6} />;
  if (idx === 2) return <ShieldCheck className={cls} strokeWidth={1.6} />;
  return <Layers className={cls} strokeWidth={1.6} />;
}

function AssuranceBadgeIcon({ id }: { id: AssuranceIconId }) {
  const cls = "size-5";
  if (id === "ownership") return <HardDrive className={cls} strokeWidth={1.55} />;
  if (id === "security") return <ShieldCheck className={cls} strokeWidth={1.55} />;
  if (id === "access") return <KeyRound className={cls} strokeWidth={1.55} />;
  return <ScrollText className={cls} strokeWidth={1.55} />;
}

export function AboutPageShowcase() {
  const reducedMotion = useReducedMotionPreference();
  const progressRef = useRef<number>(0.45);
  const heroWrapRef = useRef<HTMLElement | null>(null);

  const [activeValueIndex, setActiveValueIndex] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [activeAssuranceIndex, setActiveAssuranceIndex] = useState(0);

  // Drive gentle HeroCanvas illumination reaction as visitor scrolls past Hero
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

  const activeStep =
    ABOUT_PAGE_COPY.steps[activeStepIndex] ?? ABOUT_PAGE_COPY.steps[0];

  return (
    <div className="relative overflow-x-clip bg-td-bg text-td-ink">
      {/* 1. Full-Width Centered WebGL Aurora Hero Banner */}
      <section
        ref={heroWrapRef}
        aria-labelledby="about-hero-heading"
        className="relative overflow-hidden bg-td-bg pt-28 pb-14 sm:pt-30 sm:pb-16 xl:pt-38 xl:pb-24"
      >
        <HeroCanvas progressRef={progressRef} reducedMotion={reducedMotion} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-td-bg via-td-bg/85 to-transparent"
        />

        <div className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-4 flex justify-center sm:mb-5 xl:mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-td-ink/60">
              <li className="inline-flex items-center gap-1.5">
                <Link href="/" className="transition-colors hover:text-td-cyan">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="size-3.5 text-td-ink/38" aria-hidden="true" />
                <span className="text-td-ink/88">About Us</span>
              </li>
            </ol>
          </nav>

          {/* Centered Editorial Hero Typography directly over WebGL Aurora */}
          <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
            <span className="mb-3.5 inline-flex max-w-full items-center gap-2 rounded-full border border-td-ink/14 bg-td-bg/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-td-cyan backdrop-blur-md sm:mb-4 sm:text-[12px] xl:mb-6">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-td-aqua" aria-hidden="true" />
              <span>{ABOUT_PAGE_COPY.eyebrow}</span>
            </span>

            <SplitHeading
              id="about-hero-heading"
              as="h1"
              reducedMotion={reducedMotion}
              className="text-balance text-[34px] font-normal leading-[1.06] tracking-[-0.038em] text-td-ink sm:text-[44px] lg:text-[48px] xl:text-[62px]"
            >
              {ABOUT_PAGE_COPY.headline}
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
              {ABOUT_PAGE_COPY.description}
            </motion.p>

            {/* Verified Partner Capabilities Highlight Strip */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.65,
                delay: reducedMotion ? 0 : 0.3,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-6 grid w-full max-w-[660px] grid-cols-3 gap-2 sm:gap-4 xl:mt-8"
            >
              <div className="rounded-2xl border border-td-ink/12 bg-td-panel/78 px-2.5 py-3 backdrop-blur-md sm:px-5 sm:py-3.5">
                <p className="whitespace-nowrap text-[15.5px] font-medium tracking-tight text-td-cyan sm:text-[24px]">
                  Full-Stack
                </p>
                <p className="mt-0.5 text-[10.5px] leading-[1.35] text-td-ink/65 sm:text-[12px]">
                  Web, CRM &amp; Marketing
                </p>
              </div>
              <div className="rounded-2xl border border-td-ink/12 bg-td-panel/78 px-2.5 py-3 backdrop-blur-md sm:px-5 sm:py-3.5">
                <p className="whitespace-nowrap text-[15.5px] font-medium tracking-tight text-td-aqua sm:text-[24px]">
                  100%
                </p>
                <p className="mt-0.5 text-[10.5px] leading-[1.35] text-td-ink/65 sm:text-[12px]">
                  Asset Ownership
                </p>
              </div>
              <div className="rounded-2xl border border-td-ink/12 bg-td-panel/78 px-2.5 py-3 backdrop-blur-md sm:px-5 sm:py-3.5">
                <p className="whitespace-nowrap text-[15.5px] font-medium tracking-tight text-td-ink sm:text-[24px]">
                  Global
                </p>
                <p className="mt-0.5 text-[10.5px] leading-[1.35] text-td-ink/65 sm:text-[12px]">
                  India &amp; Worldwide
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.72,
                delay: reducedMotion ? 0 : 0.38,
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
                href="/services"
                className="inline-flex h-12 items-center justify-center rounded-full border border-td-ink/14 bg-td-panel/85 px-7 text-[14.5px] font-medium text-td-ink/86 backdrop-blur-md transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-cyan"
              >
                Explore All 10 Services
              </Link>
            </motion.div>

            {/* Subtle animated scroll anchor into Vision, Mission & Values */}
            <motion.a
              href="#vision-mission-values"
              animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
              className="mt-6 inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-ink/52 transition-colors hover:text-td-cyan xl:mt-10"
            >
              <span>Our Vision, Mission &amp; Values</span>
              <ArrowDown className="size-3.5 text-td-cyan" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* 2. Kinetic Business Segments Marquee Strip */}
      <div className="border-y border-td-ink/[0.06] bg-td-deep/75 py-6">
        <div className="mx-auto max-w-[1440px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <ul
            className={`flex w-max items-center gap-3 ${
              reducedMotion ? "" : "animate-td-marquee hover:[animation-play-state:paused]"
            }`}
          >
            {[0, 1].map((pass) =>
              MARQUEE_PARTNERS.map((item) => (
                <li
                  key={`${pass}-${item.id}`}
                  aria-hidden={pass === 1}
                  className="inline-flex items-center gap-2.5 rounded-full border border-td-ink/10 bg-td-panel px-4 py-2 text-[13px] text-td-ink/82"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-td-aqua" aria-hidden="true" />
                  <span className="font-medium text-td-ink">{item.name}</span>
                  <span className="text-td-ink/35">|</span>
                  <span className="text-td-cyan">{item.sector}</span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      {/* 3. Our Vision, Mission & Core Values */}
      <section
        id="vision-mission-values"
        aria-labelledby="vision-mission-heading"
        className="relative overflow-hidden bg-td-bg pt-20 pb-10 sm:pt-28 sm:pb-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
          style={{
            background:
              "radial-gradient(ellipse 68% 48% at 22% 18%, rgba(var(--td-cyan-rgb), 0.08), rgba(var(--td-orbit-rgb), 0.04) 55%, transparent 80%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-td-aqua" aria-hidden="true" />
                <span>Purpose &amp; Principles</span>
              </span>
              <SplitHeading
                id="vision-mission-heading"
                reducedMotion={reducedMotion}
                className="mt-3 max-w-[20ch] text-[32px] font-normal leading-[1.08] tracking-[-0.035em] text-td-ink sm:text-[44px] lg:text-[50px]"
              >
                {ABOUT_PAGE_COPY.visionMissionHeading}
              </SplitHeading>
            </div>
            <p className="max-w-[480px] text-[16px] leading-[1.65] text-td-ink/68">
              {ABOUT_PAGE_COPY.visionMissionSubtitle}
            </p>
          </div>

          {/* Vision & Mission Signature 3D Tilt Spotlight Cards */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <TiltGlassCard
              delay={0.04}
              reducedMotion={reducedMotion}
              className="justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-td-cyan/28 bg-td-cyan/10 px-3.5 py-1 text-[11.5px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                    <Eye className="size-3.5" />
                    <span>{ABOUT_PAGE_COPY.vision.label}</span>
                  </span>
                  <span className="text-[12px] font-medium tabular-nums text-td-ink/38">
                    01
                  </span>
                </div>

                <h3 className="mt-7 text-[23px] font-medium leading-[1.24] tracking-[-0.025em] text-td-ink sm:text-[26px]">
                  {ABOUT_PAGE_COPY.vision.headline}
                </h3>
                <p className="mt-3.5 text-[15px] leading-[1.7] text-td-ink/70">
                  {ABOUT_PAGE_COPY.vision.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-td-ink/[0.08] pt-4 text-[12.5px] text-td-ink/60">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-td-cyan" />
                  <span>Serving India &amp; Global Markets</span>
                </span>
                <span className="font-medium text-td-cyan">Long-Term Focus</span>
              </div>
            </TiltGlassCard>

            <TiltGlassCard
              delay={0.12}
              reducedMotion={reducedMotion}
              className="justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-td-aqua/28 bg-td-aqua/10 px-3.5 py-1 text-[11.5px] font-medium uppercase tracking-[0.12em] text-td-aqua">
                    <Target className="size-3.5" />
                    <span>{ABOUT_PAGE_COPY.mission.label}</span>
                  </span>
                  <span className="text-[12px] font-medium tabular-nums text-td-ink/38">
                    02
                  </span>
                </div>

                <h3 className="mt-7 text-[23px] font-medium leading-[1.24] tracking-[-0.025em] text-td-ink sm:text-[26px]">
                  {ABOUT_PAGE_COPY.mission.headline}
                </h3>
                <p className="mt-3.5 text-[15px] leading-[1.7] text-td-ink/70">
                  {ABOUT_PAGE_COPY.mission.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-td-ink/[0.08] pt-4 text-[12.5px] text-td-ink/60">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-td-aqua" />
                  <span>Integrated Digital Services</span>
                </span>
                <span className="font-medium text-td-aqua">One Accountable Team</span>
              </div>
            </TiltGlassCard>
          </div>

          {/* Interactive Core Values Showcase */}
          <div className="mt-10 rounded-[28px] border border-td-ink/[0.09] bg-td-panel/80 p-6 shadow-[var(--td-card-shadow)] backdrop-blur-md sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                  Our Core Values
                </span>
                <h3 className="mt-1 text-[22px] font-medium tracking-[-0.025em] text-td-ink sm:text-[26px]">
                  {ABOUT_PAGE_COPY.valuesHeading}
                </h3>
              </div>
              <span className="text-[12.5px] text-td-ink/55">
                Principles across code, design &amp; campaigns
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ABOUT_PAGE_COPY.values.map((val, idx) => {
                const active = idx === activeValueIndex;
                return (
                  <motion.button
                    key={val.number}
                    type="button"
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.5,
                      delay: reducedMotion ? 0 : idx * 0.06,
                      ease: EASE_OUT_EXPO,
                    }}
                    onMouseEnter={() => setActiveValueIndex(idx)}
                    onFocus={() => setActiveValueIndex(idx)}
                    onClick={() => setActiveValueIndex(idx)}
                    aria-pressed={active}
                    className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                      active
                        ? "border-td-cyan/48 bg-td-navy-alt shadow-[0_14px_34px_rgba(var(--td-cyan-rgb),0.14)]"
                        : "border-td-ink/[0.08] bg-td-bg/70 hover:border-td-cyan/28"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="coreValueTopBar"
                        transition={{
                          duration: reducedMotion ? 0 : 0.28,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-td-cyan via-td-aqua to-td-cyan"
                      />
                    )}

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                            active
                              ? "border-td-cyan/40 bg-td-cyan/15 text-td-cyan"
                              : "border-td-ink/10 bg-td-panel text-td-aqua/80 group-hover:text-td-cyan"
                          }`}
                        >
                          <ValueBadgeIcon idx={idx} />
                        </span>
                        <span className="text-[12px] font-medium tabular-nums text-td-ink/42">
                          {val.number}
                        </span>
                      </div>

                      <h4 className="mt-5 text-[17.5px] font-medium tracking-[-0.02em] text-td-ink">
                        {val.title}
                      </h4>
                      <p className="mt-2 text-[13.5px] leading-[1.62] text-td-ink/68">
                        {val.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. How We Help Businesses Move Forward (3D Tilt Cards) */}
      <section className="relative bg-td-bg py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <SplitHeading
              reducedMotion={reducedMotion}
              className="max-w-[18ch] text-[32px] font-normal leading-[1.08] tracking-[-0.035em] text-td-ink sm:text-[44px] lg:text-[52px]"
            >
              {ABOUT_PAGE_COPY.pillarsHeading}
            </SplitHeading>
            <p className="max-w-[460px] text-[16px] leading-[1.65] text-td-ink/66">
              Our goal is to be a dependable long-term digital technology and creative partner for ambitious businesses across India and worldwide.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-6">
            {ABOUT_PAGE_COPY.pillars.map((pillar, idx) => (
              <TiltGlassCard
                key={pillar.title}
                delay={idx * 0.08}
                reducedMotion={reducedMotion}
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl border border-td-cyan/25 bg-td-cyan/10 text-td-cyan">
                    <PillarBadgeIcon idx={idx} />
                  </span>
                  <span className="text-[12px] font-medium tabular-nums text-td-ink/38">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-10 text-[21px] font-medium tracking-[-0.02em] text-td-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-td-ink/68">
                  {pillar.description}
                </p>
              </TiltGlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Partnership Blueprint & Live Window + Audience Scope */}
      <section
        id="process"
        className="relative border-y border-td-ink/[0.08] bg-td-deep py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[400px]"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 75% 20%, rgba(var(--td-cyan-rgb), 0.09), rgba(var(--td-orbit-rgb), 0.05) 55%, transparent 80%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-start lg:gap-16">
            {/* Interactive Process Steps */}
            <div>
              <SplitHeading
                reducedMotion={reducedMotion}
                className="max-w-[16ch] text-[30px] font-normal leading-[1.1] tracking-[-0.03em] text-td-ink sm:text-[42px]"
              >
                {ABOUT_PAGE_COPY.processHeading}
              </SplitHeading>
              <p className="mt-3.5 max-w-[490px] text-[15.5px] leading-[1.65] text-td-ink/68">
                {ABOUT_PAGE_COPY.processSubtitle}
              </p>

              <div className="relative mt-9 flex flex-col gap-3.5">
                {ABOUT_PAGE_COPY.steps.map((step, idx) => {
                  const active = idx === activeStepIndex;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      aria-expanded={active}
                      className={`group relative flex w-full cursor-pointer items-start gap-4 rounded-[22px] border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                        active
                          ? "border-td-cyan/45 bg-td-panel shadow-[0_16px_42px_rgba(var(--td-cyan-rgb),0.12)]"
                          : "border-td-ink/[0.08] bg-td-panel/55 opacity-75 hover:border-td-ink/20 hover:opacity-100"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold transition-all duration-300 ${
                          active
                            ? "bg-gradient-to-br from-td-cyan to-td-aqua text-td-btn-ink shadow-[0_0_20px_rgba(var(--td-cyan-rgb),0.45)]"
                            : "border border-td-ink/14 bg-td-navy-alt text-td-ink/75"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[18px] font-medium text-td-ink">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-[14px] leading-[1.62] text-td-ink/68">
                          {step.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive Partnership Preview + Who We Serve */}
            <div className="flex flex-col gap-6 lg:pt-2">
              <div className="relative overflow-hidden rounded-[24px] border border-td-ink/12 bg-td-panel shadow-[var(--td-card-shadow)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/60 to-transparent"
                />
                <div className="flex h-11 items-center justify-between border-b border-td-ink/[0.07] px-5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-td-ink/16" />
                    <span className="size-2.5 rounded-full bg-td-ink/16" />
                    <span className="size-2.5 rounded-full bg-td-ink/16" />
                  </div>
                  <span className="text-[12px] font-medium text-td-ink/52">
                    Stage {activeStep.number} Overview
                  </span>
                </div>

                <div className="p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep.number}
                      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: reducedMotion ? 0 : 0.25 }}
                    >
                      <span className="inline-flex items-center gap-2 rounded-full border border-td-cyan/30 bg-td-cyan/10 px-3 py-1 text-[11.5px] font-medium text-td-cyan">
                        Phase {activeStep.number}
                      </span>
                      <h3 className="mt-4 text-[21px] font-medium text-td-ink">
                        {activeStep.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.68] text-td-ink/72">
                        {activeStep.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Progress Step Indicator Bar */}
                  <div className="mt-6 flex items-center gap-2">
                    {ABOUT_PAGE_COPY.steps.map((s, i) => (
                      <button
                        key={s.number}
                        type="button"
                        aria-label={`Jump to ${s.title}`}
                        onClick={() => setActiveStepIndex(i)}
                        className={`h-1.5 flex-1 cursor-pointer rounded-full transition-all duration-300 ${
                          i <= activeStepIndex ? "bg-td-cyan" : "bg-td-ink/12"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)]">
                <h3 className="text-[20px] font-medium tracking-[-0.02em] text-td-ink">
                  {ABOUT_PAGE_COPY.audienceHeading}
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {ABOUT_PAGE_COPY.audienceList.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-td-ink/82"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-td-aqua"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Techno Dorbit (Interactive Kinetic Shutter Deck) */}
      <section
        id="why-techno-dorbit"
        aria-labelledby="why-choose-heading"
        className="relative bg-td-bg pt-20 pb-12 sm:pt-28 sm:pb-16"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-td-aqua" aria-hidden="true" />
                <span>The Techno Dorbit Advantage</span>
              </span>
              <SplitHeading
                id="why-choose-heading"
                reducedMotion={reducedMotion}
                className="mt-3 max-w-[18ch] text-[32px] font-normal leading-[1.08] tracking-[-0.035em] text-td-ink sm:text-[44px] lg:text-[52px]"
              >
                Why ambitious teams choose Techno Dorbit
              </SplitHeading>
            </div>
            <p className="max-w-[460px] text-[16px] leading-[1.65] text-td-ink/66">
              Honest timelines, full asset ownership and one integrated studio keeping your digital technology and marketing aligned.
            </p>
          </div>

          {/* Interactive Expanding Architectural Shutter Deck */}
          <div className="mt-12 flex flex-col gap-3 lg:h-[420px] lg:flex-row">
            {ASSURANCE_PILLARS.map((pillar, idx) => {
              const active = idx === activeAssuranceIndex;
              const meta = ASSURANCE_META[pillar.id] ?? {
                badge: "Studio Guarantee",
                highlights: [],
              };
              const num = `0${idx + 1}`;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveAssuranceIndex(idx)}
                  onFocus={() => setActiveAssuranceIndex(idx)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") {
                      setActiveAssuranceIndex(idx);
                    }
                  }}
                  aria-expanded={active}
                  className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border p-5 text-left transition-[flex-grow,border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan xl:p-6 ${
                    active
                      ? "border-td-cyan/50 bg-td-navy-alt shadow-[0_24px_56px_-14px_rgba(var(--td-cyan-rgb),0.22)] lg:flex-[2.25]"
                      : "border-td-ink/[0.09] bg-td-panel/72 hover:border-td-cyan/30 hover:bg-td-panel lg:flex-[0.88]"
                  }`}
                >
                  {/* Animated glowing top accent rail on expanded panel */}
                  {active && (
                    <motion.span
                      layoutId="assuranceActiveRail"
                      transition={{
                        duration: reducedMotion ? 0 : 0.35,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-td-cyan via-td-aqua to-td-cyan"
                    />
                  )}

                  {/* Subtle radial aurora backdrop behind active shutter */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      background:
                        "radial-gradient(65% 65% at 88% 12%, rgba(var(--td-cyan-rgb), 0.14), rgba(var(--td-orbit-rgb), 0.06) 55%, transparent 80%)",
                    }}
                  />

                  {/* Top Chrome Header Row */}
                  <div className="relative z-10 flex w-full items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex size-11 shrink-0 items-center justify-center rounded-2xl border transition-colors duration-300 ${
                          active
                            ? "border-td-cyan/45 bg-td-cyan/15 text-td-cyan"
                            : "border-td-ink/12 bg-td-bg/85 text-td-aqua/85 group-hover:text-td-cyan"
                        }`}
                      >
                        <AssuranceBadgeIcon id={pillar.icon} />
                      </span>
                      {!active && (
                        <span className="text-[12px] font-medium tabular-nums text-td-ink/42 lg:hidden">
                          {num}
                        </span>
                      )}
                    </div>

                    {active ? (
                      <div className="flex items-center gap-2.5">
                        <span className="rounded-full border border-td-cyan/28 bg-td-cyan/10 px-3 py-1 text-[11px] font-medium text-td-cyan">
                          {meta.badge}
                        </span>
                        <span className="text-[13px] font-semibold tabular-nums text-td-ink/45">
                          {num}
                        </span>
                      </div>
                    ) : (
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-td-ink/12 bg-td-bg/70 text-td-ink/50 transition-all duration-300 group-hover:border-td-cyan/40 group-hover:text-td-cyan">
                        <Plus className="size-3.5" />
                      </span>
                    )}
                  </div>

                  {/* Middle + Bottom Content Zone */}
                  <div className="relative z-10 mt-6 lg:mt-0">
                    {active ? (
                      <motion.div
                        key={`open-${pillar.id}`}
                        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.3,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="w-full lg:max-w-[500px]"
                      >
                        <h3 className="text-[22px] font-medium leading-[1.2] tracking-[-0.025em] text-td-ink sm:text-[26px]">
                          {pillar.title}
                        </h3>
                        <p className="mt-3 text-[14.5px] leading-[1.68] text-td-ink/74 sm:text-[15px]">
                          {pillar.description}
                        </p>

                        <ul className="mt-5 grid gap-2 border-t border-td-ink/[0.08] pt-4 sm:grid-cols-1">
                          {meta.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 text-[13px] font-medium text-td-ink/86"
                            >
                              <CheckCircle2
                                className="size-4 shrink-0 text-td-aqua"
                                strokeWidth={2}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ) : (
                      <div className="mt-1 lg:mt-0">
                        <span className="hidden text-[30px] font-light tracking-[-0.04em] tabular-nums text-td-ink/22 lg:block">
                          {num}
                        </span>
                        <h3 className="mt-1 text-[17.5px] font-medium leading-[1.28] tracking-[-0.02em] text-td-ink/90 transition-colors group-hover:text-td-ink lg:mt-3 lg:text-[19px]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 hidden text-[12px] font-medium text-td-cyan/78 lg:block">
                          {meta.badge}
                        </p>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Ambient Closing Consultation Banner */}
      <section
        aria-label="Start a project with Techno Dorbit"
        className="relative overflow-hidden bg-td-bg pt-8 pb-20 sm:pt-12 sm:pb-28"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] border border-td-cyan/24 bg-gradient-to-b from-td-navy-alt/95 to-td-panel/98 px-6 py-14 text-center shadow-[var(--td-card-shadow)] sm:px-12 sm:py-16">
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
                Ready to partner with Techno Dorbit?
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-td-ink/70 sm:text-[16.5px]">
                Share your goals for a website, store, CRM, ERP, mobile app, SEO, graphic design or digital marketing campaign. We respond clearly for Indian and global clients.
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
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-td-ink/14 bg-td-panel px-5 text-[14.5px] font-medium text-td-ink transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-cyan"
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
