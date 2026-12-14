import type { ServiceLogoId } from "@/lib/services";

export function ServiceLogoMark({
  id,
  className,
}: {
  id: ServiceLogoId;
  className?: string;
}) {
  switch (id) {
    // Browser + code brackets emblem for Custom Websites
    case "websites":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect
            x="3"
            y="5"
            width="26"
            height="22"
            rx="4.5"
            fill="#101A2C"
            stroke="var(--td-cyan)"
            strokeWidth="2"
          />
          <path d="M3 11H29" stroke="var(--td-cyan)" strokeWidth="1.6" strokeOpacity="0.6" />
          <circle cx="7" cy="8" r="1" fill="var(--td-aqua)" />
          <circle cx="10.5" cy="8" r="1" fill="var(--td-cyan)" />
          <path
            d="M12.5 16L9 19L12.5 22M19.5 16L23 19L19.5 22M17 15L15 23"
            stroke="#F4F8FF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // Next.js / React architectural orbital N mark
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="var(--td-ink)" />
          <path
            d="M11.2 21.5V10.5L22.6 24.4"
            stroke="var(--td-btn-ink)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.8 10.5V17.5"
            stroke="var(--td-orbit)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    // Iconic commerce shopping bag mark for Shopify Stores
    case "shopify":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.5 9.5C11.5 6.8 13.5 5 16 5C18.5 5 20.5 6.8 20.5 9.5"
            stroke="var(--td-aqua)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M6.5 9.8H25.5L27 26.2C27.1 27.2 26.3 28 25.3 28H6.7C5.7 28 4.9 27.2 5 26.2L6.5 9.8Z"
            fill="var(--td-aqua)"
          />
          <path
            d="M18.6 15.2C17.8 14.5 16.4 14.3 15.3 14.7C14.1 15.2 13.8 16.5 14.7 17.3C15.6 18 17.6 18.2 18.4 19.2C19.2 20.2 18.7 21.7 17.2 22.1C15.9 22.4 14.4 22 13.5 21.2"
            stroke="#070B13"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    // Iconic circular W editorial crest for WordPress
    case "wordpress":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle
            cx="16"
            cy="16"
            r="12"
            stroke="var(--td-cyan)"
            strokeWidth="2.1"
            fill="#101A2C"
          />
          <path
            d="M9.5 11.5L13 21.8L16.2 13.5L19.4 21.8L22.5 11.5"
            stroke="#F4F8FF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // Connected customer cloud pipeline mark for Custom CRM
    case "crm":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M8.5 23H22.8C25.7 23 28 20.8 28 18C28 15.5 26.1 13.4 23.7 13C23.1 9.6 20.1 7 16.5 7C13.3 7 10.6 9.1 9.6 12C6.4 12.2 4 14.8 4 18C4 20.8 6 23 8.5 23Z"
            fill="var(--td-orbit)"
          />
          <circle cx="12.5" cy="15.8" r="2.1" fill="#F4F8FF" />
          <circle cx="19.8" cy="14.5" r="2.1" fill="var(--td-aqua)" />
          <path
            d="M14.3 15.5L17.9 14.8"
            stroke="#F4F8FF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    // Isometric enterprise cube / modular blocks mark for ERP Systems
    case "erp":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 4L27 10L16 16L5 10L16 4Z"
            fill="var(--td-cyan)"
          />
          <path
            d="M5 10V22L16 28V16L5 10Z"
            fill="var(--td-orbit)"
          />
          <path
            d="M27 10V22L16 28V16L27 10Z"
            fill="var(--td-aqua)"
          />
        </svg>
      );

    // Precision mobile app emblem for iOS & Android Apps
    case "mobile":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect
            x="9"
            y="3.5"
            width="14"
            height="25"
            rx="3.5"
            fill="#101A2C"
            stroke="var(--td-aqua)"
            strokeWidth="2"
          />
          <rect x="13.2" y="6.2" width="5.6" height="1.5" rx="0.75" fill="#F4F8FF" fillOpacity="0.6" />
          <rect x="12.5" y="11" width="7" height="7" rx="2" fill="url(#tdMobileAppGrad)" />
          <circle cx="16" cy="24.2" r="1.2" fill="var(--td-cyan)" />
          <defs>
            <linearGradient id="tdMobileAppGrad" x1="12.5" y1="11" x2="19.5" y2="18">
              <stop offset="0%" stopColor="var(--td-cyan)" />
              <stop offset="100%" stopColor="var(--td-aqua)" />
            </linearGradient>
          </defs>
        </svg>
      );

    // Modular 4-tile creative geometry mark for UI / UX Design
    case "uiux":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="7" y="4.5" width="8.5" height="7.5" rx="3.75" fill="var(--td-orbit)" />
          <rect x="16.5" y="4.5" width="8.5" height="7.5" rx="3.75" fill="var(--td-cyan)" />
          <rect x="7" y="12.5" width="8.5" height="7.5" rx="3.75" fill="var(--td-aqua)" />
          <circle cx="20.75" cy="16.25" r="3.75" fill="var(--td-ink)" />
          <path
            d="M7 23.75C7 21.96 8.46 20.5 10.25 20.5H15.5V24.25C15.5 26.04 14.04 27.5 12.25 27.5H10.75C8.68 27.5 7 25.82 7 23.75Z"
            fill="var(--td-cyan)"
          />
        </svg>
      );

    // Growth search / analytics radar mark for Technical SEO
    case "seo":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle
            cx="14"
            cy="14"
            r="9.5"
            fill="#101A2C"
            stroke="var(--td-aqua)"
            strokeWidth="2.2"
          />
          <path
            d="M21.2 21.2L27.5 27.5"
            stroke="var(--td-cyan)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M9.5 16.5L12.8 13.2L15.2 15.2L19 10.8"
            stroke="#F4F8FF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // Precision vector pen nib mark for Graphic Design
    case "graphics":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 4L25 18L19.5 24H12.5L7 18L16 4Z"
            fill="var(--td-cyan)"
          />
          <rect x="11" y="24" width="10" height="4" rx="1.2" fill="var(--td-ink)" />
          <path d="M16 4V15.5" stroke="#070B13" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="17" r="2.1" fill="#070B13" />
        </svg>
      );

    // Studio reel + play triangle mark for Animated Videos
    case "motion":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="6"
            width="25"
            height="20"
            rx="5"
            fill="var(--td-orbit)"
          />
          <rect x="6.5" y="9" width="2.2" height="2.2" rx="0.6" fill="#070B13" />
          <rect x="6.5" y="14.9" width="2.2" height="2.2" rx="0.6" fill="#070B13" />
          <rect x="6.5" y="20.8" width="2.2" height="2.2" rx="0.6" fill="#070B13" />
          <rect x="23.3" y="9" width="2.2" height="2.2" rx="0.6" fill="#070B13" />
          <rect x="23.3" y="14.9" width="2.2" height="2.2" rx="0.6" fill="#070B13" />
          <rect x="23.3" y="20.8" width="2.2" height="2.2" rx="0.6" fill="#070B13" />
          <path d="M13.5 11.5L21 16L13.5 20.5V11.5Z" fill="var(--td-aqua)" />
        </svg>
      );

    // Growth campaign megaphone mark for Digital Marketing
    case "marketing":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M6.5 13.5L21 7.5V22.5L6.5 17.5V13.5Z"
            fill="#101A2C"
            stroke="var(--td-cyan)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 19L12.5 25.5H9.2L7.5 18"
            stroke="var(--td-ink)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24.5 11.5C26 12.8 26.8 14.3 26.8 15.5C26.8 16.7 26 18.2 24.5 19.5"
            stroke="var(--td-aqua)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="21" cy="15" r="2" fill="var(--td-aqua)" />
        </svg>
      );
  }
}
