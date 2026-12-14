import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { FOOTER_BRAND } from "@/lib/closing";
import { getContactPhones } from "@/lib/contactNumbers";

export function InnerCtaBanner({
  heading = "Ready to build something reliable for your business?",
  subtitle = "Share your goals with Techno Dorbit. Whether you are based in India or anywhere worldwide, our team will walk you through clear next steps.",
  serviceParam,
}: {
  heading?: string;
  subtitle?: string;
  serviceParam?: string;
}) {
  const contactHref = serviceParam
    ? `/contact?service=${encodeURIComponent(serviceParam)}`
    : "/contact";

  return (
    <section
      aria-label="Start a project"
      className="relative overflow-hidden bg-td-bg py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[28px] border border-td-cyan/22 bg-gradient-to-b from-td-navy-alt/95 to-td-panel/98 px-6 py-12 text-center shadow-[var(--td-card-shadow)] sm:px-12 sm:py-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(var(--td-cyan-rgb), 0.12) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-[740px]">
            <h2 className="text-balance text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-td-ink sm:text-[38px] lg:text-[42px]">
              {heading}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-td-ink/68 sm:text-[16.5px]">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={contactHref}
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
  );
}
