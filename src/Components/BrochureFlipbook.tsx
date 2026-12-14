"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileDown,
  Maximize2,
  RotateCcw,
  X,
} from "lucide-react";
import { EASE_OUT_EXPO } from "@/components/KineticPrimitives";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import type { BrochurePageItem, BrochureProjectItem } from "@/lib/projects";

interface BrochureSheet {
  sheetIndex: number;
  front: BrochurePageItem;
  back?: BrochurePageItem;
}

function buildSheets(pages: readonly BrochurePageItem[]): BrochureSheet[] {
  const result: BrochureSheet[] = [];
  for (let i = 0; i < pages.length; i += 2) {
    result.push({
      sheetIndex: result.length,
      front: pages[i],
      back: pages[i + 1],
    });
  }
  return result;
}

export function BrochureFlipbook({
  brochure,
  reducedMotion,
}: {
  brochure: BrochureProjectItem;
  reducedMotion: boolean;
}) {
  const sheets = useMemo(() => buildSheets(brochure.pages), [brochure.pages]);
  const totalSheets = sheets.length;

  const [flippedCount, setFlippedCount] = useState(0);
  const [activeSheet, setActiveSheet] = useState<number | null>(null);
  const flipTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [mobilePageIdx, setMobilePageIdx] = useState(0);
  const [mobileDir, setMobileDir] = useState<1 | -1>(1);
  const touchStartXRef = useRef<number | null>(null);

  const { setScrollLocked } = useSmoothScroll();
  const [fullscreenPageIdx, setFullscreenPageIdx] = useState<number | null>(
    null
  );

  useEffect(() => {
    setScrollLocked(fullscreenPageIdx !== null);
    return () => setScrollLocked(false);
  }, [fullscreenPageIdx, setScrollLocked]);

  const markTransitioningSheet = useCallback((sheetIdx: number) => {
    if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    setActiveSheet(sheetIdx);
    flipTimerRef.current = setTimeout(() => {
      setActiveSheet(null);
    }, 850);
  }, []);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    };
  }, []);

  const flipNextDesktop = useCallback(() => {
    setFlippedCount((prev) => {
      if (prev >= totalSheets) return prev;
      markTransitioningSheet(prev);
      return prev + 1;
    });
  }, [markTransitioningSheet, totalSheets]);

  const flipPrevDesktop = useCallback(() => {
    setFlippedCount((prev) => {
      if (prev <= 0) return prev;
      markTransitioningSheet(prev - 1);
      return prev - 1;
    });
  }, [markTransitioningSheet]);

  const jumpToDesktopStage = useCallback(
    (targetStage: number) => {
      const clamped = Math.max(0, Math.min(totalSheets, targetStage));
      if (clamped === flippedCount) return;
      const pivot = clamped > flippedCount ? flippedCount : clamped;
      markTransitioningSheet(pivot);
      setFlippedCount(clamped);
    },
    [flippedCount, markTransitioningSheet, totalSheets]
  );

  const goToMobilePage = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(brochure.pages.length - 1, nextIdx));
      if (clamped === mobilePageIdx) return;
      setMobileDir(clamped > mobilePageIdx ? 1 : -1);
      setMobilePageIdx(clamped);
    },
    [brochure.pages.length, mobilePageIdx]
  );

  useEffect(() => {
    if (fullscreenPageIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFullscreenPageIdx(null);
      } else if (e.key === "ArrowRight") {
        setFullscreenPageIdx((prev) =>
          prev === null ? null : Math.min(brochure.pages.length - 1, prev + 1)
        );
      } else if (e.key === "ArrowLeft") {
        setFullscreenPageIdx((prev) =>
          prev === null ? null : Math.max(0, prev - 1)
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreenPageIdx, brochure.pages.length]);

  const bookTranslateX =
    flippedCount === 0
      ? "-25%"
      : flippedCount === totalSheets
      ? "25%"
      : "0%";

  const stageLabel =
    flippedCount === 0
      ? `Closed Cover · Page 1 of ${brochure.pageCount}`
      : flippedCount === totalSheets
      ? `Back Cover · Page ${brochure.pageCount} of ${brochure.pageCount}`
      : `Open Spread · Pages ${flippedCount * 2}–${Math.min(
          brochure.pageCount,
          flippedCount * 2 + 1
        )} of ${brochure.pageCount}`;

  const currentInspectIndex =
    flippedCount === 0
      ? 0
      : flippedCount === totalSheets
      ? brochure.pages.length - 1
      : flippedCount * 2 - 1;

  const spreadStages = useMemo(() => {
    const items: { stage: number; label: string; detail: string }[] = [
      {
        stage: 0,
        label: "Cover",
        detail: brochure.pages[0]?.label ?? "Front Cover",
      },
    ];
    for (let s = 1; s < totalSheets; s++) {
      const leftLabel = brochure.pages[s * 2 - 1]?.label;
      const rightLabel = brochure.pages[s * 2]?.label;
      items.push({
        stage: s,
        label: `Pages ${s * 2}–${s * 2 + 1}`,
        detail:
          leftLabel && rightLabel
            ? `${leftLabel} & ${rightLabel}`
            : `Spread ${s}`,
      });
    }
    items.push({
      stage: totalSheets,
      label: "Back Cover",
      detail: brochure.pages[brochure.pages.length - 1]?.label ?? "Back Cover",
    });
    return items;
  }, [brochure.pages, totalSheets]);

  return (
    <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,4.35fr)_minmax(0,7.65fr)] lg:items-stretch lg:gap-8">
      {/* Left Studio Editorial Brief, Chapter Switcher & Quick Downloads */}
      <div className="flex min-w-0 flex-col justify-between gap-5">
        <div>
          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-td-cyan">
            {brochure.number} &middot; {brochure.category}
          </span>
          <h3 className="mt-1.5 text-[22px] font-medium leading-[1.18] tracking-[-0.03em] text-td-ink sm:text-[25px]">
            {brochure.clientName}
          </h3>
          <p className="mt-0.5 text-[14.5px] font-medium text-td-aqua">
            {brochure.title}
          </p>
          <p className="mt-2.5 text-[13.5px] leading-[1.6] text-td-ink/72">
            {brochure.subtitle}
          </p>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {brochure.deliverableTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-td-ink/10 bg-td-bg/85 px-2.5 py-1 text-[11px] font-medium text-td-ink/78"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Desktop Interactive Spread Switcher */}
        <div
          role="tablist"
          aria-label="Brochure booklet sections"
          className="hidden flex-col gap-1.5 border-y border-td-ink/[0.08] py-3.5 md:flex"
        >
          <span className="mb-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-td-ink/48">
            Interactive Spreads
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {spreadStages.map((item) => {
              const active = flippedCount === item.stage;
              return (
                <button
                  key={item.stage}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => jumpToDesktopStage(item.stage)}
                  className={`flex cursor-pointer flex-col rounded-xl border px-3 py-2 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                    active
                      ? "border-td-cyan/50 bg-td-navy-alt shadow-[0_8px_22px_rgba(var(--td-cyan-rgb),0.12)]"
                      : "border-td-ink/[0.08] bg-td-bg/55 hover:border-td-cyan/30 hover:bg-td-bg/85"
                  }`}
                >
                  <span
                    className={`text-[12px] font-medium ${
                      active ? "text-td-cyan" : "text-td-ink/86"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="mt-0.5 truncate text-[10.5px] text-td-ink/52">
                    {item.detail}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 md:hidden">
            <BookOpen className="size-4 text-td-aqua" aria-hidden="true" />
            <p className="text-[13px] font-medium text-td-ink/88">
              {brochure.pages[mobilePageIdx].label} &middot;{" "}
              {mobilePageIdx + 1} / {brochure.pageCount}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFullscreenPageIdx(currentInspectIndex)}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-td-ink/16 bg-td-bg/85 px-3.5 py-2 text-[12.5px] font-medium text-td-ink/88 transition-colors hover:border-td-aqua/50 hover:text-td-aqua md:inline-flex"
            >
              <Maximize2 className="size-3.5" aria-hidden="true" />
              <span>Zoom Reader</span>
            </button>

            <button
              type="button"
              onClick={() => setFullscreenPageIdx(mobilePageIdx)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-td-ink/16 bg-td-bg/85 px-3 py-1.5 text-[12px] font-medium text-td-ink/85 transition-colors hover:border-td-aqua/50 hover:text-td-aqua md:hidden"
            >
              <Maximize2 className="size-3.5" aria-hidden="true" />
              <span>Zoom</span>
            </button>

            <a
              href={brochure.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-td-ink px-4 py-2 text-[12.5px] font-medium text-td-btn-ink transition-transform duration-200 hover:-translate-y-0.5"
            >
              <FileDown className="size-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Right Column: Compact 3D Booklet Spotlight Stage */}
      <div className="min-w-0">
        {/* DESKTOP & TABLET (md+): Floating 3D Opening Booklet Stage */}
        <div className="hidden h-full md:block">
          <div
            tabIndex={0}
            role="region"
            aria-label="Interactive 3D brochure booklet. Use left and right arrow keys to flip pages."
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                flipNextDesktop();
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                flipPrevDesktop();
              }
            }}
            className="relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-td-ink/[0.08] bg-[radial-gradient(ellipse_at_center,rgba(var(--td-cyan-rgb),0.11)_0%,rgba(var(--td-cyan-rgb),0.02)_58%,transparent_100%)] px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan lg:px-6 lg:py-5"
          >
            {/* Slim Top Status Row */}
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-[12px] font-medium text-td-ink/84">
                <BookOpen className="size-3.5 text-td-aqua" aria-hidden="true" />
                <span>{stageLabel}</span>
              </span>
              {flippedCount > 0 ? (
                <button
                  type="button"
                  onClick={() => jumpToDesktopStage(0)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-td-cyan transition-colors hover:text-td-aqua"
                >
                  <RotateCcw className="size-3" />
                  <span>Close Cover</span>
                </button>
              ) : (
                <span className="text-[11px] font-medium text-td-ink/46">
                  Use arrows or click cover
                </span>
              )}
            </div>

            {/* Ambient studio shadow beneath book */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[18%] bottom-14 h-9 rounded-full bg-black/45 blur-2xl"
            />

            <div
              className="relative mx-auto my-auto w-full max-w-[460px] lg:max-w-[490px] xl:max-w-[530px]"
              style={{
                aspectRatio: `${brochure.aspectRatio * 2}`,
                perspective: "2400px",
              }}
            >
            <div
              className="relative h-full w-full"
              style={{
                transformStyle: "preserve-3d",
                transform: `translateX(${bookTranslateX}) rotateX(1.5deg)`,
                transition: reducedMotion
                  ? "none"
                  : "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {flippedCount > 0 && flippedCount < totalSheets && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-[3px] -translate-x-1/2 bg-black/30 blur-[1px]"
                />
              )}

              {sheets.map((sheet) => {
                const isFlipped = sheet.sheetIndex < flippedCount;
                const isTransitioning = activeSheet === sheet.sheetIndex;

                const computedZIndex = isTransitioning
                  ? 40
                  : isFlipped
                  ? 10 + sheet.sheetIndex
                  : 10 + (totalSheets - sheet.sheetIndex);

                return (
                  <div
                    key={sheet.sheetIndex}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "50%",
                      width: "50%",
                      height: "100%",
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                      transform: isFlipped
                        ? "rotateY(-180deg)"
                        : "rotateY(0deg)",
                      zIndex: computedZIndex,
                      transition: reducedMotion
                        ? "none"
                        : "transform 850ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {/* FRONT PAGE */}
                    <button
                      type="button"
                      onClick={flipNextDesktop}
                      aria-label={`Flip forward from ${sheet.front.title}`}
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                      className={`group/page absolute inset-0 cursor-pointer overflow-hidden rounded-r-[10px] border border-td-ink/15 bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                        sheet.sheetIndex === 0 && flippedCount === 0
                          ? "shadow-[4px_4px_0_rgba(241,245,249,0.88),8px_8px_0_rgba(226,232,240,0.65),0_22px_50px_rgba(3,7,18,0.45)]"
                          : "shadow-[0_18px_42px_rgba(3,7,18,0.34)]"
                      }`}
                    >
                      <img
                        src={sheet.front.src}
                        alt={sheet.front.alt}
                        loading={sheet.sheetIndex === 0 ? "eager" : "lazy"}
                        decoding="async"
                        draggable={false}
                        className="h-full w-full select-none object-cover"
                      />

                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-black/26 via-black/6 to-transparent ${
                          sheet.sheetIndex === 0 ? "w-4 opacity-60" : "w-11"
                        }`}
                      />

                      {sheet.sheetIndex === 0 && flippedCount === 0 && (
                        <div className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-td-bg/92 px-3.5 py-1.5 text-[12px] font-medium text-td-cyan shadow-[0_10px_28px_rgba(3,7,18,0.45)] ring-1 ring-td-cyan/40 backdrop-blur-md transition-transform duration-300 group-hover/page:translate-x-0.5">
                          <BookOpen className="size-3.5 text-td-aqua" />
                          <span>Click Cover to Open</span>
                          <ChevronRight className="size-3.5" />
                        </div>
                      )}

                      {sheet.sheetIndex > 0 && (
                        <div className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/72 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/page:opacity-100">
                          <span>Turn Page</span>
                          <ChevronRight className="size-3" />
                        </div>
                      )}
                    </button>

                    {/* BACK PAGE */}
                    {sheet.back && (
                      <button
                        type="button"
                        onClick={flipPrevDesktop}
                        aria-label={`Turn back from ${sheet.back.title}`}
                        style={{
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                        }}
                        className="group/pageback absolute inset-0 cursor-pointer overflow-hidden rounded-l-[10px] border border-td-ink/15 bg-white text-left shadow-[0_18px_42px_rgba(3,7,18,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan"
                      >
                        <img
                          src={sheet.back.src}
                          alt={sheet.back.alt}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="h-full w-full select-none object-cover"
                        />

                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-y-0 right-0 bg-gradient-to-l from-black/26 via-black/6 to-transparent ${
                            sheet.sheetIndex === totalSheets - 1
                              ? "w-4 opacity-60"
                              : "w-11"
                          }`}
                        />

                        {sheet.sheetIndex === totalSheets - 1 &&
                          flippedCount === totalSheets && (
                            <div className="pointer-events-none absolute left-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-td-bg/92 px-3.5 py-1.5 text-[12px] font-medium text-td-cyan shadow-[0_10px_28px_rgba(3,7,18,0.45)] ring-1 ring-td-cyan/40 backdrop-blur-md transition-transform duration-300 group-hover/pageback:-translate-x-0.5">
                              <ChevronLeft className="size-3.5" />
                              <span>Flip Back Inside</span>
                            </div>
                          )}

                        {sheet.sheetIndex < totalSheets - 1 && (
                          <div className="pointer-events-none absolute left-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/72 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/pageback:opacity-100">
                            <ChevronLeft className="size-3" />
                            <span>Previous Page</span>
                          </div>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Slim Integrated Flip Control Bar */}
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-td-ink/10 pt-3.5">
            <button
              type="button"
              onClick={flipPrevDesktop}
              disabled={flippedCount === 0}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-td-ink/16 bg-td-bg px-3.5 py-1.5 text-[12.5px] font-medium text-td-ink transition-colors hover:border-td-aqua/55 hover:text-td-aqua disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="size-3.5" />
              <span>Prev</span>
            </button>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              {spreadStages.map((item) => (
                <button
                  key={item.stage}
                  type="button"
                  tabIndex={-1}
                  onClick={() => jumpToDesktopStage(item.stage)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    flippedCount === item.stage
                      ? "w-6 bg-td-cyan"
                      : "w-1.5 bg-td-ink/25 hover:bg-td-ink/45"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={flipNextDesktop}
              disabled={flippedCount === totalSheets}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-td-ink px-4 py-1.5 text-[12.5px] font-medium text-td-btn-ink transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
            >
              <span>{flippedCount === 0 ? "Open Booklet" : "Next Spread"}</span>
              <ChevronRight className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE (< md): Crisp Single-Page 3D Hinge Flipbook with Touch Swipe */}
      <div className="md:hidden">
        <div
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const startX = touchStartXRef.current;
            const endX = e.changedTouches[0]?.clientX;
            touchStartXRef.current = null;
            if (startX === null || endX === undefined) return;
            const delta = endX - startX;
            if (delta < -40) goToMobilePage(mobilePageIdx + 1);
            else if (delta > 40) goToMobilePage(mobilePageIdx - 1);
          }}
          className="relative mx-auto overflow-hidden rounded-[18px] bg-[radial-gradient(ellipse_at_top,rgba(var(--td-cyan-rgb),0.09),transparent_70%)] py-2"
        >
          <div
            className="relative mx-auto w-full max-w-[340px]"
            style={{
              aspectRatio: `${brochure.aspectRatio}`,
              perspective: "1600px",
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mobilePageIdx}
                initial={
                  reducedMotion
                    ? false
                    : {
                        opacity: 0.4,
                        rotateY: mobileDir > 0 ? 55 : -55,
                      }
                }
                animate={{ opacity: 1, rotateY: 0 }}
                exit={
                  reducedMotion
                    ? undefined
                    : {
                        opacity: 0.25,
                        rotateY: mobileDir > 0 ? -75 : 75,
                      }
                }
                transition={{
                  duration: reducedMotion ? 0 : 0.42,
                  ease: EASE_OUT_EXPO,
                }}
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                }}
                onClick={() =>
                  goToMobilePage(
                    mobilePageIdx < brochure.pages.length - 1
                      ? mobilePageIdx + 1
                      : 0
                  )
                }
                className="relative h-full w-full cursor-pointer overflow-hidden rounded-r-[10px] border border-td-ink/16 bg-white shadow-[0_18px_36px_rgba(3,7,18,0.36)]"
              >
                <img
                  src={brochure.pages[mobilePageIdx].src}
                  alt={brochure.pages[mobilePageIdx].alt}
                  className="h-full w-full select-none object-cover"
                  draggable={false}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/22 to-transparent"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => goToMobilePage(mobilePageIdx - 1)}
              disabled={mobilePageIdx === 0}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-td-ink/16 bg-td-bg px-3 py-2 text-[12.5px] font-medium text-td-ink disabled:opacity-40 sm:px-3.5"
            >
              <ChevronLeft className="size-3.5" />
              <span>Prev</span>
            </button>

            <div className="flex items-center gap-1.5">
              {brochure.pages.map((p, idx) => (
                <button
                  key={p.pageNumber}
                  type="button"
                  aria-label={`View ${p.label}`}
                  onClick={() => goToMobilePage(idx)}
                  className={`h-2 rounded-full transition-all ${
                    mobilePageIdx === idx
                      ? "w-5 bg-td-aqua"
                      : "w-2 bg-td-ink/25"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToMobilePage(mobilePageIdx + 1)}
              disabled={mobilePageIdx === brochure.pages.length - 1}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-td-ink px-3 py-2 text-[12.5px] font-medium text-td-btn-ink disabled:opacity-40 sm:px-3.5"
            >
              <span>{mobilePageIdx === 0 ? "Open" : "Next"}</span>
              <ChevronRight className="size-3.5" />
            </button>
          </div>
        </div>
        </div>
      </div>

      {/* Fullscreen High-Resolution Brochure Zoom Reader Modal */}
      <AnimatePresence>
        {fullscreenPageIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${brochure.clientName} Brochure Fullscreen Viewer`}
            data-lenis-prevent
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setFullscreenPageIdx(null)}
          >
            <div
              className="relative flex max-h-full w-full max-w-[780px] flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex w-full items-center justify-between gap-3 text-white">
                <span className="text-[13px] font-medium text-white/88">
                  {brochure.pages[fullscreenPageIdx].title} (
                  {fullscreenPageIdx + 1}/{brochure.pageCount})
                </span>
                <button
                  type="button"
                  onClick={() => setFullscreenPageIdx(null)}
                  aria-label="Close fullscreen reader"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="relative max-h-[calc(100vh-148px)] w-full overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl sm:max-h-[74vh]">
                <img
                  src={brochure.pages[fullscreenPageIdx].src}
                  alt={brochure.pages[fullscreenPageIdx].alt}
                  className="mx-auto max-h-[calc(100vh-148px)] w-auto object-contain sm:max-h-[74vh]"
                />
              </div>

              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setFullscreenPageIdx((p) =>
                      p === null ? 0 : Math.max(0, p - 1)
                    )
                  }
                  disabled={fullscreenPageIdx === 0}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white/20 disabled:opacity-35"
                >
                  <ChevronLeft className="size-4" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFullscreenPageIdx((p) =>
                      p === null
                        ? 0
                        : Math.min(brochure.pages.length - 1, p + 1)
                    )
                  }
                  disabled={fullscreenPageIdx === brochure.pages.length - 1}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white/20 disabled:opacity-35"
                >
                  <span>Next</span>
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
