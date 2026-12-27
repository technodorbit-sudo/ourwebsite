export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  sourceLabel: string;
}

export const FAQ_COPY = {
  heading: "Questions before you start",
  subtitle:
    "Clear, straightforward answers about our services, process and support for businesses in India and worldwide.",
  consoleTitle: "Techno Dorbit Help",
  footerPrompt: "Have a project in mind? Write to",
  contactEmail: "technodorbit@gmail.com",
  contactPhone: "+91 96875 67294",
  contactPhoneHref: "tel:+919687567294",
  secondaryPhone: "+91 94089 60797",
  secondaryPhoneHref: "tel:+919408960797",
} as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "services",
    question: "What services does Techno Dorbit provide?",
    answer:
      "We deliver Custom Website Development, WordPress and Shopify stores, Application Development, custom CRM and ERP software, SEO services, Graphic Design (logos, brochures, pamphlets, flyers), Digital Marketing (Google Ads, Meta Ads, social media) and 2D Animated Videos.",
    sourceLabel: "All 10 Core Services",
  },
  {
    id: "ownership",
    question: "Do we keep full ownership of our website, app and designs?",
    answer:
      "Yes, 100%. All custom codebases, domains, Shopify or WordPress accounts, CRM and ERP data, logos, print artwork and animated video files belong completely to your business.",
    sourceLabel: "Complete Ownership",
  },
  {
    id: "integrations",
    question: "Can you integrate payments, WhatsApp or existing tools?",
    answer:
      "Yes. We connect Razorpay, UPI and international payment gateways alongside WhatsApp notifications, email workflows, accounting tools and third-party APIs so your daily work runs smoothly.",
    sourceLabel: "Connected Workflows",
  },
  {
    id: "timeline",
    question: "How does Techno Dorbit handle timelines and progress updates?",
    answer:
      "Focused business websites and creative packages move briskly from brief to launch, while custom apps, CRM and ERP solutions roll out step by step in clear milestone stages with regular previews.",
    sourceLabel: "Milestone Delivery",
  },
  {
    id: "security",
    question: "How do you protect customer and company data?",
    answer:
      "Your customer inquiries, orders and internal company records run on secure HTTPS setups with role-based login access and organized backups so private business information stays safe.",
    sourceLabel: "Trusted Security",
  },
  {
    id: "automation-ai",
    question: "How does Techno Dorbit help with business automation and AI solutions?",
    answer:
      "We automate repetitive business tasks—such as lead capture, WhatsApp and email follow-ups, billing notifications, inventory sync, and AI-assisted inquiry routing or workflow assistants—connected directly to your website, CRM, or ERP.",
    sourceLabel: "Automation & AI",
  },
  {
    id: "branding-brochure",
    question: "Do you handle custom logo design, brand identity and brochure design?",
    answer:
      "Yes. We design custom brand logos, visual identity guidelines, multi-page corporate and product brochures, pamphlets, flyers, and social creatives delivered in print-ready PDF and digital formats.",
    sourceLabel: "Branding & Print",
  },
  {
    id: "support",
    question:
      "Does Techno Dorbit provide website development, SEO and ongoing support across India?",
    answer:
      "Yes. Serving Gujarat, pan-India and international clients, we deliver custom websites, Shopify and WordPress stores, CRM, ERP, Google/Meta Ads and long-term SEO growth with transparent milestone support.",
    sourceLabel: "Pan-India & Global Support",
  },
] as const;
