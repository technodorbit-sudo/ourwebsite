import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export interface SplitHeadingRevealOptions {
  /** Heading element to split and animate. */
  heading: HTMLElement | null;
  /** Optional subtitle/description element revealed together cleanly. */
  description?: HTMLElement | null;
  /** Optional GSAP context scope (falls back to `heading`). */
  scope?: HTMLElement | null;
  /** Whether to respect prefers-reduced-motion. */
  reducedMotion?: boolean;
  /** Use ScrollTrigger entrance (`true` default) or run immediately (`false` for hero). */
  useScrollTrigger?: boolean;
  /** ScrollTrigger start position (default `"top 84%"`). */
  start?: string;
  duration?: number;
  stagger?: number;
  descDuration?: number;
  descDelay?: number;
  descY?: number;
}

/**
 * Animates heading words cleanly and immediately reverts `SplitType` DOM wrappers
 * when the reveal finishes OR when the heading's layout width changes (e.g. viewport resize
 * or responsive breakpoint transitions), preventing frozen line-break wrapping bugs.
 */
export function setupSplitHeadingReveal({
  heading,
  description = null,
  scope = null,
  reducedMotion = false,
  useScrollTrigger = true,
  start = "top 84%",
  duration = 0.8,
  stagger = 0.038,
  descDuration = 0.75,
  descDelay = 0.12,
  descY = 20,
}: SplitHeadingRevealOptions): () => void {
  if (!heading || reducedMotion) return () => {};

  let split: SplitType | null = null;
  let wordTween: gsap.core.Tween | null = null;
  let completed = false;
  let lastWidth = Math.round(heading.getBoundingClientRect().width);
  let ctx: gsap.Context | null = null;
  let resizeObserver: ResizeObserver | null = null;

  const revertSplit = () => {
    if (wordTween) {
      wordTween.scrollTrigger?.kill();
      wordTween.kill();
      wordTween = null;
    }
    if (split) {
      split.revert();
      split = null;
    }
  };

  // Guard against splitting inside collapsed/narrow pre-layout boxes (< 140px)
  if (lastWidth >= 140) {
    ctx = gsap.context(() => {
      split = new SplitType(heading, {
        types: "lines,words",
        tagName: "span",
      });

      if (split.lines) {
        for (const line of split.lines) {
          line.style.overflow = "hidden";
          line.style.display = "block";
        }
      }

      if (split.words && split.words.length > 0) {
        wordTween = gsap.from(split.words, {
          yPercent: 112,
          opacity: 0,
          duration,
          stagger,
          ease: "power3.out",
          clearProps: "transform,opacity",
          onComplete: () => {
            completed = true;
            revertSplit();
          },
          ...(useScrollTrigger
            ? {
                scrollTrigger: {
                  trigger: heading,
                  start,
                  once: true,
                },
              }
            : {}),
        });
      }

      if (description) {
        gsap.from(description, {
          y: descY,
          opacity: 0,
          duration: descDuration,
          delay: descDelay,
          ease: "power3.out",
          clearProps: "transform,opacity",
          ...(useScrollTrigger
            ? {
                scrollTrigger: {
                  trigger: heading,
                  start,
                  once: true,
                },
              }
            : {}),
        });
      }
    }, scope ?? heading);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry || completed) return;
        const nextWidth = Math.round(entry.contentRect.width);
        if (Math.abs(nextWidth - lastWidth) > 4) {
          lastWidth = nextWidth;
          // Drop stale line-break spans immediately when viewport/container width changes
          if (split && split.words) {
            gsap.set(split.words, { clearProps: "transform,opacity" });
          }
          revertSplit();
        }
      });
      resizeObserver.observe(heading);
    }
  }

  return () => {
    resizeObserver?.disconnect();
    ctx?.revert();
    revertSplit();
  };
}
