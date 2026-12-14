export interface WorkspaceFeedItem {
  id: string;
  category: string;
  title: string;
  status: string;
  summary: string;
}

export interface WorkspaceMetricCard {
  id: string;
  figure: string;
  title: string;
  subtitle: string;
}

export const HERO_COPY = {
  eyebrow: "DIGITAL SOLUTIONS FOR AMBITIOUS BUSINESSES",
  headline: "One Digital Partner. Every Solution Your Business Needs.",
  subheadline:
    "We help businesses across India and worldwide build powerful digital experiences, streamline operations and grow online. From custom websites and eCommerce stores to CRM & ERP systems, mobile apps, SEO, branding, digital marketing and animated videos — we bring your ideas to life.",
  ctaLabel: "Start a Project",
  scrollCuePrefix: "Scroll",
  scrollCueSuffix: "to open",
  backdropBrand: "Techno Dorbit",
} as const;

export const HERO_SERVICES_PREVIEW = [
  "Custom Website Development",
  "WordPress Development",
  "Shopify Development",
  "CRM Development",
  "ERP Development",
  "SEO Services",
  "Graphic Design & Branding",
  "Digital Marketing",
  "Animated Videos & Motion Graphics",
  "Application Development",
] as const;

export const HERO_WORKSPACE_FEED: WorkspaceFeedItem[] = [
  {
    id: "web",
    category: "Web & eCommerce",
    title: "Custom Websites, WordPress & Shopify",
    status: "Web",
    summary:
      "Responsive custom-coded websites, WordPress corporate builds and customized Shopify stores.",
  },
  {
    id: "crm-erp",
    category: "Business Software",
    title: "Custom CRM, ERP & Application Development",
    status: "Systems",
    summary:
      "Sales lead pipelines, inventory management, workflow automation and scalable apps.",
  },
  {
    id: "marketing-seo",
    category: "Search & Ads",
    title: "SEO Services, Google Ads & Meta Marketing",
    status: "Growth",
    summary:
      "Technical, on-page and off-page SEO paired with targeted digital marketing campaigns.",
  },
  {
    id: "brand",
    category: "Branding & Motion",
    title: "Graphic Design & 2D Animated Videos",
    status: "Creative",
    summary:
      "Custom logos, brochures, pamphlets, social creatives, explainer videos and motion graphics.",
  },
];

export const HERO_WORKSPACE_METRICS: WorkspaceMetricCard[] = [
  {
    id: "services-count",
    figure: "10",
    title: "core services",
    subtitle: "under one trusted partner",
  },
  {
    id: "delivery-approach",
    figure: "Custom",
    title: "solutions",
    subtitle: "tailored around your workflow",
  },
  {
    id: "market-reach",
    figure: "India",
    title: "& Global",
    subtitle: "for startups & enterprises",
  },
];
