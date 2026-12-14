"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CheckCircle2,
  ChevronRight,
  FileText,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { HeroCanvas } from "@/components/HeroCanvas";
import {
  ClosingConsultBanner,
  EASE_OUT_EXPO,
  SplitHeading,
} from "@/components/KineticPrimitives";
import { FOOTER_BRAND } from "@/lib/closing";
import { getContactPhones } from "@/lib/contactNumbers";
import { POLICY_LINKS, type PolicyDocument } from "@/lib/policies";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

export function PolicyPageShowcase({ policy }: { policy: PolicyDocument }) {
  const reducedMotion = useReducedMotionPreference();
  const progressRef = useRef<number>(0.42);
  const heroWrapRef = useRef<HTMLElement | null>(null);
  const [activeClauseId, setActiveClauseId] = useState<string>(
    policy.clauses[0]?.id ?? ""
  );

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

  const jumpToClause = (clauseId: string) => {
    setActiveClauseId(clauseId);
    const el = document.getElementById(clauseId);
    if (el) {
      el.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="relative overflow-x-clip bg-td-bg text-td-ink">
      {/* 1. WebGL Aurora Policy Header */}
      <section
        ref={heroWrapRef}
        aria-labelledby="policy-hero-heading"
        className="relative overflow-hidden bg-td-bg pt-32 pb-16 sm:pt-40 sm:pb-22"
      >
        <HeroCanvas progressRef={progressRef} reducedMotion={reducedMotion} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-td-bg via-td-bg/85 to-transparent"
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
                <ChevronRight
                  className="size-3.5 text-td-ink/38"
                  aria-hidden="true"
                />
                <span className="text-td-ink/88">{policy.navLabel}</span>
              </li>
            </ol>
          </nav>

          <div className="mx-auto flex max-w-[860px] flex-col items-center text-center">
            <span className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-td-ink/14 bg-td-bg/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-td-cyan backdrop-blur-md sm:text-[12px]">
              <ShieldCheck className="size-3.5 shrink-0 text-td-aqua" />
              <span>{policy.eyebrow}</span>
            </span>

            <SplitHeading
              id="policy-hero-heading"
              as="h1"
              reducedMotion={reducedMotion}
              className="text-balance text-[36px] font-normal leading-[1.06] tracking-[-0.038em] text-td-ink sm:text-[52px] lg:text-[60px]"
            >
              {policy.title}
            </SplitHeading>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.68,
                delay: reducedMotion ? 0 : 0.18,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-5 max-w-[680px] text-[15.5px] leading-[1.7] text-td-ink/78 sm:text-[18px]"
            >
              {policy.subtitle}
            </motion.p>

            <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-full border border-td-ink/12 bg-td-panel/80 px-4 py-2 text-[12px] text-td-ink/72 backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-td-aqua" />
                <span>Last Updated: {policy.lastUpdated}</span>
              </span>
              <span className="hidden text-td-ink/28 sm:inline" aria-hidden="true">
                |
              </span>
              <span>India &amp; International Clients</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Policy Navigation Sidebar + Numbered Legal Clauses */}
      <section
        aria-label={`${policy.title} details`}
        className="relative border-t border-td-ink/[0.08] bg-td-bg py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,3.7fr)_minmax(0,8.3fr)] lg:items-start lg:gap-12">
            {/* Sticky Sidebar: Clause Jump + All Policy Switcher + Direct Help */}
            <aside
              data-lenis-prevent
              className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-112px)] lg:overflow-y-auto lg:pr-1 xl:space-y-5 xl:top-28 xl:max-h-none xl:overflow-visible xl:pr-0"
            >
              {/* On This Page */}
              <div className="overflow-hidden rounded-[22px] border border-td-ink/[0.1] bg-td-panel p-5 shadow-[var(--td-card-shadow)]">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                  On This Page
                </p>
                <ul className="mt-3.5 space-y-1">
                  {policy.clauses.map((clause) => {
                    const active = activeClauseId === clause.id;
                    return (
                      <li key={clause.id}>
                        <button
                          type="button"
                          onClick={() => jumpToClause(clause.id)}
                          className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                            active
                              ? "bg-td-navy-alt font-medium text-td-cyan"
                              : "text-td-ink/72 hover:bg-td-bg/80 hover:text-td-ink"
                          }`}
                        >
                          <span className="mt-0.5 shrink-0 text-[11px] font-semibold tabular-nums opacity-65">
                            {clause.number}
                          </span>
                          <span className="min-w-0 flex-1 leading-snug">
                            {clause.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Switch Across All 5 Policy Pages */}
              <div className="overflow-hidden rounded-[22px] border border-td-ink/[0.1] bg-td-panel p-5 shadow-[var(--td-card-shadow)]">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-td-aqua">
                  All Company Policies
                </p>
                <nav aria-label="Company policy documents" className="mt-3.5">
                  <ul className="space-y-1">
                    {POLICY_LINKS.map((item) => {
                      const isCurrent = item.slug === policy.slug;
                      return (
                        <li key={item.slug}>
                          <Link
                            href={item.href}
                            className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-[13.5px] transition-colors ${
                              isCurrent
                                ? "border border-td-cyan/35 bg-td-navy-alt font-medium text-td-cyan"
                                : "text-td-ink/76 hover:bg-td-bg/80 hover:text-td-ink"
                            }`}
                          >
                            <span className="inline-flex items-center gap-2">
                              <FileText className="size-3.5 shrink-0 opacity-75" />
                              <span>{item.label}</span>
                            </span>
                            <ChevronRight className="size-3.5 shrink-0 opacity-50" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              {/* Direct Compliance Contact */}
              <div className="overflow-hidden rounded-[22px] border border-td-cyan/22 bg-td-navy/60 p-5">
                <p className="text-[13.5px] font-medium text-td-ink">
                  Compliance &amp; Legal Inquiries
                </p>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-td-ink/66">
                  {policy.effectiveSummary}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={FOOTER_BRAND.emailHref}
                    className="inline-flex items-center gap-2 text-[13px] font-medium text-td-cyan hover:text-td-aqua"
                  >
                    <Mail className="size-3.5 shrink-0" />
                    <span>{FOOTER_BRAND.email}</span>
                  </a>
                  {getContactPhones().map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-td-aqua hover:text-td-cyan"
                    >
                      <Phone className="size-3.5 shrink-0" />
                      <span>{item.number}</span>
                    </a>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main Structured Legal Reading Column */}
            <div className="min-w-0 space-y-5">
              {policy.clauses.map((clause, idx) => (
                <motion.article
                  key={clause.id}
                  id={clause.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.5,
                    delay: reducedMotion ? 0 : Math.min(idx * 0.05, 0.2),
                    ease: EASE_OUT_EXPO,
                  }}
                  onMouseEnter={() => setActiveClauseId(clause.id)}
                  className="relative scroll-mt-28 overflow-hidden rounded-[24px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)] sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/50 to-transparent"
                  />

                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-xl border border-td-cyan/30 bg-td-cyan/10 px-2.5 text-[12px] font-semibold tabular-nums text-td-cyan">
                      {clause.number}
                    </span>
                    <h2 className="text-[20px] font-medium tracking-[-0.02em] text-td-ink sm:text-[23px]">
                      {clause.title}
                    </h2>
                  </div>

                  <div className="mt-4 space-y-3.5 text-[15px] leading-[1.76] text-td-ink/76 sm:text-[15.5px]">
                    {clause.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {clause.bullets && clause.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2.5 border-t border-td-ink/[0.08] pt-4">
                      {clause.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-[14.5px] leading-[1.68] text-td-ink/84"
                        >
                          <CheckCircle2
                            className="mt-1 size-4 shrink-0 text-td-aqua"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {clause.highlight && (
                    <div className="mt-5 rounded-2xl border border-td-cyan/28 bg-td-navy/65 p-4 text-[14px] leading-[1.68] text-td-ink/88">
                      <span className="font-semibold text-td-cyan">
                        Key Safeguard:{" "}
                      </span>
                      <span>{clause.highlight}</span>
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingConsultBanner
        heading="Questions about our policies or terms?"
        subtitle="Need a project NDA, scope clarity or GST/international billing terms before getting started? Write directly to our team anytime."
      />
    </div>
  );
}
