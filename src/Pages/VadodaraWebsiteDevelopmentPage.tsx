import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, MapPin, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InnerPageHero } from "@/components/InnerPageHero";
import { InnerCtaBanner } from "@/components/InnerCtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceLogoMark } from "@/components/ServiceLogos";
import { getContactPhones } from "@/lib/contactNumbers";
import { SERVICE_DETAIL_PAGES } from "@/lib/innerPages";
import {
  VADODARA_FAQS,
  VADODARA_HERO,
  VADODARA_PAGE_SEO,
  VADODARA_PILLARS,
  VADODARA_ZONES,
} from "@/lib/localSeo";
import { FEATURED_PROJECTS } from "@/lib/projects";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildLocalVadodaraJsonLd,
  buildWebPageAeoJsonLd,
} from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

const GUJARAT_PROJECTS = FEATURED_PROJECTS.filter((project) =>
  /vadodara|ahmedabad|gujarat/i.test(project.region)
);

export default function VadodaraWebsiteDevelopmentPage() {
  usePageSeo(VADODARA_PAGE_SEO.title, VADODARA_PAGE_SEO.description, {
    path: VADODARA_PAGE_SEO.path,
    keywords: VADODARA_PAGE_SEO.keywords,
  });
  const phones = getContactPhones();

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildLocalVadodaraJsonLd()} />
      <JsonLd data={buildFaqJsonLd(VADODARA_FAQS)} />
      <JsonLd
        data={buildWebPageAeoJsonLd({
          title: VADODARA_PAGE_SEO.title,
          description: VADODARA_PAGE_SEO.description,
          path: VADODARA_PAGE_SEO.path,
          about: VADODARA_PAGE_SEO.keywords,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          {
            name: "Website Development Agency in Vadodara",
            path: VADODARA_PAGE_SEO.path,
          },
        ])}
      />
      <Navbar />

      <InnerPageHero
        eyebrow={VADODARA_HERO.eyebrow}
        title={VADODARA_HERO.headline}
        description={VADODARA_HERO.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Vadodara, Gujarat" },
        ]}
        actions={
          <>
            <Link
              href="/contact?service=Custom+Website+Development+(Vadodara)"
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-td-ink px-6 text-[15px] font-medium text-td-btn-ink shadow-[0_14px_34px_rgba(3,7,18,0.28)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(var(--td-cyan-rgb),0.28)]"
            >
              <span>Start Your Vadodara Project</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex h-12 items-center justify-center rounded-full border border-td-ink/14 bg-td-panel px-6 text-[14.5px] font-medium text-td-ink/86 transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-ink"
            >
              View Regional Work
            </Link>
          </>
        }
        aside={
          <div className="rounded-[24px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)]">
            <div className="flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-td-cyan">
              <MapPin className="size-4" aria-hidden="true" />
              <span>Serving Vadodara &amp; Gujarat</span>
            </div>
            <p className="mt-3 text-[15px] leading-[1.6] text-td-ink/76">
              Direct web design, custom software, SEO and digital growth
              consultation for startups, D2C brands &amp; B2B enterprises.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              {phones.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center justify-between rounded-xl border border-td-ink/[0.08] bg-td-bg/55 px-4 py-2.5 text-[14px] font-medium text-td-aqua transition-colors hover:border-td-aqua/45"
                >
                  <span>Call {item.number}</span>
                  <Phone className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        }
      />

      {/* Section 1: Core Pillars in Vadodara */}
      <section className="relative bg-td-bg py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[740px]">
            <h2 className="text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-td-ink sm:text-[38px]">
              Web design, software &amp; SEO built for growing companies
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-[1.68] text-td-ink/68 sm:text-[17px]">
              Instead of bloated templates or generic agencies, we combine
              clean engineering, fast mobile responsiveness and local search
              structure so every visitor turns into a real inquiry.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {VADODARA_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="relative flex flex-col overflow-hidden rounded-[24px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)] sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/55 to-transparent"
                />
                <span className="text-[12px] font-medium tracking-[0.14em] text-td-cyan">
                  {pillar.number}
                </span>
                <h3 className="mt-2.5 text-[21px] font-medium tracking-[-0.02em] text-td-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-td-ink/68">
                  {pillar.description}
                </p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {pillar.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] text-td-ink/82"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-td-aqua"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Vadodara & Gujarat Service Corridors */}
      <section className="relative bg-td-bg py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.15em] text-td-aqua">
                <Globe2 className="size-3.5" aria-hidden="true" />
                <span>Service Area Coverage</span>
              </span>
              <h2 className="mt-2 text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-td-ink sm:text-[36px]">
                Supporting companies across Vadodara &amp; Gujarat
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-td-cyan transition-colors hover:text-td-aqua"
            >
              <span>Explore All 10 Core Services</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {VADODARA_ZONES.map((zone) => (
              <div
                key={zone.zone}
                className="rounded-[22px] border border-td-ink/[0.09] bg-td-panel/85 p-6"
              >
                <p className="text-[16px] font-medium text-td-ink">
                  {zone.zone}
                </p>
                <p className="mt-1 text-[13px] font-medium text-td-cyan">
                  {zone.sectors}
                </p>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-td-ink/66">
                  {zone.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Direct Service Links */}
      <section className="relative bg-td-bg py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <h2 className="text-[26px] font-normal leading-[1.14] tracking-[-0.03em] text-td-ink sm:text-[34px]">
            10 core digital capabilities connected in one studio
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_DETAIL_PAGES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-[20px] border border-td-ink/[0.09] bg-td-panel p-5 transition-colors duration-200 hover:border-td-cyan/45 hover:bg-td-navy-alt"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <ServiceLogoMark id={service.logoId} />
                    <span className="text-[11px] font-medium text-td-ink/45">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[16px] font-medium tracking-[-0.015em] text-td-ink group-hover:text-td-cyan">
                    {service.name}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-medium text-td-aqua">
                  <span>View details</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Gujarat Portfolio Proof */}
      {GUJARAT_PROJECTS.length > 0 && (
        <section className="relative bg-td-bg py-14 sm:py-20">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-[26px] font-normal leading-[1.14] tracking-[-0.03em] text-td-ink sm:text-[34px]">
                  Recent client platforms built for Gujarat businesses
                </h2>
                <p className="mt-2 text-[15px] text-td-ink/66">
                  Live websites engineered by Techno Dorbit for Vadodara and
                  Ahmedabad brands.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-td-cyan transition-colors hover:text-td-aqua"
              >
                <span>Open Full Portfolio</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {GUJARAT_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-[24px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)] sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px] font-medium text-td-cyan">
                      <span>{project.industry}</span>
                      <span className="text-td-aqua">{project.region}</span>
                    </div>
                    <h3 className="mt-2.5 text-[22px] font-medium tracking-[-0.02em] text-td-ink">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 text-[14px] font-medium text-td-aqua/90">
                      {project.tagline}
                    </p>
                    <p className="mt-3 text-[14.5px] leading-[1.6] text-td-ink/68">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.deliverableTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-td-ink/[0.1] bg-td-bg/70 px-3 py-1 text-[12px] text-td-ink/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 5: Vadodara FAQs */}
      <section className="relative bg-td-bg py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <h2 className="text-[26px] font-normal leading-[1.14] tracking-[-0.03em] text-td-ink sm:text-[34px]">
            Common questions before starting your project
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {VADODARA_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-[22px] border border-td-ink/[0.09] bg-td-panel p-6"
              >
                <h3 className="text-[17px] font-medium leading-snug text-td-ink">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-td-ink/68">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InnerCtaBanner
        heading="Looking for a website development agency in Vadodara?"
        subtitle="Call or write to discuss your custom website, Shopify store, CRM, ERP or local SEO roadmap."
        serviceParam="Custom Website Development"
      />

      <SiteFooter />
    </main>
  );
}
