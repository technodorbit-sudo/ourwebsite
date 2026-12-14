import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe2, Mail, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InnerPageHero } from "@/components/InnerPageHero";
import { ContactConsultationForm } from "@/components/ContactConsultationForm";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { CONTACT_PAGE_COPY } from "@/lib/innerPages";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

function ChannelIcon({ id }: { id: string }) {
  if (id === "email") return <Mail className="size-5 text-td-cyan" aria-hidden="true" />;
  if (id.startsWith("phone")) return <Phone className="size-5 text-td-aqua" aria-hidden="true" />;
  return <Globe2 className="size-5 text-td-cyan" aria-hidden="true" />;
}

export default function ContactPage() {
  usePageSeo(
    "Contact Website, CRM & SEO Company in India | Techno Dorbit",
    "Start your custom website, WordPress, Shopify store, CRM, ERP software, mobile app, SEO or digital marketing project across India with Techno Dorbit."
  );

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Navbar />

      <InnerPageHero
        eyebrow={CONTACT_PAGE_COPY.eyebrow}
        title={CONTACT_PAGE_COPY.headline}
        description={CONTACT_PAGE_COPY.description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="relative bg-td-bg pb-24 pt-10 sm:pb-32">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-14">
            {/* Direct Contact Channels */}
            <div className="flex min-w-0 flex-col gap-4">
              {CONTACT_PAGE_COPY.channels.map((channel) => {
                const isExternal = channel.href.startsWith("https://");
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex min-w-0 items-start justify-between gap-3 rounded-[22px] border border-td-ink/[0.1] bg-td-panel p-4 shadow-[var(--td-card-shadow)] transition-all duration-200 hover:border-td-cyan/45 hover:bg-td-navy-alt sm:gap-4 sm:p-6"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-td-ink/12 bg-td-bg sm:h-11 sm:w-11">
                        <ChannelIcon id={channel.id} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11.5px] font-medium uppercase tracking-[0.1em] text-td-ink/55 sm:text-[12px]">
                          {channel.label}
                        </p>
                        <p className="mt-1 break-words text-[15.5px] font-medium text-td-ink transition-colors group-hover:text-td-cyan sm:text-[17px]">
                          {channel.value}
                        </p>
                        <p className="mt-1 text-[13px] text-td-ink/60 sm:text-[13.5px]">
                          {channel.hint}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-td-ink/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-td-cyan" />
                  </a>
                );
              })}

              <div className="mt-2 rounded-[22px] border border-td-ink/[0.1] bg-td-deep p-5 sm:p-6">
                <h2 className="text-[17px] font-medium text-td-ink">
                  Not sure which service fits best?
                </h2>
                <p className="mt-2 text-[14px] leading-[1.65] text-td-ink/66">
                  You can browse all 10 service scopes first or share your business goal in simple words—we help recommend the right solution cleanly.
                </p>
                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-td-aqua hover:underline"
                >
                  Explore All 10 Core Services &rarr;
                </Link>
              </div>
            </div>

            {/* Interactive Brief Builder */}
            <div className="min-w-0">
              <Suspense
                fallback={
                  <div className="h-[520px] rounded-[26px] border border-td-ink/12 bg-td-panel p-6 text-td-ink/60 sm:p-8">
                    Loading consultation form...
                  </div>
                }
              >
                <ContactConsultationForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
