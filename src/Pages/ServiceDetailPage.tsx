import Link from "next/link";
import { useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InnerPageHero } from "@/components/InnerPageHero";
import { InnerCtaBanner } from "@/components/InnerCtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceLogoMark } from "@/components/ServiceLogos";
import { BLOG_ARTICLES } from "@/lib/blog";
import { getServiceBySlug } from "@/lib/innerPages";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceDetailJsonLd,
  buildWebPageAeoJsonLd,
} from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

export default function ServiceDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  usePageSeo(
    service ? service.seoTitle : "Service Not Found | Techno Dorbit",
    service?.seoDescription,
    service
      ? {
          path: `/services/${service.slug}`,
          keywords: service.keywords,
        }
      : { path: `/services/${slug}` }
  );

  if (!service) {
    return (
      <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
        <Navbar />
        <InnerPageHero
          eyebrow="SERVICE NOT FOUND"
          title="We couldn't find that service page."
          description="Explore all 10 core web, software, design and growth services offered by Techno Dorbit."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
          ]}
          actions={
            <Link
              href="/services"
              className="inline-flex h-12 items-center justify-center rounded-full bg-td-ink px-6 text-[15px] font-medium text-td-btn-ink"
            >
              Browse All Services
            </Link>
          }
        />
        <SiteFooter />
      </main>
    );
  }

  const relatedServices = service.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedGuides = BLOG_ARTICLES.filter((article) =>
    article.relatedServiceSlugs.includes(service.slug)
  ).slice(0, 3);

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildServiceDetailJsonLd(service)} />
      <JsonLd data={buildFaqJsonLd(service.faqs)} />
      <JsonLd
        data={buildWebPageAeoJsonLd({
          title: service.seoTitle,
          description: service.seoDescription,
          path: `/services/${service.slug}`,
          about: [service.name, ...service.keywords],
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
      <Navbar />

      <InnerPageHero
        eyebrow={service.eyebrow}
        title={service.headline}
        description={service.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
        actions={
          <>
            <Link
              href={`/contact?service=${encodeURIComponent(service.name)}`}
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-td-ink px-6 text-[15px] font-medium text-td-btn-ink shadow-[0_14px_34px_rgba(3,7,18,0.28)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(var(--td-cyan-rgb),0.28)]"
            >
              <span>Start a Project</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex h-12 items-center justify-center rounded-full border border-td-ink/14 bg-td-panel px-6 text-[14.5px] font-medium text-td-ink/86 transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-ink"
            >
              View All 10 Services
            </Link>
          </>
        }
        aside={
          <div className="relative overflow-hidden rounded-[26px] border border-td-cyan/24 bg-td-panel p-6 shadow-[var(--td-card-shadow)] sm:p-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/60 to-transparent"
            />
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-td-cyan/30 bg-td-bg p-3">
                <ServiceLogoMark id={service.logoId} className="size-full" />
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-td-aqua">
                  Service {service.number} &middot; {service.category}
                </p>
                <p className="mt-0.5 text-[20px] font-medium tracking-[-0.02em] text-td-ink">
                  {service.name}
                </p>
              </div>
            </div>
            <p className="mt-5 border-t border-td-ink/[0.08] pt-4 text-[14.5px] leading-[1.65] text-td-ink/72">
              {service.outcomeFocus}
            </p>
          </div>
        }
      />

      {/* Core Deliverables */}
      <section
        aria-labelledby="deliverables-heading"
        className="relative bg-td-bg py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[680px]">
            <h2
              id="deliverables-heading"
              className="text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-td-ink sm:text-[38px]"
            >
              What is included in {service.name}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-td-ink/66">
              Every project is structured around business clarity, responsive presentation and dependable everyday performance.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
            {service.deliverables.map((item) => (
              <div
                key={item.title}
                className="relative overflow-hidden rounded-[22px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)] sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/40 to-transparent"
                />
                <h3 className="text-[19px] font-medium tracking-[-0.02em] text-td-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-td-ink/68">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It Helps & Delivery Steps */}
      <section className="relative border-y border-td-ink/[0.08] bg-td-deep py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 className="text-[26px] font-normal leading-[1.14] tracking-[-0.03em] text-td-ink sm:text-[34px]">
                Who this service is built for
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-td-ink/66">
                Tailored for Indian and international businesses looking for practical execution without unnecessary complexity.
              </p>

              <ul className="mt-6 flex flex-col gap-3.5">
                {service.idealFor.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[14.5px] leading-[1.6] text-td-ink/84"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4.5 shrink-0 text-td-aqua"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[26px] font-normal leading-[1.14] tracking-[-0.03em] text-td-ink sm:text-[34px]">
                How we deliver {service.shortName}
              </h2>
              <div className="mt-6 grid gap-4">
                {service.workflowSteps.map((step) => (
                  <div
                    key={step.step}
                    className="flex gap-4 rounded-[20px] border border-td-ink/[0.1] bg-td-panel p-5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-td-cyan/35 bg-td-navy-alt text-[12px] font-semibold text-td-cyan">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="text-[17px] font-medium text-td-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-td-ink/68">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQ */}
      <section className="relative bg-td-bg py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <h2 className="text-[26px] font-normal leading-[1.14] tracking-[-0.03em] text-td-ink sm:text-[34px]">
            Common questions about {service.shortName}
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-[20px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)]"
              >
                <h3 className="text-[16px] font-medium leading-[1.45] text-td-ink">
                  {faq.question}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-td-ink/68">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          {/* Related Services Internal Links */}
          <div className="mt-16 border-t border-td-ink/[0.08] pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[24px] font-normal tracking-[-0.025em] text-td-ink sm:text-[30px]">
                Complementary services
              </h2>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-td-cyan hover:text-td-aqua"
              >
                <span>Browse all 10 services</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-[20px] border border-td-ink/[0.1] bg-td-panel p-5 transition-colors duration-200 hover:border-td-cyan/40 hover:bg-td-navy-alt"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-td-ink/12 bg-td-bg p-1.5">
                        <ServiceLogoMark id={rel.logoId} className="size-full" />
                      </span>
                      <span className="text-[16px] font-medium text-td-ink">
                        {rel.name}
                      </span>
                    </div>
                    <p className="mt-3 text-[13.5px] leading-[1.6] text-td-ink/66">
                      {rel.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-td-cyan group-hover:text-td-aqua">
                    <span>View service</span>
                    <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>

            {relatedGuides.length > 0 && (
              <div className="mt-10 rounded-[22px] border border-td-ink/[0.09] bg-td-panel p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-td-aqua">
                    Helpful Guides on {service.shortName}
                  </p>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-td-cyan hover:text-td-aqua"
                  >
                    <span>All 10 guides</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  {relatedGuides.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/blog/${guide.slug}`}
                      className="rounded-xl border border-td-ink/[0.08] bg-td-bg/70 p-4 text-[14px] font-medium text-td-ink/88 transition-colors hover:border-td-cyan/40 hover:text-td-cyan"
                    >
                      {guide.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <InnerCtaBanner
        heading={`Ready to plan your ${service.shortName} project?`}
        subtitle="Tell Techno Dorbit about your business requirements. Our team works with clients in India and worldwide and replies with a clear, practical scope."
        serviceParam={service.name}
      />

      <SiteFooter />
    </main>
  );
}
