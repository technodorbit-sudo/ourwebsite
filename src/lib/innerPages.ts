import type { ServiceLogoId } from "@/lib/services";

export type ServiceCategory =
  | "All"
  | "Web & eCommerce"
  | "Software & Systems"
  | "Growth & Marketing"
  | "Branding & Video";

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDetailPage {
  slug: string;
  number: string;
  logoId: ServiceLogoId;
  category: Exclude<ServiceCategory, "All">;
  name: string;
  shortName: string;
  eyebrow: string;
  headline: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  outcomeFocus: string;
  deliverables: ServiceDeliverable[];
  idealFor: string[];
  workflowSteps: ServiceWorkflowStep[];
  faqs: ServiceFaqItem[];
  relatedSlugs: string[];
}

export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  "All",
  "Web & eCommerce",
  "Software & Systems",
  "Growth & Marketing",
  "Branding & Video",
] as const;

export const SERVICE_DETAIL_PAGES: readonly ServiceDetailPage[] = [
  {
    slug: "custom-website-development",
    number: "01",
    logoId: "websites",
    category: "Web & eCommerce",
    name: "Custom Website Development",
    shortName: "Custom Websites",
    eyebrow: "CUSTOM WEBSITE DEVELOPMENT",
    headline: "Custom-coded websites engineered around your business",
    summary:
      "We design and develop bespoke, mobile-responsive websites and custom web applications tailored to your exact brand structure, customer journey and performance goals.",
    seoTitle: "Custom Website Development Company in India | Responsive Web Apps | Techno Dorbit",
    seoDescription:
      "Custom website development company in India building fast responsive business websites, landing pages and custom web applications for Indian startups and enterprises.",
    keywords: [
      "Custom Website Development India",
      "Website Development Company in India",
      "Business Website Design India",
      "Responsive Website Development India",
      "Custom Web Applications India",
    ],
    outcomeFocus:
      "Stand apart from generic templates with fast, flexible web architecture that grows smoothly with your products and services.",
    deliverables: [
      {
        title: "Custom-coded websites",
        detail:
          "Clean frontend and backend engineering built specifically for your brand without bloated third-party page builders.",
      },
      {
        title: "Business websites",
        detail:
          "Clear service presentation, structured trust sections and frictionless inquiry flows built to convert visitors into leads.",
      },
      {
        title: "Responsive website development",
        detail:
          "Layouts tested across desktop monitors, tablets and mobile phones so every button, card and form works effortlessly.",
      },
      {
        title: "Custom web applications",
        detail:
          "Client portals, booking flows, calculators and interactive dashboards integrated cleanly with your daily tools.",
      },
    ],
    idealFor: [
      "Startups launching a flagship digital product or company website",
      "B2B and service companies seeking credible brand presentation",
      "Businesses outgrowing slow templates or disconnected landing pages",
      "Indian and global teams needing scalable web architecture",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Structure & wireframing",
        detail:
          "We organize your pages, messaging hierarchy and customer actions before writing code.",
      },
      {
        step: "02",
        title: "Custom UI & development",
        detail:
          "Modern typography, crisp interactions and responsive code engineered cleanly from scratch.",
      },
      {
        step: "03",
        title: "Technical SEO & launch",
        detail:
          "Clean metadata, heading hierarchy, speed checks and smooth domain deployment.",
      },
    ],
    faqs: [
      {
        question: "Why choose custom website development over a pre-made template?",
        answer:
          "A custom website matches your exact business flow, loads cleaner without unused plugins, and lets you add custom calculators, portals or integrations whenever needed.",
      },
      {
        question: "Will our custom website work smoothly on mobile phones?",
        answer:
          "Yes. Every layout is designed and tested across mobile, tablet and desktop viewports so visitors anywhere can browse and contact you comfortably.",
      },
      {
        question: "Do we keep full access to the source code and hosting?",
        answer:
          "Yes. All source repositories, domains and hosting access stay completely under your company ownership.",
      },
    ],
    relatedSlugs: [
      "wordpress-development",
      "shopify-development",
      "seo-services",
    ],
  },
  {
    slug: "wordpress-development",
    number: "02",
    logoId: "wordpress",
    category: "Web & eCommerce",
    name: "WordPress Development",
    shortName: "WordPress",
    eyebrow: "WORDPRESS DEVELOPMENT SERVICES",
    headline: "Clean WordPress websites your team can update effortlessly",
    summary:
      "We craft reliable corporate WordPress websites, focused landing pages and custom WordPress solutions structured for clean publishing, fast loading and easy content management.",
    seoTitle: "WordPress Website Development Company in India | Corporate Sites | Techno Dorbit",
    seoDescription:
      "Trusted WordPress development company in India delivering corporate websites, high-converting landing pages and custom WordPress solutions pan-India.",
    keywords: [
      "WordPress Development Company India",
      "WordPress Website Design India",
      "Corporate WordPress Development India",
      "WordPress Landing Pages India",
      "Website Development Company in India",
    ],
    outcomeFocus:
      "Publish new pages, service updates and blog articles in-house without breaking page layout or slowing down visitors.",
    deliverables: [
      {
        title: "Business websites",
        detail:
          "Professional multi-page WordPress sites organized clearly for service firms, consultants and local or global brands.",
      },
      {
        title: "Corporate websites",
        detail:
          "Structured multi-department websites with role permissions, resource libraries and reliable security practices.",
      },
      {
        title: "High-clarity landing pages",
        detail:
          "Focused campaign and ad destination pages designed for Google Ads, Meta Ads and seasonal promotions.",
      },
      {
        title: "Custom WordPress solutions",
        detail:
          "Tailored themes, clean custom post types, CRM lead capture hooks and lightweight plugin setup.",
      },
    ],
    idealFor: [
      "Companies wanting a team-friendly dashboard for frequent content updates",
      "Marketing teams running regular landing pages and blog articles",
      "Corporate brands updating outdated WordPress themes cleanly",
      "Businesses balancing flexibility, SEO readiness and budget clarity",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Content & block planning",
        detail:
          "We map reusable page sections so your staff can create new pages cleanly anytime.",
      },
      {
        step: "02",
        title: "Clean theme & plugin setup",
        detail:
          "Lightweight styling with only essential plugins to avoid sluggish dashboards or security bloat.",
      },
      {
        step: "03",
        title: "Handoff & team walkthrough",
        detail:
          "Clear guidance so your team feels confident updating copy, images and inquiries right away.",
      },
    ],
    faqs: [
      {
        question: "Can our non-technical staff edit text and images on WordPress?",
        answer:
          "Yes. We structure the WordPress editor cleanly so updating service pages, blogs, photos and contact forms feels straightforward.",
      },
      {
        question: "Can you redesign an existing slow WordPress website?",
        answer:
          "Yes. We clean up bloated plugins, refresh the design language and structure pages cleanly for better speed and SEO.",
      },
      {
        question: "Does WordPress support WhatsApp and CRM lead forms?",
        answer:
          "Yes. Form inquiries can route straight to your email, WhatsApp notifications or custom CRM pipeline.",
      },
    ],
    relatedSlugs: [
      "custom-website-development",
      "seo-services",
      "digital-marketing",
    ],
  },
  {
    slug: "shopify-development",
    number: "03",
    logoId: "shopify",
    category: "Web & eCommerce",
    name: "Shopify Development",
    shortName: "Shopify Stores",
    eyebrow: "SHOPIFY DEVELOPMENT SERVICES",
    headline: "Online stores designed for smooth shopping and strong conversions",
    summary:
      "From complete Shopify store launches to custom theme adjustments, we build eCommerce websites that showcase your products clearly and simplify checkout across devices.",
    seoTitle: "Shopify Development Company in India | eCommerce Store & Themes | Techno Dorbit",
    seoDescription:
      "Complete Shopify development agency in India: Shopify store setup, custom eCommerce website design, UPI/Razorpay checkout integration and custom themes.",
    keywords: [
      "Shopify Development Company India",
      "Shopify Store Setup India",
      "eCommerce Website Development India",
      "Shopify Theme Customization India",
      "Online Store Development India",
    ],
    outcomeFocus:
      "Give shoppers fast product discovery, clear pricing and reliable payment options built to grow online retail revenue.",
    deliverables: [
      {
        title: "Shopify store development",
        detail:
          "End-to-end store setup including collections, navigation menus, shipping zones, tax rules and domain launch.",
      },
      {
        title: "eCommerce website development",
        detail:
          "Mobile-first product pages with clear variant selectors, size guides, trust badges and smooth cart drawers.",
      },
      {
        title: "Store customization",
        detail:
          "Payment gateway connections (UPI, Razorpay, cards, Stripe), shipping apps and order notifications.",
      },
      {
        title: "Shopify theme customization",
        detail:
          "Tailored Liquid sections, branded fonts, colors and homepage merchandising crafted around your catalog.",
      },
    ],
    idealFor: [
      "D2C and retail brands launching their first online storefront",
      "Offline wholesalers moving catalogs online for pan-India or global buyers",
      "Existing Shopify merchants refreshing product pages and store speed",
      "Lifestyle, apparel, wellness, electronics and consumer product brands",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Catalog & collection mapping",
        detail:
          "Organizing product categories, filters and payment/shipping workflows for shoppers.",
      },
      {
        step: "02",
        title: "Theme tailoring & integrations",
        detail:
          "Custom branded sections, mobile cart flow and Indian or international payment gateways.",
      },
      {
        step: "03",
        title: "Checkout QA & launch",
        detail:
          "Testing test orders, mobile responsiveness, shipping confirmations and store SEO.",
      },
    ],
    faqs: [
      {
        question: "Can you set up Indian UPI and international card payments on Shopify?",
        answer:
          "Yes. We configure trusted payment providers such as Razorpay, Cashfree or PayU for India alongside international card gateways for global buyers.",
      },
      {
        question: "Will I be able to add new products and discounts myself?",
        answer:
          "Yes. Shopify gives you a simple admin panel for inventory, prices, orders and seasonal promo codes.",
      },
      {
        question: "Can you customize an existing Shopify theme without rebuilding from zero?",
        answer:
          "Yes. We refine layouts, product templates, custom sections and navigation directly inside your current Shopify store.",
      },
    ],
    relatedSlugs: [
      "digital-marketing",
      "graphic-design-branding",
      "seo-services",
    ],
  },
  {
    slug: "crm-development",
    number: "04",
    logoId: "crm",
    category: "Software & Systems",
    name: "CRM Development",
    shortName: "CRM Software",
    eyebrow: "CUSTOM CRM DEVELOPMENT",
    headline: "Customer and lead management built around how your team sells",
    summary:
      "Stop losing inquiries in scattered chats and spreadsheets. We build custom CRM systems tailored to your sales stages, follow-up reminders and client relationships.",
    seoTitle: "Custom CRM Software Development Company in India | Lead & Sales CRM | Techno Dorbit",
    seoDescription:
      "Custom CRM software development company in India building sales lead pipelines, customer management dashboards and automated business workflows.",
    keywords: [
      "CRM Software Development Company India",
      "Custom CRM Development India",
      "Lead Management CRM India",
      "Customer Management Software India",
      "Sales Workflow Automation India",
    ],
    outcomeFocus:
      "Capture every inquiry automatically, assign clear ownership and keep leadership informed without complex third-party seat fees.",
    deliverables: [
      {
        title: "Custom CRM solutions",
        detail:
          "Dashboards designed around your exact terminology, stages and permissions instead of rigid off-the-shelf software.",
      },
      {
        title: "Customer management systems",
        detail:
          "Unified customer profiles holding contact info, inquiry history, quotations, notes and support records.",
      },
      {
        title: "Sales and lead management",
        detail:
          "Visual pipelines tracking new leads from website forms, Google/Meta ads, calls or walk-ins through closing.",
      },
      {
        title: "Business workflow management",
        detail:
          "Role-based team access, follow-up reminders and automated status alerts so no opportunity slips away.",
      },
    ],
    idealFor: [
      "Sales teams tracking inquiries across India or international time zones",
      "Real estate, education, agency, B2B and service businesses",
      "Founders tired of paying high per-user SaaS subscriptions for unused features",
      "Organizations connecting website leads directly into structured follow-up",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Sales pipeline audit",
        detail:
          "Mapping how leads arrive, how quotes go out and what managers need to track daily.",
      },
      {
        step: "02",
        title: "Custom role & database build",
        detail:
          "Clean interfaces for sales reps and overview reporting for business owners.",
      },
      {
        step: "03",
        title: "Website & communication sync",
        detail:
          "Connecting inquiry forms, email alerts or WhatsApp workflows cleanly into live operations.",
      },
    ],
    faqs: [
      {
        question: "Why build a custom CRM instead of buying a generic monthly tool?",
        answer:
          "You get a clean interface built specifically around your sales steps, full ownership of customer records and freedom from rising per-seat subscription costs.",
      },
      {
        question: "Can leads from our website and Meta or Google Ads go directly into the CRM?",
        answer:
          "Yes. We connect website forms and campaign lead capture directly so inquiries appear immediately for your team.",
      },
      {
        question: "Can different team members have separate login permissions?",
        answer:
          "Yes. Sales staff see assigned leads while managers and admins retain full visibility and export controls.",
      },
    ],
    relatedSlugs: [
      "erp-development",
      "application-development",
      "custom-website-development",
    ],
  },
  {
    slug: "erp-development",
    number: "05",
    logoId: "erp",
    category: "Software & Systems",
    name: "ERP Development",
    shortName: "ERP Systems",
    eyebrow: "CUSTOM ERP SOLUTIONS",
    headline: "Streamlined business operations, inventory and reporting in one system",
    summary:
      "We develop integrated ERP solutions that connect inventory management, billing, vendor approvals and internal workflows—replacing manual registers and disconnected files.",
    seoTitle: "ERP Software Development Company in India | Custom Inventory & Billing | Techno Dorbit",
    seoDescription:
      "Custom ERP software development company in India automating inventory, GST billing, purchase approvals and multi-branch operations.",
    keywords: [
      "ERP Software Development Company India",
      "Custom ERP Development India",
      "Inventory Management Software India",
      "Business Process Automation India",
      "Enterprise Resource Planning India",
    ],
    outcomeFocus:
      "Give operations teams clear, real-time accuracy over stock, orders, dispatches and company reporting.",
    deliverables: [
      {
        title: "Custom ERP solutions",
        detail:
          "Tailored operational software matching your manufacturing, wholesale, distribution or multi-branch structure.",
      },
      {
        title: "Business process automation",
        detail:
          "Digital approval chains, purchase requests, billing generation and recurring operational tasks.",
      },
      {
        title: "Inventory management systems",
        detail:
          "Live stock tracking across locations with low-stock warnings, inward/outward logs and batch visibility.",
      },
      {
        title: "Integrated business management",
        detail:
          "Connecting sales orders, vendor accounts and management dashboards under one roof.",
      },
    ],
    idealFor: [
      "Manufacturers, traders and distributors managing multi-SKU inventory",
      "Growing companies moving away from manual Excel reconciliations",
      "Multi-branch businesses needing unified daily visibility",
      "Teams linking custom CRM orders straight into stock and dispatch",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Operational workflow mapping",
        detail:
          "Studying how inventory, approvals, invoicing and staff roles function today.",
      },
      {
        step: "02",
        title: "Modular software architecture",
        detail:
          "Building core inventory, order and billing modules in clear test stages.",
      },
      {
        step: "03",
        title: "Team onboarding & expansion",
        detail:
          "Smooth rollout across departments with clean documentation and ongoing support.",
      },
    ],
    faqs: [
      {
        question: "Do we have to adopt everything at once, or can the ERP grow step by step?",
        answer:
          "You can roll out cleanly in stages—starting with priority workflows like inventory or billing, then adding extra departments smoothly.",
      },
      {
        question: "Can multiple offices or warehouses share one ERP system?",
        answer:
          "Yes. Cloud-based access lets authorized managers view branch-wise and company-wide operations safely.",
      },
      {
        question: "Will our staff need deep technical knowledge to use it?",
        answer:
          "No. We prioritize simple menus, clean tables and clear Indian/global business workflows so teams adapt quickly.",
      },
    ],
    relatedSlugs: [
      "crm-development",
      "application-development",
      "custom-website-development",
    ],
  },
  {
    slug: "seo-services",
    number: "06",
    logoId: "seo",
    category: "Growth & Marketing",
    name: "SEO Services",
    shortName: "SEO Services",
    eyebrow: "SEARCH ENGINE OPTIMIZATION",
    headline: "Help high-intent customers find your business organically on search",
    summary:
      "We combine technical SEO cleanups, structured on-page optimization and ethical off-page authority building so your website performs clearly for both search engines and visitors.",
    seoTitle: "Best SEO Services Company in India | Technical, On-Page & Local SEO | Techno Dorbit",
    seoDescription:
      "Results-focused SEO company in India offering technical SEO audits, on-page optimization, off-page authority building and pan-India Google search growth.",
    keywords: [
      "SEO Company in India",
      "Best SEO Services India",
      "Technical SEO Agency India",
      "On-Page SEO Services India",
      "Search Engine Optimization India",
    ],
    outcomeFocus:
      "Turn your website into a durable search channel that steadily improves visibility across local, national and international queries.",
    deliverables: [
      {
        title: "On-page SEO",
        detail:
          "Keyword-aligned page titles, meta descriptions, clear heading structure (H1–H3), internal links and helpful copy.",
      },
      {
        title: "Off-page SEO",
        detail:
          "Authentic business citations, brand listings and relevant authority mentions tailored to your region.",
      },
      {
        title: "Technical SEO",
        detail:
          "Clean sitemaps, crawlability checks, schema markup, canonical hygiene and fixing broken links or indexing issues.",
      },
      {
        title: "Website optimization",
        detail:
          "Image compression, responsive layout refinement and fast Core Web Vitals for smoother user browsing.",
      },
    ],
    idealFor: [
      "Service providers looking to attract steady inquiries without relying solely on paid ads",
      "eCommerce brands optimizing category and product page search discovery",
      "Businesses expanding reach across Indian cities or international markets",
      "Websites experiencing slow loads or disorganized page structures",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Website & search audit",
        detail:
          "Reviewing current indexing, keywords, speed metrics and competitor positioning.",
      },
      {
        step: "02",
        title: "Technical & on-page execution",
        detail:
          "Fixing site health, refining headings/copy and improving internal page links.",
      },
      {
        step: "03",
        title: "Authority & steady growth",
        detail:
          "Consistent optimization, clear transparent updates and alignment with business goals.",
      },
    ],
    faqs: [
      {
        question: "What is included in Techno Dorbit SEO services?",
        answer:
          "We handle technical SEO fixes, page speed optimization, keyword research, title/meta updates, content clarity, internal linking and ethical off-page work.",
      },
      {
        question: "Can SEO help both local Indian searches and international clients?",
        answer:
          "Yes. We tailor page structure and search keywords based on whether your buyers search locally or globally.",
      },
      {
        question: "Can you optimize an existing website built by another team?",
        answer:
          "Yes. Whether your website runs on custom code, WordPress or Shopify, we can audit and optimize it directly.",
      },
    ],
    relatedSlugs: [
      "digital-marketing",
      "custom-website-development",
      "wordpress-development",
    ],
  },
  {
    slug: "graphic-design-branding",
    number: "07",
    logoId: "graphics",
    category: "Branding & Video",
    name: "Graphic Design & Branding",
    shortName: "Graphic Design",
    eyebrow: "GRAPHIC DESIGN SERVICES",
    headline: "Cohesive brand identity and marketing visuals that earn instant trust",
    summary:
      "From distinctive custom logos and complete brand guidelines to brochures, pamphlets, flyers and daily social media creatives, we craft visual assets your customers remember.",
    seoTitle: "Graphic Design & Branding Agency in India | Logos & Brochures | Techno Dorbit",
    seoDescription:
      "Creative graphic design agency in India crafting custom brand logos, corporate brochures, pamphlets, flyers and high-converting social media creatives.",
    keywords: [
      "Graphic Design Company India",
      "Custom Logo Design India",
      "Brand Identity Agency India",
      "Brochure Design Services India",
      "Pamphlet & Flyer Design India",
    ],
    outcomeFocus:
      "Present a sharp, unified company image across print handouts, digital ads, storefronts and sales decks.",
    deliverables: [
      {
        title: "Custom logo design",
        detail:
          "Original brand marks designed with clean geometry so your logo shines on websites, signage and packaging.",
      },
      {
        title: "Brand identity design",
        detail:
          "Harmonized color palettes, typography pairings and visual usage clarity across all business touchpoints.",
      },
      {
        title: "Brochure, pamphlet & flyer design",
        detail:
          "Cleanly laid-out print-ready and digital PDF sales materials built for customer clarity and easy reading.",
      },
      {
        title: "Social media & campaign creatives",
        detail:
          "Scroll-stopping posts, festival greetings, product highlights and ad banners aligned with your brand look.",
      },
    ],
    idealFor: [
      "New businesses establishing a clean brand look before launch",
      "Established companies refreshing dated logos or sales brochures",
      "Retailers, clinics, institutions and B2B brands needing print & digital kits",
      "Marketing teams running frequent social media and festive campaigns",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Brand personality brief",
        detail:
          "Understanding your industry, audience expectations and color/tone preferences.",
      },
      {
        step: "02",
        title: "Concept & layout design",
        detail:
          "Crafting clean visual directions with balanced typography and clear messaging.",
      },
      {
        step: "03",
        title: "Print & digital file handoff",
        detail:
          "Delivering crisp editable files and high-resolution formats ready for printers and web.",
      },
    ],
    faqs: [
      {
        question: "Do we receive print-ready files as well as digital versions?",
        answer:
          "Yes. You receive clean vector/high-resolution files ready for professional printing as well as web and social channels.",
      },
      {
        question: "Can you design product catalogs, pamphlets and company brochures?",
        answer:
          "Yes. Brochures, pamphlets, flyers and multi-page company profiles are a core part of our graphic design service.",
      },
      {
        question: "Can branding be paired directly with our website or animated video project?",
        answer:
          "Yes. Keeping branding, web design and motion graphics under one roof ensures everything looks consistent.",
      },
    ],
    relatedSlugs: [
      "animated-videos-motion-graphics",
      "digital-marketing",
      "shopify-development",
    ],
  },
  {
    slug: "digital-marketing",
    number: "08",
    logoId: "marketing",
    category: "Growth & Marketing",
    name: "Digital Marketing",
    shortName: "Digital Marketing",
    eyebrow: "DIGITAL MARKETING AGENCY",
    headline: "Targeted campaigns built to grow visibility, leads and sales",
    summary:
      "We plan and manage practical online promotion across Google Ads, Meta Ads and social media—connecting persuasive creatives directly with clear conversion tracking.",
    seoTitle: "Digital Marketing Agency in India | Google Ads & Meta Ads Lead Gen | Techno Dorbit",
    seoDescription:
      "Performance digital marketing agency in India driving qualified leads and online sales through Google Ads, Meta Ads and targeted social campaigns.",
    keywords: [
      "Digital Marketing Agency in India",
      "Google Ads Agency India",
      "Meta Ads Agency India",
      "Social Media Marketing India",
      "Lead Generation Services India",
    ],
    outcomeFocus:
      "Put your business in front of the right audience at the right moment with clear messaging and transparent reporting.",
    deliverables: [
      {
        title: "Social media marketing",
        detail:
          "Consistent brand presence, audience-focused content planning and clean engagement support.",
      },
      {
        title: "Google Ads campaigns",
        detail:
          "Search and display campaigns targeting buyers actively searching for your products or services.",
      },
      {
        title: "Meta Ads campaigns",
        detail:
          "Targeted Instagram and Facebook campaigns paired with thumb-stopping graphics and video hooks.",
      },
      {
        title: "Online brand promotion & strategy",
        detail:
          "Connecting landing pages, ad creatives and lead follow-ups into one coordinated customer funnel.",
      },
    ],
    idealFor: [
      "Local and national businesses generating steady daily leads or inquiries",
      "eCommerce brands scaling product sales across Instagram, Facebook and Google",
      "Service firms promoting specialized packages or seasonal launches",
      "Companies pairing ads with dedicated WordPress, Shopify or custom landing pages",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Audience & offer setup",
        detail:
          "Defining target regions, buyer intent and clear calls to action before spending.",
      },
      {
        step: "02",
        title: "Creatives & campaign launch",
        detail:
          "Aligning ad visuals, copywriting and landing page clarity for strong response.",
      },
      {
        step: "03",
        title: "Ongoing optimization",
        detail:
          "Monitoring inquiry quality, refining targeting and keeping reports plain and transparent.",
      },
    ],
    faqs: [
      {
        question: "Do ad creatives and landing pages get handled together?",
        answer:
          "Yes. Because our team handles Graphic Design, Animated Videos and Websites together, your ads match your landing experience cleanly.",
      },
      {
        question: "Can you run campaigns targeted only to specific Indian cities or international regions?",
        answer:
          "Yes. Both Google Ads and Meta Ads allow exact geographic targeting for local cities, pan-India reach or international markets.",
      },
      {
        question: "Do we keep ownership of our Google and Meta ad accounts?",
        answer:
          "Yes. Campaigns run directly through your business accounts with complete visibility into spend and results.",
      },
    ],
    relatedSlugs: [
      "seo-services",
      "graphic-design-branding",
      "animated-videos-motion-graphics",
    ],
  },
  {
    slug: "animated-videos-motion-graphics",
    number: "09",
    logoId: "motion",
    category: "Branding & Video",
    name: "Animated Videos & Motion Graphics",
    shortName: "Animated Videos",
    eyebrow: "ANIMATED VIDEOS & MOTION GRAPHICS",
    headline: "Explain what your business does clearly in crisp animated motion",
    summary:
      "We produce engaging 2D animated videos, product explainers, promotional reels and clean motion graphics built to capture attention on websites, social feeds and presentations.",
    seoTitle: "2D Animated Explainer Video Company in India | Motion Graphics | Techno Dorbit",
    seoDescription:
      "2D animated video and motion graphics studio in India creating product explainers, promo reels and marketing videos for Indian brands and startups.",
    keywords: [
      "2D Animated Video Company India",
      "Explainer Video Production India",
      "Motion Graphics Agency India",
      "Promotional Business Videos India",
      "Animated Marketing Videos India",
    ],
    outcomeFocus:
      "Simplify complex products or services into clear visual stories customers understand in seconds.",
    deliverables: [
      {
        title: "2D animated videos",
        detail:
          "Custom illustrated characters, icons and clean scenes tailored cleanly to your business message.",
      },
      {
        title: "Explainer videos",
        detail:
          "Step-by-step walkthrough animations showing exactly how your product or service helps customers.",
      },
      {
        title: "Promotional & social videos",
        detail:
          "Punchy vertical and widescreen videos formatted for Instagram Reels, YouTube and paid Meta campaigns.",
      },
      {
        title: "Motion graphics",
        detail:
          "Logo reveals, UI software animations, presentation openers and dynamic typography clips.",
      },
    ],
    idealFor: [
      "Tech startups and SaaS tools explaining workflows without long text walls",
      "Businesses running video ads on Instagram, Facebook or YouTube",
      "Brands showcasing company capabilities at expos, pitches and investor decks",
      "Shopify stores highlighting product features in short video loops",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Script & storyboard",
        detail:
          "Structuring clear wording and visual scenes so every second has purpose.",
      },
      {
        step: "02",
        title: "Custom visuals & animation",
        detail:
          "Designing clean brand frames, transitions and synced motion timing.",
      },
      {
        step: "03",
        title: "Multi-format video export",
        detail:
          "Ready-to-publish widescreen and square/vertical cuts for web, WhatsApp and social ads.",
      },
    ],
    faqs: [
      {
        question: "Can we use the same animated video on our website and social ads?",
        answer:
          "Yes. We can export aspect ratios suitable for websites, YouTube, Instagram Reels and WhatsApp sharing.",
      },
      {
        question: "Do you help write simple scripts if we don't have one ready?",
        answer:
          "Yes. Share your core points in plain language and we shape a crisp, viewer-friendly script and scene plan.",
      },
      {
        question: "Do the animations follow our company colors and logo?",
        answer:
          "Yes. Every video is custom styled around your exact brand colors, fonts and logo identity.",
      },
    ],
    relatedSlugs: [
      "graphic-design-branding",
      "digital-marketing",
      "custom-website-development",
    ],
  },
  {
    slug: "application-development",
    number: "10",
    logoId: "mobile",
    category: "Software & Systems",
    name: "Application Development",
    shortName: "Application Dev",
    eyebrow: "APPLICATION DEVELOPMENT",
    headline: "Scalable business and mobile apps built for everyday reliability",
    summary:
      "We build custom mobile applications and business software focused on smooth performance, intuitive screens and clean integration with your website, CRM or ERP backend.",
    seoTitle: "Mobile & Web Application Development Company in India | Custom Apps | Techno Dorbit",
    seoDescription:
      "Application development company in India building custom Android/iOS mobile apps, internal portals and scalable business software synced with CRM & ERP.",
    keywords: [
      "Application Development Company India",
      "Mobile App Development Company in India",
      "Custom Business Apps India",
      "Android iOS App Developers India",
      "Enterprise App Development India",
    ],
    outcomeFocus:
      "Deliver intuitive mobile and business software experiences customers and field staff enjoy using every day.",
    deliverables: [
      {
        title: "Custom application development",
        detail:
          "Software designed around real business logic, user logins and clean operational data.",
      },
      {
        title: "Mobile application development",
        detail:
          "Responsive Android and iOS experiences with smooth navigation, notifications and clean UI flows.",
      },
      {
        title: "Business applications",
        detail:
          "Companion field-staff, dealer, delivery, booking or client-portal apps syncing directly with operations.",
      },
      {
        title: "Scalable application solutions",
        detail:
          "Modular backend APIs and structured databases ready to handle growing customer adoption cleanly.",
      },
    ],
    idealFor: [
      "Businesses launching customer-facing Android or iOS apps",
      "Enterprises equipping sales reps, technicians or dealers on the move",
      "Startups turning validated digital ideas into structured software products",
      "Organizations connecting mobile users directly to existing CRM or ERP systems",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Feature scope & user flows",
        detail:
          "Mapping essential screens, roles and backend requirements cleanly before building.",
      },
      {
        step: "02",
        title: "UI design & milestone builds",
        detail:
          "Clean app interfaces developed in transparent test releases you can try directly.",
      },
      {
        step: "03",
        title: "Deployment & scaling care",
        detail:
          "Smooth store readiness, backend monitoring and ongoing feature updates.",
      },
    ],
    faqs: [
      {
        question: "Can one app project connect cleanly with our website or CRM?",
        answer:
          "Yes. Shared APIs and databases keep your mobile app, web dashboard and CRM records synced cleanly.",
      },
      {
        question: "Can we start with essential core features and expand later?",
        answer:
          "Yes. Launching cleanly with core user features lets you validate feedback while adding modules smoothly in phases.",
      },
      {
        question: "Do you stay available for post-launch app updates and improvements?",
        answer:
          "Yes. We provide ongoing maintenance, OS compatibility updates and feature expansions after release.",
      },
    ],
    relatedSlugs: [
      "crm-development",
      "erp-development",
      "custom-website-development",
    ],
  },
] as const;

export const SERVICE_HUB_NODE_SLUGS: Record<ServiceLogoId, string> = {
  websites: "custom-website-development",
  nextjs: "custom-website-development",
  shopify: "shopify-development",
  wordpress: "wordpress-development",
  crm: "crm-development",
  erp: "erp-development",
  mobile: "application-development",
  uiux: "graphic-design-branding",
  seo: "seo-services",
  graphics: "graphic-design-branding",
  motion: "animated-videos-motion-graphics",
  marketing: "digital-marketing",
};

export function getServiceBySlug(slug: string): ServiceDetailPage | undefined {
  return SERVICE_DETAIL_PAGES.find((s) => s.slug === slug);
}

export const SERVICES_OVERVIEW_COPY = {
  eyebrow: "OUR 10 CORE SERVICES",
  headline: "Complete digital solutions built under one roof",
  description:
    "Explore every service Techno Dorbit provides for Indian and international businesses—from custom websites, WordPress and Shopify stores to CRM, ERP, mobile apps, SEO, graphic design, digital marketing and animated videos.",
} as const;

export const ABOUT_PAGE_COPY = {
  eyebrow: "ABOUT TECHNO DORBIT",
  headline: "Your reliable digital technology partner from idea to scale",
  description:
    "Techno Dorbit is an IT and digital solutions company helping startups, small and medium businesses and established enterprises across India and worldwide establish their digital presence, automate operations and grow online.",
  visionMissionHeading: "Our vision, mission and the values behind every project",
  visionMissionSubtitle:
    "Every website, store, CRM, ERP system, application and marketing campaign is guided by clear purpose, dependable execution and long-term partnership.",
  vision: {
    label: "Our Vision",
    headline: "Become every growing business's reliable digital partner",
    description:
      "To empower startups, small and medium companies and established enterprises across India and worldwide with modern technology, standout branding and sustainable online growth.",
  },
  mission: {
    label: "Our Mission",
    headline: "Deliver engineering, creative design and marketing under one roof",
    description:
      "To build fast websites, Shopify and WordPress platforms, CRM & ERP workflows, mobile apps, SEO, graphic branding, digital ads and 2D animated videos with clarity and accountability.",
  },
  valuesHeading: "Core Values We Work By",
  values: [
    {
      number: "01",
      title: "Business-First Clarity",
      description:
        "We listen first, skip unnecessary technical jargon and recommend solutions aligned with how your business actually operates.",
    },
    {
      number: "02",
      title: "Dependable Execution",
      description:
        "Every custom site, store, CRM workflow or mobile build is structured cleanly for speed, responsiveness and confident scaling.",
    },
    {
      number: "03",
      title: "Complete Transparency",
      description:
        "Structured milestone updates paired with 100% ownership of your codebases, creative files, domains and ad accounts.",
    },
    {
      number: "04",
      title: "Connected Collaboration",
      description:
        "Designers, developers, SEO specialists and campaign strategists working as one unified team for Indian and global clients.",
    },
  ],
  pillarsHeading: "How we help businesses move forward",
  pillars: [
    {
      title: "Digital Presence & Storefronts",
      description:
        "Clear, fast websites, WordPress corporate pages and Shopify online stores tailored to attract visitors and turn interest into real inquiries.",
    },
    {
      title: "Operations & Process Automation",
      description:
        "Custom CRM pipelines, integrated ERP inventory/billing software and scalable business apps that eliminate scattered spreadsheets.",
    },
    {
      title: "Search, Campaigns & Creative Identity",
      description:
        "On-page/off-page/technical SEO, Google & Meta Ads, brand logos, print brochures/pamphlets and 2D animated videos working seamlessly together.",
    },
  ],
  processHeading: "A simple, transparent way of working",
  processSubtitle:
    "No unnecessary technical jargon—just honest communication, structured milestones and clean delivery.",
  steps: [
    {
      number: "01",
      title: "Listen & Map Requirements",
      detail:
        "We understand your business model, customers and daily bottlenecks across Indian or global markets before recommending solutions.",
    },
    {
      number: "02",
      title: "Design & Build Cleanly",
      detail:
        "Our team creates interfaces, software architecture, stores or brand creatives with milestone previews so you see steady progress.",
    },
    {
      number: "03",
      title: "Launch & Support Growth",
      detail:
        "We deploy smoothly, optimize SEO and speed, and remain ready for digital marketing campaigns and future updates.",
    },
  ],
  audienceHeading: "Built for ambitious businesses everywhere",
  audienceList: [
    "Indian Businesses & Local Brands expanding pan-India",
    "International Clients seeking dependable execution",
    "Startups & Founders turning ideas into products",
    "Small & Medium Businesses modernizing daily workflows",
    "Entrepreneurs launching D2C stores & digital services",
    "Established Companies unifying legacy tools and branding",
  ],
} as const;

export const CONTACT_PAGE_COPY = {
  eyebrow: "START A PROJECT",
  headline: "Tell us what your business needs next",
  description:
    "Share your goals for a website, store, CRM, ERP, app, SEO, graphic design, digital marketing or animated video. Reach us directly by email, phone or WhatsApp for a clear consultation.",
  channels: [
    {
      id: "email",
      label: "Official Email",
      value: "technodorbit@gmail.com",
      href: "mailto:technodorbit@gmail.com?subject=Project%20Inquiry%20-%20Techno%20Dorbit",
      hint: "Best for sharing detailed requirements & briefs",
    },
    {
      id: "phone",
      label: "Phone & WhatsApp",
      value: "+91 96875 67294",
      href: "tel:+919687567294",
      hint: "Direct consultation for Indian & global clients",
    },
    {
      id: "phone-secondary",
      label: "Direct Helpline",
      value: "+91 94089 60797",
      href: "tel:+919408960797",
      hint: "Alternate phone number for quick inquiry calls",
    },
    {
      id: "instagram",
      label: "Instagram",
      value: "@technodorbit",
      href: "https://www.instagram.com/technodorbit/",
      hint: "Follow recent updates & visual showcases",
    },
  ],
} as const;
