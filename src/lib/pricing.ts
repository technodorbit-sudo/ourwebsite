export interface PricingPlan {
  id: "launch" | "growth" | "enterprise";
  name: string;
  badge?: string;
  featured?: boolean;
  description: string;
  yearlyMonthlyRate: string;
  monthlyRate: string;
  yearlyCaption: string;
  monthlyCaption: string;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
}

export const PRICING_COPY = {
  heading: "Start lean, scale as your systems grow",
  subtitle:
    "Every engagement includes clean source code ownership, senior architecture and dedicated delivery.",
  toggleLabel: "Bill yearly",
  savingsBadge: "Save 20%",
  footnote:
    "Prices are in US dollars. Custom fixed-scope project quotes are available on request.",
} as const;

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: "launch",
    name: "Launch",
    description:
      "For growing businesses launching fast, conversion-ready websites.",
    yearlyMonthlyRate: "$1,200",
    monthlyRate: "$1,500",
    yearlyCaption: "a month,\nbilled yearly",
    monthlyCaption: "a month,\nbilled monthly",
    ctaLabel: "Start a project",
    ctaHref: "#contact",
    features: [
      "Custom Next.js or Shopify storefront",
      "Responsive UI/UX & conversion architecture",
      "Technical SEO & Core Web Vitals tuning",
      "100% source code ownership & CI/CD deploy",
    ],
  },
  {
    id: "growth",
    name: "Growth Studio",
    badge: "Most popular",
    featured: true,
    description:
      "For teams uniting custom web apps, CRM automation and brand media.",
    yearlyMonthlyRate: "$2,800",
    monthlyRate: "$3,500",
    yearlyCaption: "a month,\nbilled yearly",
    monthlyCaption: "a month,\nbilled monthly",
    ctaLabel: "Book discovery call",
    ctaHref: "#contact",
    features: [
      "Everything in Launch plus React Native apps",
      "Custom CRM, ERP & third-party API sync",
      "Dedicated senior engineer & UI/UX lead",
      "Brand graphics & animated explainer reels",
      "Bi-weekly sprint releases & SLA monitoring",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description:
      "For multi-team organizations scaling proprietary software and cloud infra.",
    yearlyMonthlyRate: "$5,200",
    monthlyRate: "$6,500",
    yearlyCaption: "a month,\nbilled yearly",
    monthlyCaption: "a month,\nbilled monthly",
    ctaLabel: "Talk to engineering",
    ctaHref: "#contact",
    features: [
      "Everything in Growth Studio",
      "Dedicated cross-functional engineering pod",
      "Multi-warehouse ERP & automated telemetry",
      "SSO, RBAC & audited cloud security posture",
      "24/7 priority incident response & advisory",
    ],
  },
] as const;

