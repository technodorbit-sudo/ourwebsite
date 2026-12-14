"use client";

import { useState } from "react";
import {
  ArrowUp,
  Database,
  FileCode2,
  Film,
  Layers,
  Palette,
  Sparkles,
} from "lucide-react";
import {
  CREATIVE_ROUTINES,
  GROWTH_PREVIEW,
  OPS_MODULES,
  OPS_OUTCOMES,
  WEB_VARIANTS,
} from "@/lib/features";

function WindowChrome({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[20px] border border-td-ink/12 bg-td-card shadow-[var(--td-card-shadow),inset_0_1px_0_rgba(244,248,255,0.06)]">
      {/* Subtle top edge highlight matching active accent gleam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/55 to-transparent"
      />
      <div className="flex items-center gap-3 border-b border-td-ink/[0.08] px-5 py-3.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-td-ink/16" />
          <span className="h-2.5 w-2.5 rounded-full bg-td-ink/16" />
          <span className="h-2.5 w-2.5 rounded-full bg-td-ink/16" />
        </div>
        <span className="text-[12px] font-medium tracking-[-0.01em] text-td-ink/50">
          {title}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        {children}
      </div>
    </div>
  );
}

function StorefrontCardContent() {
  const [variantId, setVariantId] = useState<string>(WEB_VARIANTS[0].id);
  const current =
    WEB_VARIANTS.find((v) => v.id === variantId) ?? WEB_VARIANTS[0];

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div>
        <div className="flex items-center justify-between gap-3 rounded-xl border border-td-ink/10 bg-td-navy-alt px-4 py-3">
          <span className="truncate text-[13.5px] text-td-ink/80">
            {current.prompt}
          </span>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-td-cyan to-td-aqua text-td-btn-ink">
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2.4} />
          </span>
        </div>

        <div className="mt-4 rounded-2xl border border-td-ink/[0.08] bg-td-bg/85 p-5">
          <p className="text-[14px] font-medium text-td-ink">
            {current.headline}
          </p>
          <p className="mt-2.5 text-[13.5px] leading-[1.62] text-td-ink/66">
            {current.body}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {WEB_VARIANTS.map((v) => {
          const active = v.id === current.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => setVariantId(v.id)}
              className={`h-8 cursor-pointer rounded-full px-4 text-[12.5px] font-medium transition-all duration-200 ${
                active
                  ? "bg-td-ink text-td-btn-ink shadow-[0_4px_16px_rgba(3,7,18,0.18)]"
                  : "border border-td-ink/12 bg-td-navy/65 text-td-ink/68 hover:border-td-cyan/40 hover:text-td-ink"
              }`}
            >
              {v.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function OperationsCardContent() {
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex flex-col gap-2">
        {OPS_MODULES.map((mod, idx) => (
          <div
            key={mod.name}
            className="flex items-center justify-between rounded-xl border border-td-ink/10 bg-td-navy-alt/85 px-4 py-2.5"
          >
            <div className="flex items-center gap-3">
              {idx === 0 ? (
                <Database className="h-4 w-4 text-td-cyan" strokeWidth={1.75} />
              ) : idx === 1 ? (
                <Layers className="h-4 w-4 text-td-aqua" strokeWidth={1.75} />
              ) : (
                <FileCode2 className="h-4 w-4 text-td-orbit" strokeWidth={1.75} />
              )}
              <span className="text-[13.5px] font-medium text-td-ink/90">
                {mod.name}
              </span>
            </div>
            <span className="text-[12px] text-td-ink/48">{mod.meta}</span>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-td-ink/[0.08] bg-td-bg/85 p-4">
        <ul className="flex flex-col gap-2.5">
          {OPS_OUTCOMES.map((line, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-td-aqua/16 text-[11px] font-semibold text-td-aqua">
                {idx + 1}
              </span>
              <span className="text-[13px] leading-[1.5] text-td-ink/78">
                {line}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function GrowthCardContent() {
  return (
    <div className="flex h-full flex-col justify-center gap-4">
      <div className="ml-auto max-w-[85%] rounded-full bg-td-ink px-5 py-2.5 text-[13.5px] font-medium text-td-btn-ink shadow-lg">
        {GROWTH_PREVIEW.question}
      </div>

      <div className="rounded-2xl border border-td-ink/12 bg-td-navy-alt/90 p-5">
        <p className="text-[14px] leading-[1.65] text-td-ink/86">
          {GROWTH_PREVIEW.answer}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {GROWTH_PREVIEW.sources.map((src, idx) => (
            <span
              key={src}
              className="inline-flex items-center gap-2 rounded-full border border-td-ink/12 bg-td-navy px-3 py-1 text-[12px] text-td-ink/78"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-td-cyan/20 text-[10px] font-semibold text-td-cyan">
                {idx + 1}
              </span>
              {src}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CreativeCardContent() {
  const [enabledMap, setEnabledMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      CREATIVE_ROUTINES.map((item) => [item.id, item.defaultEnabled])
    )
  );

  const toggleItem = (id: string) => {
    setEnabledMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex h-full flex-col justify-center gap-3">
      {CREATIVE_ROUTINES.map((item, idx) => {
        const enabled = enabledMap[item.id];
        return (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-td-ink/10 bg-td-navy-alt/85 px-4 py-3.5"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-td-navy text-td-cyan ring-1 ring-td-ink/10">
                {idx === 0 ? (
                  <Palette className="h-4 w-4" strokeWidth={1.75} />
                ) : idx === 1 ? (
                  <Film className="h-4 w-4 text-td-aqua" strokeWidth={1.75} />
                ) : (
                  <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                )}
              </span>
              <div>
                <p className="text-[13.5px] font-medium text-td-ink">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[12px] text-td-ink/52">
                  {item.schedule}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              aria-label={`Toggle ${item.title}`}
              onClick={() => toggleItem(item.id)}
              className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                enabled ? "bg-td-aqua" : "bg-td-ink/18"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                  enabled ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function FeatureWindowCard({
  index,
  windowTitle,
}: {
  index: number;
  windowTitle: string;
}) {
  return (
    <WindowChrome title={windowTitle}>
      {index === 0 && <StorefrontCardContent />}
      {index === 1 && <OperationsCardContent />}
      {index === 2 && <GrowthCardContent />}
      {index === 3 && <CreativeCardContent />}
    </WindowChrome>
  );
}
