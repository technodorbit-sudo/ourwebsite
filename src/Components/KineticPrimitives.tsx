"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { FOOTER_BRAND } from "@/lib/closing";
import { getContactPhones } from "@/lib/contactNumbers";
import { setupSplitHeadingReveal } from "@/lib/splitReveal";

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function TiltGlassCard({
  children,
  className = "",
  delay = 0,
  reducedMotion,
  layout = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  reducedMotion: boolean;
  layout?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    node.style.setProperty("--tilt-x", `${((0.5 - py) * 6.5).toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${((px - 0.5) * 6.5).toFixed(2)}deg`);
    node.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
    node.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    node.style.setProperty("--glare", "1");
  };

  const handlePointerLeave = () => {
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--glare", "0");
  };

  return (
    <motion.div
      layout={layout && !reducedMotion ? "position" : false}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{
        duration: reducedMotion ? 0 : 0.65,
        delay: reducedMotion ? 0 : delay,
        ease: EASE_OUT_EXPO,
      }}
      className="h-full min-w-0 [perspective:1100px]"
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`relative flex h-full flex-col overflow-hidden rounded-[24px] border border-td-ink/[0.1] bg-td-panel p-6 [transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] shadow-[var(--td-card-shadow)] transition-[transform,border-color,background-color] duration-300 ease-out hover:border-td-cyan/38 sm:p-7 ${className}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/60 to-transparent"
        />
        {children}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: "var(--glare, 0)",
            background:
              "radial-gradient(340px circle at var(--glare-x,50%) var(--glare-y,50%), rgba(var(--td-cyan-rgb), 0.13), transparent 62%)",
          }}
        />
      </div>
    </motion.div>
  );
}

export function SplitHeading({
  children,
  className = "",
  as = "h2",
  reducedMotion,
  id,
}: {
  children: string;
  className?: string;
  as?: "h1" | "h2";
  reducedMotion: boolean;
  id?: string;
}) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    return setupSplitHeadingReveal({
      heading: ref.current,
      reducedMotion,
      useScrollTrigger: as !== "h1",
      start: "top 86%",
      stagger: 0.036,
    });
  }, [as, children, reducedMotion]);

  const Tag = as;
  return (
    <Tag id={id} ref={ref} className={className}>
      {children}
    </Tag>
  );
}

export function ClosingConsultBanner({
  heading,
  subtitle,
}: {
  heading: string;
  subtitle: string;
}) {
  return (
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
              {heading}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-td-ink/70 sm:text-[16.5px]">
              {subtitle}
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
  );
}
