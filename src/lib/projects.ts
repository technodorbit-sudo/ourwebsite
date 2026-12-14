export type PortfolioFilter =
  | "All Works"
  | "Websites"
  | "Brochure & Print"
  | "Brand Logos";

export interface FeaturedProject {
  id: string;
  number: string;
  name: string;
  industry: string;
  region: string;
  tagline: string;
  summary: string;
  deliverableTags: readonly string[];
  /**
   * Optional relative path under `/public` (for example `/projects/acuvon.png`).
   * When omitted, the card renders a bespoke responsive showcase frame.
   */
  previewImage?: string;
  /** Optional taller full-page screenshot displayed inside the Expand Preview modal. */
  expandedPreviewImage?: string;
  /** Optional CSS object-position value for card thumbnail framing. */
  previewObjectPosition?: string;
  previewAlt: string;
  previewFrame: {
    eyebrow: string;
    headline: string;
    subline: string;
    pills: readonly string[];
    accentClass: string;
  };
  inquiryTopic: string;
}

export const PORTFOLIO_FILTERS: readonly PortfolioFilter[] = [
  "All Works",
  "Websites",
  "Brochure & Print",
  "Brand Logos",
];

/**
 * Client websites showcased on `/projects`.
 * Add new launches here as they go live.
 */
export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    id: "baroda-events",
    number: "01",
    name: "Baroda Events",
    industry: "Luxury Weddings & Events",
    region: "Vadodara, Gujarat",
    tagline: "Luxury Wedding Planning & Turnkey Event Experience",
    summary:
      "Digital flagship presenting bespoke mandap styling, destination weddings, floral scenography, curved LED staging and corporate gala inquiries.",
    deliverableTags: ["Web Design", "Event Showcase", "Lead Capture"],
    previewImage: "/projects/barodaevents.jpg",
    expandedPreviewImage: "/projects/barodaevents-full.jpg",
    previewAlt:
      "Baroda Events website desktop showcase featuring Majestic royal weddings executed to perfection hero and atelier philosophy section",
    previewFrame: {
      eyebrow: "Vadodara · Destination Weddings & Turnkey Production",
      headline: "Bespoke Weddings, Floral Scenography & Event Architecture",
      subline:
        "Curated digital experience showcasing mandap design, reception styling, acoustic & curved LED production, and corporate celebrations.",
      pills: [
        "Destination Weddings",
        "Mandap & Floral Decor",
        "Curved LED & Audio",
        "Corporate Galas",
      ],
      accentClass: "from-td-cyan/25 via-td-aqua/10 to-transparent",
    },
    inquiryTopic: "Custom Luxury Brand & Event Website",
  },
  {
    id: "acuvon-consulting",
    number: "02",
    name: "Acuvon Consulting",
    industry: "Management Consulting",
    region: "Middle East · KSA & UAE",
    tagline: "We find the value. Then we stay to deliver it.",
    summary:
      "Bilingual EN / عربي corporate platform showcasing Transformation Office execution, Practice Sectors, AI Accelerators and Case Studies.",
    deliverableTags: ["Corporate Web", "EN / عربي UX", "B2B Platform"],
    previewImage: "/projects/acuvon.png",
    previewAlt:
      "Desktop showcase of Acuvon Consulting website showing the headline We find the value. Then we stay to deliver it.",
    previewFrame: {
      eyebrow: "Middle East · Management Consulting & Transformation Office",
      headline: "We find the value. Then we stay to deliver it.",
      subline:
        "Executive advisory showcase uniting Transformation Office credentials, AI Accelerators and bilingual regional access.",
      pills: [
        "What We Do",
        "Sectors",
        "AI Accelerators",
        "AcuLens",
        "EN | عربي",
      ],
      accentClass: "from-td-cyan/20 via-td-ink/5 to-transparent",
    },
    inquiryTopic: "Corporate Consulting & Bilingual Web Platform",
  },
  {
    id: "heer-consultancy",
    number: "03",
    name: "Heer Consultancy",
    industry: "Tax, GST & Compliance",
    region: "Ahmedabad, Gujarat",
    tagline: "PAN, Income Tax (ITR), GST & PF/ESI Services",
    summary:
      "Service-led consultancy platform structured around ITR filing, GST registrations & returns, PAN documentation and PF/ESI compliance inquiries.",
    deliverableTags: ["Corporate Web", "Consultancy UX", "Lead Capture"],
    previewAlt:
      "Heer Consultancy website full-page preview showing tax, GST registration, ITR filing, PF/ESI services and downloadable PAN/TAN forms",
    previewImage: "/projects/heerconsultancy.jpg",
    expandedPreviewImage: "/projects/heerconsultancy-full.jpg",
    previewFrame: {
      eyebrow: "Nava Naroda, Ahmedabad · Statutory & Tax Desk",
      headline: "Complete Tax Filing, GST & Business Documentation",
      subline:
        "Clear service navigation across PAN applications, Income Tax returns, GST compliance and PF/ESI registrations.",
      pills: [
        "ITR Filing",
        "GST Returns",
        "PF & ESI",
        "PAN & Docs",
      ],
      accentClass: "from-td-aqua/25 via-td-cyan/10 to-transparent",
    },
    inquiryTopic: "Consultancy & Financial Services Website",
  },
  {
    id: "ds-shopline",
    number: "04",
    name: "DS ShopLine",
    industry: "Fashion eCommerce",
    region: "D2C Apparel Store",
    tagline: "Feel the Style, Live the Trend",
    summary:
      "D2C fashion storefront spanning Men's, Women's & Ethnic collections with category filtering, search, order tracking and cart flow.",
    deliverableTags: ["eCommerce Store", "Cart & Checkout", "Category Catalog"],
    previewImage: "/projects/dsshopline.jpg",
    previewAlt:
      "DS ShopLine eCommerce website showcase featuring Feel the Style Live the Trend hero banner and fashion apparel collections",
    previewFrame: {
      eyebrow: "Fashion & Apparel · D2C Online Storefront",
      headline: "Feel the Style, Live the Trend",
      subline:
        "Modern fashion eCommerce experience with category shelves, trending offers, cart drawer and order tracking.",
      pills: [
        "Shop by Category",
        "Men & Women",
        "Ethnic Wear",
        "Track Order",
      ],
      accentClass: "from-td-cyan/20 via-td-aqua/10 to-transparent",
    },
    inquiryTopic: "eCommerce Fashion Storefront Website",
  },
  {
    id: "shubhweds-wedding-invitation",
    number: "05",
    name: "ShubhWeds Invite",
    industry: "Wedding Microsite",
    region: "Seasonal · Oct–Jan",
    tagline: "Royal Digital Invite, Chapters & Live RSVP",
    summary:
      "Seasonal wedding invitation site for the October–January season featuring a royal cover reveal, four ceremony chapters, album, countdown and RSVP.",
    deliverableTags: ["Animated Chapters", "Guest RSVP Flow", "Oct–Jan Seasonal"],
    previewImage: "/projects/wedding-invitation.jpg",
    expandedPreviewImage: "/projects/wedding-invitation-full.jpg",
    previewAlt:
      "Dhruv & Kiara digital wedding invitation website showing sacred Lord Ganesha invocation arch, hanging kaliras and royal Udaipur palace backdrop",
    previewFrame: {
      eyebrow: "Oct–Jan Wedding Season · Bespoke Event Microsite",
      headline: "Royal Digital Wedding Invitation & Guest RSVP",
      subline:
        "Interactive story-chapter invitation with royal cover reveal, celebration venues, live countdown and digital guest RSVP.",
      pills: [
        "Royal Cover Reveal",
        "4 Event Chapters",
        "Photo Gallery",
        "Live Countdown",
      ],
      accentClass: "from-td-aqua/25 via-td-cyan/10 to-transparent",
    },
    inquiryTopic: "Digital Wedding Invitation & Seasonal Event Website",
  },
  {
    id: "kalp-buffalo-os-crm",
    number: "06",
    name: "KALP Dairy CRM",
    industry: "Enterprise Dairy CRM",
    region: "AgriTech & Herd OS",
    tagline: "Herd Tracking, Milk Logs, IoT Chiller & Farm P&L",
    summary:
      "Enterprise dairy farm CRM managing 92-head herd yields, shift milking sheets, live IoT chiller telemetry, feed OPEX, breeding schedules and monthly P&L.",
    deliverableTags: ["Custom CRM", "Herd & Milk Logs", "Farm P&L Sync"],
    previewImage: "/projects/dairyfarm.jpg",
    expandedPreviewImage: "/projects/dairyfarm-full.jpg",
    previewAlt:
      "KALP Buffalo OS Enterprise Dairy CRM dashboard showing producer cockpit, daily milk collection tracker, top producers, herd breakdown and farm P&L modules",
    previewFrame: {
      eyebrow: "KALP Buffalo OS · Enterprise Dairy Operations CRM",
      headline: "Producer Dairy Cockpit & Live Farm Operations",
      subline:
        "Unified herd inventory, shift milking compliance, cold-chain chiller monitoring, feed cost tracking and real-time farm P&L.",
      pills: [
        "Herd Inventory",
        "Milking Sheet",
        "IoT Cold Chain",
        "P&L Ledger",
      ],
      accentClass: "from-td-cyan/20 via-td-aqua/10 to-transparent",
    },
    inquiryTopic: "Enterprise Dairy Farm CRM & Operations Platform",
  },
];

export interface LogoShowcaseItem {
  id: string;
  number: string;
  clientName: string;
  category: string;
  tagline: string;
  imageSrc: string;
  imageAlt: string;
  tags: readonly string[];
}

export const GRAPHIC_DESIGN_LOGOS: readonly LogoShowcaseItem[] = [
  {
    id: "bhavu-graphics",
    number: "08",
    clientName: "Bhavu Graphics",
    category: "Brand Monogram",
    tagline: "Geometric 'BG' monogram & negative-space bowtie cat emblem",
    imageSrc: "/projects/graphic-design/bhavu-graphics.jpg",
    imageAlt:
      "Bhavu Graphics violet monogram logo featuring a negative-space white cat with a black bowtie",
    tags: ["Logo Mark", "Negative Space"],
  },
  {
    id: "marwadi-milan",
    number: "09",
    clientName: "Marwadi Milan",
    category: "Illustrated Brand Identity",
    tagline: "Connecting Hearts Forever — custom couple emblem & calligraphy",
    imageSrc: "/projects/graphic-design/marwadi-milan.png",
    imageAlt:
      "Marwadi Milan custom wedding matchmaking logo with illustrated bride and groom emblem and Connecting Hearts Forever tagline",
    tags: ["Custom Mascot", "Wordmark"],
  },
  {
    id: "shree-ganesh",
    number: "10",
    clientName: "Shree Ganesh",
    category: "Wordmark & Iconography",
    tagline: "Grace • Wisdom • Success — layered crimson & metallic gold mark",
    imageSrc: "/projects/graphic-design/shree-ganesh.png",
    imageAlt:
      "Shree Ganesh brand logo featuring crimson and gold bold typography paired with stylized Ganesh line art and Grace Wisdom Success tagline",
    tags: ["Display Type", "Icon Mark"],
  },
];

export interface BrochurePageItem {
  pageNumber: number;
  label: string;
  title: string;
  src: string;
  alt: string;
}

export interface BrochureProjectItem {
  id: string;
  number: string;
  clientName: string;
  clientWebsite: string;
  clientUrl: string;
  category: string;
  title: string;
  subtitle: string;
  pageCount: number;
  aspectRatio: number;
  pdfUrl: string;
  deliverableTags: readonly string[];
  pages: readonly BrochurePageItem[];
}

export const AROMINES_BROCHURE: BrochureProjectItem = {
  id: "aromines-corporation-brochure",
  number: "07",
  clientName: "Aromines Corporation",
  clientWebsite: "arominescorporation.com",
  clientUrl: "https://www.arominescorporation.com/",
  category: "Print Brochure Booklet",
  title: "6-Page Industrial Minerals Print Catalogue",
  subtitle:
    "Multi-page print brochure designed with technical mineral specification tables, chemical analysis layouts and custom industry icons.",
  pageCount: 6,
  aspectRatio: 1400 / 1980,
  pdfUrl: "/projects/graphic-design/aromines-brochure.pdf",
  deliverableTags: [
    "6-Page Booklet",
    "Product Spec Tables",
    "Print-Ready PDF",
  ],
  pages: [
    {
      pageNumber: 1,
      label: "Front Cover",
      title: "Cover — Your Trusted Partner in Industrial Minerals",
      src: "/projects/graphic-design/aromines/page-1.jpg",
      alt: "Aromines Corporation brochure front cover highlighting Calcite Powder, Talc, Dolomite, Marble Granules and Marble Khanda",
    },
    {
      pageNumber: 2,
      label: "Page 02",
      title: "Calcite (Calcium Carbonate) — Coated & Uncoated Grades",
      src: "/projects/graphic-design/aromines/page-2.jpg",
      alt: "Aromines brochure page 2 detailing Calcite Calcium Carbonate product specifications and industrial applications",
    },
    {
      pageNumber: 3,
      label: "Page 03",
      title: "Talc — Grades AL-20, AL-20D & AL-20SPL Technical Data",
      src: "/projects/graphic-design/aromines/page-3.jpg",
      alt: "Aromines brochure page 3 detailing Talc physical properties and chemical analysis across AL-20, AL-20D and AL-20SPL",
    },
    {
      pageNumber: 4,
      label: "Page 04",
      title: "Dolomite & Dolomitic Talc — Mesh & Key Applications",
      src: "/projects/graphic-design/aromines/page-4.jpg",
      alt: "Aromines brochure page 4 presenting Dolomite and Dolomitic Talc purity, mesh sizes and glass, ceramic and paint applications",
    },
    {
      pageNumber: 5,
      label: "Page 05",
      title: "Marble Granules / Chips / Dana — Sizing & Flooring Uses",
      src: "/projects/graphic-design/aromines/page-5.jpg",
      alt: "Aromines brochure page 5 showcasing Marble Granules, Chips and Dana particle size options and terrazzo flooring uses",
    },
    {
      pageNumber: 6,
      label: "Back Cover",
      title: "Marble Khanda, Plant Facility & Contact Information",
      src: "/projects/graphic-design/aromines/page-6.jpg",
      alt: "Aromines brochure page 6 covering Marble Khanda characteristics, company infrastructure photo and Rajsamand Rajasthan contact details",
    },
  ],
};
