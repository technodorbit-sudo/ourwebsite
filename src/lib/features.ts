export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  windowTitle: string;
}

export interface ToneVariant {
  id: string;
  label: string;
  prompt: string;
  headline: string;
  body: string;
}

export interface OpsModule {
  name: string;
  meta: string;
}

export interface CreativeToggleItem {
  id: string;
  title: string;
  schedule: string;
  defaultEnabled: boolean;
}

export const FEATURE_SHOWCASE_COPY = {
  heading: "All ten core digital services under one reliable partner",
} as const;

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: "web-commerce",
    number: "1",
    title: "Custom Websites, WordPress & Shopify",
    description:
      "Build custom-coded websites, flexible WordPress corporate sites, or Shopify eCommerce stores crafted for smooth browsing and stronger customer inquiries.",
    windowTitle: "Web & eCommerce",
  },
  {
    id: "crm-erp",
    number: "2",
    title: "Custom CRM & ERP Solutions",
    description:
      "Automate sales, lead follow-ups, inventory management and day-to-day company workflows with custom CRM and ERP systems tailored to your operations.",
    windowTitle: "CRM & ERP",
  },
  {
    id: "apps-seo",
    number: "3",
    title: "Mobile Apps, SEO & Digital Marketing",
    description:
      "Scale with reliable business applications, on-page, off-page and technical SEO services, plus targeted Google Ads, Meta Ads and social media marketing.",
    windowTitle: "Apps & Growth",
  },
  {
    id: "design-motion",
    number: "4",
    title: "Graphic Design & Animated Videos",
    description:
      "Stand out with custom logos, brand identity, brochures, pamphlets, flyers and social creatives—alongside 2D animated explainer and promotional videos.",
    windowTitle: "Brand & Motion",
  },
];

export const WEB_VARIANTS: ToneVariant[] = [
  {
    id: "saas",
    label: "Custom",
    prompt: "Custom Website Development Services",
    headline: "Custom-Coded Websites & Web Applications",
    body: "Responsive business websites engineered cleanly around your brand story, customer journey and fast mobile performance.",
  },
  {
    id: "shopify",
    label: "Shopify",
    prompt: "Shopify Development Services",
    headline: "Shopify Store Setup & Theme Customization",
    body: "Complete eCommerce websites with clean product pages, intuitive navigation and smooth checkout flows ready for online growth.",
  },
  {
    id: "wordpress",
    label: "WordPress",
    prompt: "WordPress Development Services",
    headline: "Corporate Websites & Easy Content Control",
    body: "Custom WordPress websites and landing pages with clean SEO foundations, quick page edits and dependable mobile responsiveness.",
  },
];

export const OPS_MODULES: OpsModule[] = [
  { name: "Custom CRM & Lead Pipeline", meta: "Sales Ready" },
  { name: "ERP Inventory & Process Flow", meta: "Integrated" },
  { name: "Business Workflow Automation", meta: "Streamlined" },
];

export const OPS_OUTCOMES = [
  "Track every customer inquiry, deal stage and follow-up in one system.",
  "Manage stock levels, billing and approvals without spreadsheet clutter.",
  "Connect sales, operations and reporting for growing teams anywhere.",
];

export const GROWTH_PREVIEW = {
  question: "How do apps, SEO and ads work together for growth?",
  answer:
    "Scalable mobile and business apps serve customers reliably, while on-page, off-page and technical SEO paired with Google Ads and Meta Ads bring consistent traffic and leads.",
  sources: ["SEO Services", "Digital Marketing"],
} as const;

export const CREATIVE_ROUTINES: CreativeToggleItem[] = [
  {
    id: "identity",
    title: "Logo, brand identity & print collateral",
    schedule: "Brochures, pamphlets & flyers",
    defaultEnabled: true,
  },
  {
    id: "motion",
    title: "2D animated & explainer videos",
    schedule: "Promotional & motion graphics",
    defaultEnabled: true,
  },
  {
    id: "collateral",
    title: "Social creatives & marketing kits",
    schedule: "Google & Meta ad visuals",
    defaultEnabled: false,
  },
];
