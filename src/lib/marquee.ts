export interface MarqueePartner {
  id: string;
  name: string;
  sector: string;
}

export const MARQUEE_COPY = {
  badge: "Who We Serve",
  caption:
    "Digital solutions built for startups, SMBs and growing companies across India and worldwide",
} as const;

export const MARQUEE_PARTNERS: MarqueePartner[] = [
  { id: "startups", name: "Startups & Founders", sector: "Launches & MVPs" },
  { id: "ecommerce", name: "D2C & Retail", sector: "Shopify & Stores" },
  { id: "smb", name: "Small & Medium Businesses", sector: "Web & Lead Systems" },
  { id: "enterprise", name: "Growing Enterprises", sector: "Custom CRM & ERP" },
  { id: "india", name: "Indian Businesses", sector: "Pan-India Reach" },
  { id: "global", name: "Global Clients", sector: "International Delivery" },
  { id: "b2b", name: "B2B & Manufacturing", sector: "Workflow & Stock" },
  { id: "brands", name: "Consumer Brands", sector: "SEO & Digital Ads" },
];
