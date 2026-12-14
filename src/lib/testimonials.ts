export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  initials: string;
  role: string;
  company: string;
  serviceTag: string;
  accent: "cyan" | "aqua" | "blue";
}

export interface TestimonialColumnSpec {
  id: string;
  direction: "up" | "down";
  durationSec: number;
  items: TestimonialItem[];
}

export const TESTIMONIALS_COPY = {
  heading: "Solutions built for real business growth",
  description:
    "Explore how Techno Dorbit delivers every core service clearly — from websites and Shopify stores to CRM, ERP, apps, SEO, design and digital marketing.",
} as const;

export const TESTIMONIAL_COLUMNS: TestimonialColumnSpec[] = [
  {
    id: "col-1-up",
    direction: "up",
    durationSec: 34,
    items: [
      {
        id: "t-aurelia",
        quote:
          "Custom-coded business websites and responsive web applications tailored around clarity, speed and seamless user journeys on desktop and mobile.",
        author: "Custom Website Development",
        initials: "CW",
        role: "Business Sites & Web Apps",
        company: "India & Global",
        serviceTag: "Custom Websites",
        accent: "cyan",
      },
      {
        id: "t-quorum",
        quote:
          "Custom CRM systems built for customer management, sales follow-ups, lead tracking and structured daily team workflows without spreadsheet clutter.",
        author: "CRM Development",
        initials: "CR",
        role: "Leads & Customer Systems",
        company: "Workflow Ready",
        serviceTag: "Custom CRM",
        accent: "aqua",
      },
      {
        id: "t-velora",
        quote:
          "Custom business applications and scalable mobile applications engineered for intuitive everyday reliability across customer and internal use cases.",
        author: "Application Development",
        initials: "AD",
        role: "Mobile & Business Apps",
        company: "Scalable Builds",
        serviceTag: "Mobile & App Dev",
        accent: "blue",
      },
      {
        id: "t-solstice",
        quote:
          "On-page, off-page and technical SEO services paired with site speed optimization to improve search engine visibility and capture organic demand.",
        author: "SEO Services",
        initials: "SE",
        role: "On-Page, Off-Page & Technical",
        company: "Search Growth",
        serviceTag: "SEO Optimization",
        accent: "cyan",
      },
    ],
  },
  {
    id: "col-2-down",
    direction: "down",
    durationSec: 38,
    items: [
      {
        id: "t-oakridge",
        quote:
          "Complete Shopify store setup, eCommerce website development and custom Shopify theme styling focused on clear navigation and effortless checkout.",
        author: "Shopify Development",
        initials: "SH",
        role: "eCommerce & Store Setup",
        company: "Theme Customization",
        serviceTag: "Shopify Stores",
        accent: "aqua",
      },
      {
        id: "t-meridian",
        quote:
          "Integrated ERP software unifying inventory management, billing workflows, approvals and operational visibility into one dependable business hub.",
        author: "ERP Development",
        initials: "ER",
        role: "Process & Inventory Control",
        company: "Integrated Systems",
        serviceTag: "ERP Solutions",
        accent: "cyan",
      },
      {
        id: "t-crestwave",
        quote:
          "2D animated videos, explainer videos, promotional clips and motion graphics designed to introduce products clearly across launches and ads.",
        author: "Animated Videos & Motion",
        initials: "AV",
        role: "2D Explainers & Promo Reels",
        company: "Visual Storytelling",
        serviceTag: "Animated Videos",
        accent: "blue",
      },
      {
        id: "t-nordik",
        quote:
          "Corporate WordPress websites, high-clarity landing pages and flexible custom WordPress solutions structured so teams edit content effortlessly.",
        author: "WordPress Development",
        initials: "WP",
        role: "Corporate Sites & Landing Pages",
        company: "Easy Management",
        serviceTag: "WordPress Sites",
        accent: "aqua",
      },
    ],
  },
  {
    id: "col-3-up",
    direction: "up",
    durationSec: 36,
    items: [
      {
        id: "t-kestrel",
        quote:
          "Targeted digital marketing covering Google Ads, Meta Ads campaigns and social media promotion built to drive steady, qualified inquiries.",
        author: "Digital Marketing",
        initials: "DM",
        role: "Google Ads, Meta Ads & Social",
        company: "Online Promotion",
        serviceTag: "Digital Marketing",
        accent: "blue",
      },
      {
        id: "t-vantage",
        quote:
          "Custom logo design, cohesive brand identity systems, brochures, pamphlets, flyers, social creatives and print-ready marketing materials.",
        author: "Graphic Design & Branding",
        initials: "GD",
        role: "Logos, Brochures & Creatives",
        company: "Brand Identity",
        serviceTag: "Graphic Design",
        accent: "cyan",
      },
      {
        id: "t-helix",
        quote:
          "Serving startups, small and medium businesses and established organizations across India and worldwide with clear, reliable project delivery.",
        author: "India & Global Delivery",
        initials: "TD",
        role: "End-to-End Digital Partner",
        company: "Startups to Enterprises",
        serviceTag: "Full-Service IT",
        accent: "aqua",
      },
      {
        id: "t-arbor",
        quote:
          "Connected digital solutions where your website, CRM pipeline, SEO strategy and ad visuals reinforce each other instead of working in silos.",
        author: "Unified Growth Stack",
        initials: "GS",
        role: "Web, Software & Marketing",
        company: "Consistent Strategy",
        serviceTag: "Integrated Digital",
        accent: "cyan",
      },
    ],
  },
];
