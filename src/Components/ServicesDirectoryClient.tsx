"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  SERVICE_CATEGORIES,
  SERVICE_DETAIL_PAGES,
  type ServiceCategory,
} from "@/lib/innerPages";
import { ServiceLogoMark } from "@/components/ServiceLogos";

export function ServicesDirectoryClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("All");

  const visibleServices =
    selectedCategory === "All"
      ? SERVICE_DETAIL_PAGES
      : SERVICE_DETAIL_PAGES.filter((s) => s.category === selectedCategory);

  return (
    <section
      aria-label="All Techno Dorbit services"
      className="relative bg-td-bg py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="mb-10 flex flex-wrap items-center gap-2.5 sm:mb-12"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`h-10 cursor-pointer rounded-full px-4.5 text-[13.5px] font-medium transition-all duration-200 ${
                  active
                    ? "bg-td-ink text-td-btn-ink shadow-[0_8px_24px_rgba(3,7,18,0.18)]"
                    : "border border-td-ink/12 bg-td-panel text-td-ink/72 hover:border-td-cyan/45 hover:text-td-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {visibleServices.map((service) => (
            <article
              key={service.slug}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)] transition-all duration-300 hover:border-td-cyan/40 hover:bg-td-navy-alt sm:p-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/45 to-transparent"
              />

              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-td-ink/12 bg-td-bg p-2.5 shadow-[inset_0_1px_0_rgba(244,248,255,0.06)]">
                      <ServiceLogoMark id={service.logoId} className="size-full" />
                    </span>
                    <div>
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                        {service.number} &middot; {service.category}
                      </span>
                      <h2 className="mt-0.5 text-[21px] font-normal tracking-[-0.025em] text-td-ink sm:text-[23px]">
                        {service.name}
                      </h2>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-[15px] leading-[1.65] text-td-ink/72">
                  {service.summary}
                </p>

                <ul className="mt-5 grid gap-2 border-t border-td-ink/[0.08] pt-5 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-start gap-2 text-[13.5px] text-td-ink/84"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-td-aqua"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-td-ink/[0.08] pt-5">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-[14.5px] font-medium text-td-cyan transition-colors duration-200 hover:text-td-aqua"
                >
                  <span>Explore {service.shortName}</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href={`/contact?service=${encodeURIComponent(service.name)}`}
                  className="inline-flex items-center rounded-full border border-td-ink/14 bg-td-bg px-3.5 py-1.5 text-[12.5px] font-medium text-td-ink/84 transition-colors duration-200 hover:border-td-aqua/50 hover:text-td-aqua"
                >
                  Request Scope
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
