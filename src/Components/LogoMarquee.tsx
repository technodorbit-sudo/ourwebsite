"use client";

import { motion } from "framer-motion";
import {
  MARQUEE_COPY,
  MARQUEE_PARTNERS,
  type MarqueePartner,
} from "@/lib/marquee";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

function PartnerMark({ partner }: { partner: MarqueePartner }) {
  switch (partner.id) {
    case "startups":
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <rect x="1.5" y="1.5" width="6" height="6" rx="1.5" fill="var(--td-cyan)" opacity="0.75" />
            <rect x="10.5" y="1.5" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.92" />
            <rect x="1.5" y="10.5" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.92" />
            <rect x="10.5" y="10.5" width="6" height="6" rx="1.5" fill="var(--td-aqua)" opacity="0.8" />
          </svg>
          <span className="text-[17px] font-medium tracking-[-0.02em]">
            {partner.name}
          </span>
        </span>
      );
    case "ecommerce":
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="6.25" stroke="var(--td-aqua)" strokeWidth="2.1" />
            <circle cx="9" cy="9" r="2" fill="currentColor" opacity="0.85" />
          </svg>
          <span className="text-[17px] font-medium tracking-[-0.02em]">
            {partner.name}
          </span>
        </span>
      );
    case "smb":
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true">
            <path
              d="M2 5.5C4.5 2.8 7 2.8 10 5.5C13 8.2 15.5 8.2 18 5.5"
              stroke="var(--td-cyan)"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M2 10.8C4.5 8.1 7 8.1 10 10.8C13 13.5 15.5 13.5 18 10.8"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[17px] font-medium tracking-[-0.02em]">
            {partner.name}
          </span>
        </span>
      );
    case "enterprise":
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="7" fill="currentColor" opacity="0.22" />
            <path d="M9 2A7 7 0 0 0 9 16Z" fill="var(--td-aqua)" />
          </svg>
          <span className="text-[17px] font-medium tracking-[-0.02em]">
            {partner.name}
          </span>
        </span>
      );
    case "india":
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="3.5" fill="var(--td-aqua)" />
            <circle cx="9" cy="9" r="6.8" stroke="var(--td-cyan)" strokeOpacity="0.65" strokeWidth="1.4" />
          </svg>
          <span className="text-[17px] font-medium tracking-[-0.02em]">
            {partner.name}
          </span>
        </span>
      );
    case "global":
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="6.5" stroke="var(--td-cyan)" strokeWidth="1.6" />
            <ellipse cx="9" cy="9" rx="3" ry="6.5" stroke="var(--td-aqua)" strokeWidth="1.4" />
            <path d="M2.5 9H15.5" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.3" />
          </svg>
          <span className="text-[17px] font-medium tracking-[-0.02em]">
            {partner.name}
          </span>
        </span>
      );
    case "b2b":
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path
              d="M3.5 5L9 14L14.5 5"
              stroke="var(--td-cyan)"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[17px] font-medium tracking-[-0.02em]">
            {partner.name}
          </span>
        </span>
      );
    case "brands":
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="3.5" fill="var(--td-orbit)" />
            <circle cx="9" cy="9" r="6.8" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 2.5" />
          </svg>
          <span className="text-[17px] font-medium tracking-[-0.02em]">
            {partner.name}
          </span>
        </span>
      );
    default:
      return (
        <span className="text-[17px] font-medium tracking-[-0.02em]">
          {partner.name}
        </span>
      );
  }
}

function PartnerCard({ partner }: { partner: MarqueePartner }) {
  return (
    <div className="group flex h-[60px] items-center gap-4 rounded-2xl border border-td-ink/[0.1] bg-gradient-to-b from-td-panel/90 to-td-card/95 px-5 text-td-ink/84 shadow-[inset_0_1px_0_rgba(244,248,255,0.06),0_10px_28px_rgba(3,7,18,0.12)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-td-cyan/40 hover:bg-td-navy hover:text-td-ink hover:shadow-[inset_0_1px_0_rgba(244,248,255,0.1),0_14px_34px_rgba(var(--td-cyan-rgb),0.14)] sm:h-[64px] sm:px-6">
      <PartnerMark partner={partner} />
      <span className="hidden h-3.5 w-px bg-td-ink/12 sm:inline-block" aria-hidden="true" />
      <span className="hidden text-[11px] font-normal tracking-[0.02em] text-td-ink/52 transition-colors duration-300 group-hover:text-td-cyan sm:inline-block">
        {partner.sector}
      </span>
    </div>
  );
}

export function LogoMarquee() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <section
      id="trusted-by"
      aria-label="Trusted by"
      className="relative z-10 overflow-hidden bg-td-bg pt-16 pb-24 sm:pt-20 sm:pb-36"
    >
      {/* Subtle architectural hairline divider & ambient glow stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mb-12 h-px max-w-[1360px] bg-gradient-to-r from-transparent via-td-cyan/25 to-transparent sm:mb-14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[220px] -translate-y-1/2"
        style={{
          background:
            "radial-gradient(ellipse 62% 75% at 50% 50%, rgba(var(--td-orbit-rgb), 0.12) 0%, rgba(var(--td-cyan-rgb), 0.06) 42%, transparent 78%)",
        }}
      />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: reducedMotion ? 0 : 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10"
      >
        <div className="flex flex-col items-center px-5 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-td-ink/12 bg-td-navy/65 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-td-cyan shadow-[inset_0_1px_0_rgba(244,248,255,0.06)]">
            <span className="h-1.5 w-1.5 rounded-full bg-td-aqua" aria-hidden="true" />
            {MARQUEE_COPY.badge}
          </span>
          <p className="mt-3.5 text-[14.5px] font-normal leading-[22px] text-td-ink/68 sm:text-[15px]">
            {MARQUEE_COPY.caption}
          </p>
        </div>

        {reducedMotion ? (
          <ul className="mx-auto mt-9 grid max-w-[1360px] grid-cols-2 gap-3 px-4 sm:grid-cols-4 sm:gap-4 sm:px-8 lg:px-12">
            {MARQUEE_PARTNERS.map((partner) => (
              <li key={partner.id}>
                <PartnerCard partner={partner} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mx-auto mt-9 max-w-[1440px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <ul className="animate-td-marquee flex w-max items-center py-2 hover:[animation-play-state:paused]">
              {[0, 1].map((pass) =>
                MARQUEE_PARTNERS.map((partner) => (
                  <li
                    key={`${pass}-${partner.id}`}
                    aria-hidden={pass === 1}
                    className="shrink-0 px-2 sm:px-2.5"
                  >
                    <PartnerCard partner={partner} />
                  </li>
                ))
              )}
            </ul>
          </div>
        )}
      </motion.div>
    </section>
  );
}
