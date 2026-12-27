import Link from "next/link";
import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InnerPageHero } from "@/components/InnerPageHero";
import { InnerCtaBanner } from "@/components/InnerCtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { getBlogArticleBySlug } from "@/lib/blog";
import { getServiceBySlug } from "@/lib/innerPages";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildWebPageAeoJsonLd,
} from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

export default function BlogPostPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const article = getBlogArticleBySlug(slug);

  usePageSeo(
    article ? article.seoTitle : "Article Not Found | Techno Dorbit",
    article?.seoDescription,
    article
      ? {
          path: `/blog/${article.slug}`,
          ogType: "article",
          keywords: article.keywords,
          publishedTime: article.publishedAt,
          modifiedTime: article.updatedAt,
          articleSection: article.category,
        }
      : { path: `/blog/${slug}` }
  );

  if (!article) {
    return (
      <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
        <Navbar />
        <InnerPageHero
          eyebrow="GUIDE NOT FOUND"
          title="We couldn't find that article."
          description="Browse all 10 question-based guides on website development, e-commerce, CRM, ERP, automation, and branding by Techno Dorbit."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
          ]}
          actions={
            <Link
              href="/blog"
              className="inline-flex h-12 items-center justify-center rounded-full bg-td-ink px-6 text-[15px] font-medium text-td-btn-ink"
            >
              Browse All Guides
            </Link>
          }
        />
        <SiteFooter />
      </main>
    );
  }

  const relatedServices = article.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => getBlogArticleBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildArticleJsonLd(article)} />
      <JsonLd data={buildFaqJsonLd(article.faqs)} />
      <JsonLd
        data={buildWebPageAeoJsonLd({
          title: article.seoTitle,
          description: article.seoDescription,
          path: `/blog/${article.slug}`,
          about: article.keywords,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog & Guides", path: "/blog" },
          { name: article.shortTitle, path: `/blog/${article.slug}` },
        ])}
      />

      <Navbar />

      <InnerPageHero
        eyebrow={`${article.category} · GUIDE ${article.number}`}
        title={article.title}
        description={article.seoDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog & Guides", href: "/blog" },
          { label: article.shortTitle },
        ]}
        actions={
          <>
            <Link
              href="/blog"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-td-ink/14 bg-td-panel px-5 text-[14px] font-medium text-td-ink/86 transition-colors hover:border-td-cyan/45 hover:text-td-ink"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>All Guides</span>
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-td-ink/12 bg-td-bg/80 px-4 py-2 text-[13px] text-td-ink/68">
              <Clock className="size-3.5 text-td-aqua" aria-hidden="true" />
              <span>{article.readTime}</span>
              <span aria-hidden="true">&middot;</span>
              <time dateTime={article.updatedAt}>Updated {article.updatedAt}</time>
            </span>
          </>
        }
      />

      <article className="relative bg-td-bg pb-20 pt-8 sm:pb-28">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-start lg:gap-12">
            {/* Main Article Content */}
            <div className="min-w-0 space-y-8">
              {/* Direct AEO Answer Callout */}
              <section
                aria-labelledby="direct-answer-heading"
                className="relative overflow-hidden rounded-[24px] border border-td-cyan/28 bg-td-panel p-6 shadow-[var(--td-card-shadow)] sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/60 to-transparent"
                />
                <p
                  id="direct-answer-heading"
                  className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-aqua"
                >
                  Direct Answer Summary
                </p>
                <p
                  data-aeo-summary
                  className="mt-3 text-[16px] leading-[1.72] text-td-ink/90 sm:text-[17px]"
                >
                  {article.directAnswer}
                </p>

                <div className="mt-6 border-t border-td-ink/[0.08] pt-5">
                  <p className="text-[13px] font-medium text-td-cyan">
                    Key Takeaways
                  </p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {article.keyTakeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.58] text-td-ink/82"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-td-aqua"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Detailed Sections */}
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="rounded-[24px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)] sm:p-8"
                >
                  <h2 className="text-[22px] font-normal leading-[1.2] tracking-[-0.025em] text-td-ink sm:text-[26px]">
                    {section.heading}
                  </h2>

                  <div className="mt-4 space-y-3.5 text-[15.5px] leading-[1.75] text-td-ink/76">
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2.5 border-t border-td-ink/[0.08] pt-4">
                      {section.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14.5px] leading-[1.65] text-td-ink/84"
                        >
                          <CheckCircle2
                            className="mt-1 size-4 shrink-0 text-td-aqua"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Article FAQ Section */}
              <section
                aria-labelledby="article-faq-heading"
                className="rounded-[24px] border border-td-ink/[0.1] bg-td-deep p-6 sm:p-8"
              >
                <h2
                  id="article-faq-heading"
                  className="text-[22px] font-normal tracking-[-0.025em] text-td-ink sm:text-[26px]"
                >
                  Frequently Asked Questions
                </h2>

                <div className="mt-6 space-y-4">
                  {article.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-[18px] border border-td-ink/[0.1] bg-td-panel p-5"
                    >
                      <h3 className="text-[16.5px] font-medium leading-[1.4] text-td-ink">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.65] text-td-ink/70">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar: Related Services & Related Articles */}
            <aside className="min-w-0 space-y-6 lg:sticky lg:top-28">
              <div className="rounded-[22px] border border-td-ink/[0.1] bg-td-panel p-5 shadow-[var(--td-card-shadow)]">
                <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                  Related Techno Dorbit Services
                </p>
                <div className="mt-4 flex flex-col gap-3">
                  {relatedServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group rounded-2xl border border-td-ink/[0.08] bg-td-bg/65 p-4 transition-colors hover:border-td-cyan/45 hover:bg-td-navy-alt"
                    >
                      <p className="text-[15px] font-medium text-td-ink group-hover:text-td-cyan">
                        {service.name}
                      </p>
                      <p className="mt-1 text-[13px] leading-[1.55] text-td-ink/64">
                        {service.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-[22px] border border-td-ink/[0.1] bg-td-panel p-5 shadow-[var(--td-card-shadow)]">
                <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-aqua">
                  Related Guides
                </p>
                <div className="mt-4 flex flex-col gap-3">
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}`}
                      className="group flex items-start justify-between gap-2 rounded-2xl border border-td-ink/[0.08] bg-td-bg/65 p-4 transition-colors hover:border-td-aqua/45"
                    >
                      <span className="text-[14px] font-medium leading-snug text-td-ink/88 group-hover:text-td-aqua">
                        {rel.title}
                      </span>
                      <ArrowRight
                        className="mt-0.5 size-4 shrink-0 text-td-ink/40 transition-transform group-hover:translate-x-0.5 group-hover:text-td-aqua"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <InnerCtaBanner
        heading="Ready to discuss this for your business?"
        subtitle="Talk directly with Techno Dorbit in Vadodara, Gujarat or anywhere in India to plan the right scope cleanly."
        serviceParam={relatedServices[0]?.name}
      />

      <SiteFooter />
    </main>
  );
}
