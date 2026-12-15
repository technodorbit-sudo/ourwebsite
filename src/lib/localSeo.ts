import type { ServiceFaqItem } from "@/lib/innerPages";

export interface LocalPillar {
  number: string;
  title: string;
  description: string;
  highlights: readonly string[];
}

export interface LocalZone {
  zone: string;
  sectors: string;
  focus: string;
}

export const VADODARA_PAGE_SEO = {
  title: "Website Development Agency in Vadodara | Techno Dorbit",
  description:
    "Trusted website development agency in Vadodara, Gujarat building fast custom websites, Shopify & WordPress stores, CRM, ERP, mobile apps & local SEO growth.",
  path: "/website-development-company-in-vadodara",
  keywords: [
    "Website Development Agency in Vadodara",
    "Website Development Company in Vadodara",
    "Web Design Company in Vadodara",
    "Best Web Development Agency Vadodara",
    "SEO Services in Vadodara",
    "Shopify Developer in Vadodara",
    "WordPress Website Design Vadodara",
    "Custom CRM Software Vadodara",
    "Digital Marketing Agency in Vadodara",
    "IT Company in Vadodara Gujarat",
  ],
} as const;

export const VADODARA_HERO = {
  eyebrow: "REGIONAL & PAN-INDIA DIGITAL DELIVERY",
  headline:
    "Website Development Agency in Vadodara Built for High-Growth Brands",
  description:
    "Techno Dorbit partners with ambitious companies across Vadodara and Gujarat to engineer fast, mobile-first websites, WordPress & Shopify stores, custom CRM/ERP systems and clean search architecture.",
} as const;

export const VADODARA_PILLARS: readonly LocalPillar[] = [
  {
    number: "01",
    title: "Custom & Business Websites",
    description:
      "Hand-crafted, fast-loading websites tailored for local service firms, clinics, real estate brands, exporters and startups—never slow cookie-cutter templates.",
    highlights: [
      "Clean Next.js & modern responsive architecture",
      "WhatsApp, call & high-converting inquiry flows",
      "Core Web Vitals speed & technical SEO built in",
    ],
  },
  {
    number: "02",
    title: "eCommerce, Shopify & WordPress",
    description:
      "Complete online stores and corporate CMS sites ready for Indian payments, GST invoicing and effortless team updates.",
    highlights: [
      "Razorpay, UPI & international payment setup",
      "Shipping, catalog filtering & order tracking",
      "SEO-ready collection, product & blog structures",
    ],
  },
  {
    number: "03",
    title: "Custom CRM, ERP & Web Portals",
    description:
      "Tailored software systems for industrial manufacturers, distributors, sales teams and growing B2B companies across Gujarat.",
    highlights: [
      "Lead pipeline tracking & automated follow-ups",
      "Inventory, billing, dispatch & vendor workflows",
      "Role-based access with 100% code ownership",
    ],
  },
  {
    number: "04",
    title: "Local & Technical Search Optimization",
    description:
      "Search-focused site structure, structured data markup, Search Console tuning and targeted Google/Meta Ads built for steady customer inquiries.",
    highlights: [
      "On-page, technical & regional Google SEO",
      "Clean canonicals & rich JSON-LD structured data",
      "Targeted Google Search & Instagram/Meta Ads",
    ],
  },
] as const;

export const VADODARA_ZONES: readonly LocalZone[] = [
  {
    zone: "Alkapuri · Akota · Sayajigunj · Gotri",
    sectors: "Corporate Offices, Clinics, Consultants & Retail",
    focus: "High-trust brand websites, appointment flows & local search visibility",
  },
  {
    zone: "Makarpura GIDC · Nandesari · Savli · Waghodia",
    sectors: "Manufacturing, Engineering, Chemicals & B2B Exporters",
    focus: "Product catalog websites, technical brochures, CRM & ERP automation",
  },
  {
    zone: "Manjalpur · Karelibaug · Vasna-Bhayli · Sama",
    sectors: "D2C Brands, Real Estate, Education & Events",
    focus: "Shopify/WordPress stores, interactive microsites & Meta/Google lead ads",
  },
  {
    zone: "Vadodara · Ahmedabad · Surat · Pan-Gujarat",
    sectors: "Multi-City Businesses Scaling Across India & Overseas",
    focus: "Multi-location SEO architecture, scalable web apps & ongoing growth support",
  },
] as const;

export const VADODARA_FAQS: readonly ServiceFaqItem[] = [
  {
    question:
      "What website development services do you offer for regional & pan-India clients?",
    answer:
      "We build custom-coded business websites, WordPress sites, Shopify eCommerce stores, mobile applications, custom CRM and ERP software, technical and local SEO, graphic branding, 2D animated videos and Google/Meta Ads across Gujarat, India and globally.",
  },
  {
    question:
      "Do you optimize websites cleanly for local and national Google search?",
    answer:
      "Yes. Every website we launch includes clean semantic headings, mobile-first Core Web Vitals tuning, canonical URL hygiene, XML sitemaps, structured JSON-LD schema and city-focused on-page SEO so businesses rank naturally.",
  },
  {
    question:
      "Can you integrate Razorpay, UPI payments and WhatsApp lead notifications?",
    answer:
      "Yes. Whether you need an instant WhatsApp inquiry trigger for regional leads or full UPI, card and Razorpay checkout on Shopify or custom storefronts, we integrate and test every workflow end to end.",
  },
  {
    question:
      "Do we own 100% of our website code, domain and hosting accounts?",
    answer:
      "Yes, 100%. All domains, custom source codebases, WordPress/Shopify admin ownership, design master files and Google/Meta ad accounts remain completely yours with zero lock-in.",
  },
] as const;
