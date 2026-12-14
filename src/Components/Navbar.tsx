"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { NAV_BRAND, NAV_CTA, NAV_LINKS } from "@/lib/navigation";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Preserves the exact original Techno Dorbit logo proportions and artwork from
 * public/logo.png (300x300 PNG whose non-transparent bounds occupy x:25..274, y:70..208).
 * Trims only transparent outer padding cleanly so the stacked TD emblem + wordmark
 * fits crisply at vertical center inside the 46px frosted navbar pill.
 */
function BrandLogo() {
  return (
    <span
      className="relative block h-[35px] w-[63px] shrink-0 overflow-hidden sm:h-[38px] sm:w-[69px]"
      aria-hidden="true"
    >
      <img
        src={NAV_BRAND.logoSrc}
        alt={NAV_BRAND.logoAlt}
        width={300}
        height={300}
        className="pointer-events-none absolute -left-[6.3px] -top-[17.6px] h-[75.5px] w-[75.5px] max-w-none select-none object-contain sm:-left-[6.8px] sm:-top-[19.1px] sm:h-[82px] sm:w-[82px]"
        decoding="async"
      />
    </span>
  );
}

function NavMenuList({
  reducedMotion,
  pathname,
  onNavigate,
}: {
  reducedMotion: boolean;
  pathname: string;
  onNavigate: (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => void;
}) {
  return (
    <nav aria-label="Main Navigation">
      <ul className="flex flex-col gap-0.5">
        {NAV_LINKS.map((item, index) => {
          const isActive =
            item.href === pathname ||
            (item.href !== "/" && pathname.startsWith(`${item.href}/`));
          const link = (
            <Link
              href={item.href}
              onClick={(e) => onNavigate(e, item.href)}
              className={`group flex h-[42px] items-center justify-between rounded-[12px] px-3.5 text-[17px] font-normal tracking-[-0.015em] transition-colors duration-200 hover:bg-td-navy/90 hover:text-td-ink focus-visible:bg-td-navy/90 focus-visible:text-td-ink focus-visible:outline-none sm:h-[44px] sm:text-[18px] ${
                isActive ? "bg-td-navy/75 text-td-cyan" : "text-td-ink/88"
              }`}
            >
              <span className="relative flex items-center gap-2 py-0.5">
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-td-aqua"
                  />
                )}
                <span>{item.label}</span>
                {/* Animated accent underline */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-td-cyan to-td-aqua transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-td-ink/40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-td-cyan group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:text-td-cyan"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          );

          if (reducedMotion) {
            return <li key={item.id}>{link}</li>;
          }

          return (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.24,
                delay: 0.04 + index * 0.03,
                ease: EASE_OUT_EXPO,
              }}
            >
              {link}
            </motion.li>
          );
        })}
      </ul>
    </nav>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  const prefersReducedMotion = useReducedMotionPreference();
  const { scrollTo } = useSmoothScroll();

  // Subtle magnetic cursor attraction on the primary CTA pill
  const magnetX = useMotionValue(0);
  const magnetY = useMotionValue(0);
  const smoothX = useSpring(magnetX, { stiffness: 280, damping: 24, mass: 0.4 });
  const smoothY = useSpring(magnetY, { stiffness: 280, damping: 24, mass: 0.4 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        dropdownRef.current?.contains(target) ||
        toggleButtonRef.current?.contains(target)
      ) {
        return;
      }
      setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  const handleCtaPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const node = ctaRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
    const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
    magnetX.set(offsetX);
    magnetY.set(offsetY);
  };

  const handleCtaPointerLeave = () => {
    magnetX.set(0);
    magnetY.set(0);
  };

  const handleAnchorNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMenuOpen(false);
    if (href === "/" && pathname === "/") {
      event.preventDefault();
      scrollTo(0);
      return;
    }
    if (href === "#top") {
      event.preventDefault();
      scrollTo(0);
      return;
    }
    if (href.startsWith("/#") && pathname === "/") {
      const hash = href.slice(1);
      const target = document.querySelector(hash);
      if (target) {
        event.preventDefault();
        scrollTo(hash);
      }
      return;
    }
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        scrollTo(href);
      }
    }
  };

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-50"
      aria-label="Primary Header"
    >
      <div className="mx-auto flex w-full items-start justify-between gap-2.5 p-3 sm:gap-3 sm:p-4">
        {/* Left Brand Pill */}
        <Link
          href={NAV_BRAND.href}
          onClick={(e) => handleAnchorNavigation(e, NAV_BRAND.href)}
          data-scrolled={scrolled}
          aria-label={`${NAV_BRAND.name} — Home`}
          className="td-nav-pill pointer-events-auto group flex h-[46px] items-center rounded-full px-[14px] text-td-ink transition-[padding] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan/70 sm:h-[50px] sm:px-4"
        >
          <span className="td-logo-frame inline-flex items-center">
            <BrandLogo />
          </span>

          {/* Desktop Tagline — collapses cleanly when scrolled like reference header */}
          <AnimatePresence initial={false}>
            {!scrolled && (
              <motion.span
                key="nav-tagline"
                initial={
                  prefersReducedMotion
                    ? false
                    : { width: 0, opacity: 0, marginLeft: 0 }
                }
                animate={{ width: "auto", opacity: 1, marginLeft: 12 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { width: 0, opacity: 0, marginLeft: 0 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.35,
                  ease: EASE_OUT_EXPO,
                }}
                className="hidden items-center overflow-hidden sm:inline-flex"
              >
                <span
                  className="mr-3 h-3.5 w-px shrink-0 bg-td-ink/16"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap pr-0.5 text-[13.5px] font-normal tracking-[-0.01em] text-td-ink/78 transition-colors duration-300 group-hover:text-td-ink">
                  {NAV_BRAND.tagline}
                </span>
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        {/* Right Action Cluster: CTA Pill + Menu Toggle Pill */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5">
          {/* Primary CTA Pill */}
          <motion.div
            ref={ctaRef}
            onPointerMove={handleCtaPointerMove}
            onPointerLeave={handleCtaPointerLeave}
            style={
              prefersReducedMotion ? undefined : { x: smoothX, y: smoothY }
            }
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          >
            <Link
              href={NAV_CTA.href}
              onClick={(e) => handleAnchorNavigation(e, NAV_CTA.href)}
              data-scrolled={scrolled}
              className="td-nav-pill group relative inline-flex h-[46px] items-center justify-center overflow-hidden rounded-full px-4 text-[13.5px] font-medium tracking-[-0.01em] text-td-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan/80 sm:h-[50px] sm:px-5 sm:text-[14px]"
            >
              {/* Animated gradient fill transition on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-bottom translate-y-full rounded-full bg-gradient-to-r from-td-cyan via-td-aqua to-td-orbit opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
              />
              <span className="relative z-10 flex items-center gap-1.5 transition-colors duration-250 group-hover:text-td-btn-ink">
                <span className="sm:hidden">{NAV_CTA.mobileLabel}</span>
                <span className="hidden sm:inline">{NAV_CTA.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </Link>
          </motion.div>

          {/* Menu Toggle Button Pill (morphing = to X) */}
          <motion.button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            data-scrolled={scrolled}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="td-nav-dropdown"
            className={`td-nav-pill group relative flex h-[46px] w-[56px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan/80 sm:h-[50px] sm:w-[64px] ${
              menuOpen ? "!border-td-cyan/45 !bg-td-navy/92" : ""
            }`}
          >
            <span className="relative flex h-3.5 w-[18px] flex-col items-center justify-center">
              <motion.span
                aria-hidden="true"
                animate={
                  menuOpen
                    ? { rotate: 45, y: 0 }
                    : { rotate: 0, y: -3.5 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.24,
                  ease: EASE_OUT_EXPO,
                }}
                className="absolute h-[1.5px] w-[18px] rounded-full bg-td-ink transition-colors duration-200 group-hover:bg-td-cyan"
              />
              <motion.span
                aria-hidden="true"
                animate={
                  menuOpen
                    ? { rotate: -45, y: 0 }
                    : { rotate: 0, y: 3.5 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.24,
                  ease: EASE_OUT_EXPO,
                }}
                className="absolute h-[1.5px] w-[18px] rounded-full bg-td-ink transition-colors duration-200 group-hover:bg-td-cyan"
              />
            </span>
          </motion.button>
        </div>
      </div>

      {/* Floating Rounded Dropdown Menu Card (top-right aligned below header) */}
      {prefersReducedMotion ? (
        menuOpen ? (
          <div
            ref={dropdownRef}
            id="td-nav-dropdown"
            role="dialog"
            aria-label="Site navigation"
            className="pointer-events-auto fixed right-3 top-[70px] w-[calc(100vw-24px)] max-w-[320px] origin-top-right rounded-[20px] border border-td-cyan/20 bg-td-panel/96 p-2.5 shadow-[var(--td-card-shadow)] backdrop-blur-2xl sm:right-4 sm:top-[82px] sm:w-[320px]"
          >
            <NavMenuList reducedMotion pathname={pathname} onNavigate={handleAnchorNavigation} />
          </div>
        ) : null
      ) : (
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="td-nav-dropdown"
              ref={dropdownRef}
              id="td-nav-dropdown"
              role="dialog"
              aria-label="Site navigation"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="pointer-events-auto fixed right-3 top-[70px] w-[calc(100vw-24px)] max-w-[320px] origin-top-right rounded-[20px] border border-td-cyan/20 bg-td-panel/96 p-2.5 shadow-[var(--td-card-shadow)] backdrop-blur-2xl sm:right-4 sm:top-[82px] sm:w-[320px]"
            >
              <NavMenuList
                reducedMotion={false}
                pathname={pathname}
                onNavigate={handleAnchorNavigation}
              />
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </header>
  );
}
