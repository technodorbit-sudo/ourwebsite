"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { FOOTER_BRAND, FOOTER_COLUMNS } from "@/lib/closing";
import { getContactPhones } from "@/lib/contactNumbers";
import { POLICY_LINKS } from "@/lib/policies";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FooterBrandMark() {
  return (
    <span
      className="relative block h-[32px] w-[58px] shrink-0 overflow-hidden"
      aria-hidden="true"
    >
      <img
        src={FOOTER_BRAND.logoSrc}
        alt={FOOTER_BRAND.logoAlt}
        width={300}
        height={300}
        className="pointer-events-none absolute -left-[5.8px] -top-[16.2px] h-[69px] w-[69px] max-w-none select-none object-contain"
        decoding="async"
      />
    </span>
  );
}

export function SiteFooter() {
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === "#top" || (href === "/" && pathname === "/")) {
      event.preventDefault();
      scrollTo(0);
      return;
    }
    if (href.startsWith("/#") && pathname === "/") {
      const hash = href.slice(1);
      const target = document.getElementById(hash.slice(1));
      if (target) {
        event.preventDefault();
        scrollTo(hash);
      }
      return;
    }
    if (href.startsWith("#")) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        event.preventDefault();
        scrollTo(href);
      }
    }
  };

  return (
    <footer
      id="site-footer"
      className="relative z-10 overflow-hidden bg-td-bg pt-16 text-td-ink sm:pt-20"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Upper Brand Column + 4-Column Link Directory */}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <Link
              href="/"
              onClick={(e) => handleAnchorClick(e, "/")}
              className="td-logo-frame inline-flex items-center gap-2.5 rounded-full pr-2 text-[17px] leading-none font-medium tracking-[-0.03em] text-td-ink transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-td-cyan"
            >
              <FooterBrandMark />
              <span>{FOOTER_BRAND.name}</span>
            </Link>

            <p className="mt-5 max-w-[265px] text-[15px] leading-relaxed text-td-ink/60">
              {FOOTER_BRAND.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {getContactPhones().map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-full border border-td-ink/[0.1] bg-td-panel px-3.5 py-1.5 text-[13px] font-medium text-td-aqua transition-colors duration-200 hover:border-td-aqua/45 hover:bg-td-navy-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-td-aqua"
                >
                  <Phone className="size-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                  <span>{item.number}</span>
                </a>
              ))}

              <a
                href={FOOTER_BRAND.emailHref}
                className="inline-flex items-center gap-2 rounded-full border border-td-ink/[0.1] bg-td-panel px-3.5 py-1.5 text-[13px] font-medium text-td-cyan transition-colors duration-200 hover:border-td-cyan/45 hover:bg-td-navy-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-td-cyan"
              >
                <Mail className="size-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                <span>{FOOTER_BRAND.email}</span>
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.85fr)_max-content] sm:gap-x-8"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-medium text-td-ink">{col.title}</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((item) => {
                    const isInternalRoute = item.href.startsWith("/");
                    const linkClass = `rounded-sm text-[13px] text-td-ink/60 transition-colors duration-200 hover:text-td-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-td-cyan sm:text-[15px] ${
                      item.label.includes("@") || item.label.startsWith("+")
                        ? "whitespace-nowrap"
                        : ""
                    }`;
                    return (
                      <li key={item.label}>
                        {isInternalRoute ? (
                          <Link
                            href={item.href}
                            onClick={(e) => handleAnchorClick(e, item.href)}
                            className={linkClass}
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <a
                            href={item.href}
                            onClick={(e) => handleAnchorClick(e, item.href)}
                            {...(item.external
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                            className={linkClass}
                          >
                            {item.label}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Legal Row + Action Buttons */}
        <div className="mt-16 flex flex-col gap-6 border-t border-td-ink/[0.08] pt-8 sm:mt-20 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
            <p className="text-sm text-td-ink/50">{FOOTER_BRAND.copyright}</p>
            <nav aria-label="Legal & Policies">
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-td-ink/56">
                {POLICY_LINKS.map((policy) => (
                  <li key={policy.slug}>
                    <Link
                      href={policy.href}
                      className="rounded-sm transition-colors duration-200 hover:text-td-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-td-cyan"
                    >
                      {policy.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={FOOTER_BRAND.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Techno Dorbit on Instagram"
              className="flex size-10 items-center justify-center rounded-full border border-td-ink/[0.1] bg-td-panel text-td-ink/68 transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-td-cyan"
            >
              <InstagramGlyph className="size-4" />
            </a>
            <a
              href={FOOTER_BRAND.phoneHref}
              aria-label="Call Techno Dorbit"
              className="flex size-10 items-center justify-center rounded-full border border-td-ink/[0.1] bg-td-panel text-td-ink/68 transition-colors duration-200 hover:border-td-aqua/45 hover:text-td-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-td-aqua"
            >
              <Phone className="size-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href={FOOTER_BRAND.emailHref}
              aria-label="Email Techno Dorbit"
              className="flex size-10 items-center justify-center rounded-full border border-td-ink/[0.1] bg-td-panel text-td-ink/68 transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-td-cyan"
            >
              <Mail className="size-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href="#top"
              onClick={(e) => handleAnchorClick(e, "#top")}
              aria-label="Back to top"
              className="flex size-10 items-center justify-center rounded-full border border-td-ink/[0.1] bg-td-panel text-td-ink/68 transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-td-cyan"
            >
              <ArrowUp className="size-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Monumental Gradient Brand Wordmark */}
      <p
        aria-hidden="true"
        className="mt-10 -mb-[0.18em] bg-gradient-to-b from-td-ink/[0.13] to-td-ink/0 bg-clip-text text-center text-[clamp(3.3rem,13.4vw,12.5rem)] leading-[0.82] font-medium tracking-[-0.06em] whitespace-nowrap text-transparent select-none sm:mt-14"
      >
        {FOOTER_BRAND.name}
      </p>
    </footer>
  );
}
