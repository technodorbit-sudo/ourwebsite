import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { getBlogArticleBySlug } from "@/lib/blog";
import type { ServiceFaqItem } from "@/lib/innerPages";
import { buildFaqJsonLd } from "@/lib/seo";

export function AeoFaqSection({
  heading,
  subtitle,
  faqs,
  relatedArticleSlugs = [],
  includeJsonLd = true,
}: {
  heading: string;
  subtitle?: string;
  faqs: readonly ServiceFaqItem[];
  relatedArticleSlugs?: readonly string[];
  includeJsonLd?: boolean;
}) {
  const articles = relatedArticleSlugs
    .map((slug) => getBlogArticleBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section
      aria-label={heading}
      className="relative border-t border-td-ink/[0.08] bg-td-bg py-14 sm:py-20"
    >
      {includeJsonLd && <JsonLd data={buildFaqJsonLd(faqs)} />}

      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[700px]">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
              DIRECT ANSWERS &amp; FAQ
            </p>
            <h2 className="mt-2 text-[26px] font-normal leading-[1.14] tracking-[-0.03em] text-td-ink sm:text-[34px]">
              {heading}
            </h2>
            {subtitle && (
              <p className="mt-2.5 text-[15px] leading-[1.65] text-td-ink/66">
                {subtitle}
              </p>
            )}
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-td-aqua transition-colors hover:text-td-cyan"
          >
            <span>Explore Knowledge Guides</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-[20px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)]"
            >
              <h3 className="text-[16px] font-medium leading-[1.45] text-td-ink">
                {faq.question}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-td-ink/68">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>

        {articles.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="text-[12.5px] font-medium text-td-ink/55">
              Helpful Guides:
            </span>
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-td-ink/12 bg-td-panel px-3.5 py-1.5 text-[12.5px] font-medium text-td-ink/84 transition-colors hover:border-td-cyan/45 hover:text-td-cyan"
              >
                <span>{article.shortTitle}</span>
                <ArrowRight className="size-3" aria-hidden="true" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
