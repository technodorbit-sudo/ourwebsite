import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InnerPageHero } from "@/components/InnerPageHero";
import { InnerCtaBanner } from "@/components/InnerCtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BLOG_HUB_COPY,
  type BlogCategory,
} from "@/lib/blog";
import { SERVICE_DETAIL_PAGES } from "@/lib/innerPages";
import {
  buildBlogCollectionJsonLd,
  buildBreadcrumbJsonLd,
  buildWebPageAeoJsonLd,
} from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

const BLOG_PAGE_TITLE =
  "Blog & Guides | Website, E-Commerce, CRM, ERP, Automation & AEO | Techno Dorbit";
const BLOG_PAGE_DESCRIPTION =
  "Practical question-and-answer guides by Techno Dorbit on custom website development, Shopify, custom software, CRM & ERP, mobile apps, logo & brochure design, business automation, and AEO/SEO.";

export default function BlogPage() {
  usePageSeo(BLOG_PAGE_TITLE, BLOG_PAGE_DESCRIPTION, {
    path: "/blog",
    keywords: [
      "Website Development Blog India",
      "CRM and ERP Guides",
      "Business Automation and AI Guides",
      "Answer Engine Optimization AEO Guide",
      "Techno Dorbit Blog",
    ],
  });

  const [activeCategory, setActiveCategory] = useState<BlogCategory>("All");

  const filteredArticles =
    activeCategory === "All"
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === activeCategory);

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildBlogCollectionJsonLd(BLOG_ARTICLES)} />
      <JsonLd
        data={buildWebPageAeoJsonLd({
          title: BLOG_PAGE_TITLE,
          description: BLOG_PAGE_DESCRIPTION,
          path: "/blog",
          about: [
            "Website Development",
            "E-commerce Website Development",
            "Custom Software Development",
            "CRM and ERP Solutions",
            "Mobile Application Development",
            "Logo Design and Branding",
            "Brochure Design",
            "Business Automation and AI Solutions",
            "Technical SEO and Answer Engine Optimization",
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog & Guides", path: "/blog" },
        ])}
      />

      <Navbar />

      <InnerPageHero
        eyebrow={BLOG_HUB_COPY.eyebrow}
        title={BLOG_HUB_COPY.headline}
        description={BLOG_HUB_COPY.description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog & Guides" }]}
        aside={
          <div className="relative overflow-hidden rounded-[24px] border border-td-cyan/24 bg-td-panel p-6 shadow-[var(--td-card-shadow)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/60 to-transparent"
            />
            <div className="flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-aqua">
              <Sparkles className="size-4" aria-hidden="true" />
              <span>10 Question-Driven Guides</span>
            </div>
            <p
              data-aeo-summary
              className="mt-3 text-[14.5px] leading-[1.65] text-td-ink/76"
            >
              Each guide opens with a concise direct answer, practical planning
              checklists, FAQs, and links to matching Techno Dorbit services.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-td-cyan hover:text-td-aqua"
              >
                <span>Browse All Services</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        }
      />

      <section
        aria-label="Knowledge articles"
        className="relative bg-td-bg pb-20 pt-8 sm:pb-28"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="mb-10 flex flex-wrap items-center gap-2"
          >
            {BLOG_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    active
                      ? "bg-td-ink text-td-btn-ink"
                      : "border border-td-ink/12 bg-td-panel text-td-ink/76 hover:border-td-cyan/45 hover:text-td-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Articles Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {filteredArticles.map((article) => {
              const relatedService = SERVICE_DETAIL_PAGES.find(
                (s) => s.slug === article.relatedServiceSlugs[0]
              );
              return (
                <article
                  key={article.slug}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)] transition-colors duration-200 hover:border-td-cyan/40 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/45 to-transparent"
                  />

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                      <span className="font-medium uppercase tracking-[0.12em] text-td-cyan">
                        {article.number} &middot; {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-td-ink/55">
                        <Clock className="size-3.5" aria-hidden="true" />
                        <span>{article.readTime}</span>
                      </span>
                    </div>

                    <h2 className="mt-3 text-[21px] font-medium leading-[1.28] tracking-[-0.02em] text-td-ink group-hover:text-td-cyan sm:text-[23px]">
                      <Link
                        href={`/blog/${article.slug}`}
                        className="focus-visible:outline-none"
                      >
                        {article.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-[14.5px] leading-[1.65] text-td-ink/70">
                      {article.directAnswer}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-td-ink/[0.08] pt-4">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-td-aqua hover:underline"
                    >
                      <BookOpen className="size-3.5" aria-hidden="true" />
                      <span>Read full guide</span>
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>

                    {relatedService && (
                      <Link
                        href={`/services/${relatedService.slug}`}
                        className="rounded-full border border-td-ink/12 bg-td-bg/80 px-3 py-1 text-[12px] text-td-ink/72 transition-colors hover:border-td-cyan/40 hover:text-td-cyan"
                      >
                        {relatedService.shortName}
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <InnerCtaBanner
        heading="Need tailored advice for your website, CRM, ERP or automation project?"
        subtitle="Share your business requirements with Techno Dorbit in Vadodara, Gujarat or across India for a clear, practical roadmap."
      />

      <SiteFooter />
    </main>
  );
}
