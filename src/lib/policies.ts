export type PolicySlug =
  | "privacy-policy"
  | "terms-and-conditions"
  | "refund-policy"
  | "cookie-policy"
  | "disclaimer";

export interface PolicyClause {
  id: string;
  number: string;
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  highlight?: string;
}

export interface PolicyDocument {
  slug: PolicySlug;
  navLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  lastUpdated: string;
  effectiveSummary: string;
  clauses: readonly PolicyClause[];
}

export const POLICY_LINKS: readonly {
  slug: PolicySlug;
  label: string;
  href: `/${PolicySlug}`;
}[] = [
  { slug: "privacy-policy", label: "Privacy Policy", href: "/privacy-policy" },
  {
    slug: "terms-and-conditions",
    label: "Terms & Conditions",
    href: "/terms-and-conditions",
  },
  { slug: "refund-policy", label: "Refund Policy", href: "/refund-policy" },
  { slug: "cookie-policy", label: "Cookie Policy", href: "/cookie-policy" },
  { slug: "disclaimer", label: "Disclaimer", href: "/disclaimer" },
] as const;

export const POLICY_DOCUMENTS: Record<PolicySlug, PolicyDocument> = {
  "privacy-policy": {
    slug: "privacy-policy",
    navLabel: "Privacy Policy",
    eyebrow: "PRIVACY & DATA PROTECTION",
    title: "Privacy Policy",
    subtitle:
      "How Techno Dorbit collects, uses, safeguards and handles inquiry information and client project materials across India and international markets.",
    seoTitle: "Privacy Policy | Techno Dorbit",
    seoDescription:
      "Read Techno Dorbit's Privacy Policy detailing inquiry handling, confidentiality, third-party integrations, browser storage preferences and client data protection.",
    lastUpdated: "December 2026",
    effectiveSummary:
      "Applies to all visitors, prospective clients and active project partners interacting with Techno Dorbit websites, forms and communication channels.",
    clauses: [
      {
        id: "information-collected",
        number: "01",
        title: "Information You Share With Us",
        paragraphs: [
          "When you reach out to Techno Dorbit via our project brief form, email (technodorbit@gmail.com), phone or WhatsApp (+91 96875 67294 / +91 94089 60797), or social channels (@technodorbit), we collect only the details you voluntarily provide to discuss and execute your project.",
        ],
        bullets: [
          "Contact details including your name, business name, email address, phone/WhatsApp number and region (India or International)",
          "Project scope notes, service selections, technical briefs and uploaded brand or reference materials shared during scoping",
          "Browser-stored display preferences such as selected accent color or light/dark theme settings kept locally on your device",
        ],
      },
      {
        id: "how-we-use-data",
        number: "02",
        title: "How We Use Information",
        paragraphs: [
          "Techno Dorbit never sells, rents or trades your personal or company contact information to unrelated third parties or lead brokers.",
        ],
        bullets: [
          "To prepare project proposals, estimates, architecture outlines and consultation responses",
          "To design, build, test, deploy and maintain websites, Shopify/WordPress stores, CRM/ERP software, apps, SEO, ads or branding deliverables",
          "To send project milestones, invoices, account onboarding details and post-launch support updates",
          "To maintain website stability, prevent spam or automated abuse, and comply with applicable Indian legal and accounting requirements",
        ],
      },
      {
        id: "client-project-confidentiality",
        number: "03",
        title: "Confidentiality of Client Files & Business Data",
        paragraphs: [
          "We treat proprietary business workflows, CRM/ERP records, unreleased brand assets, ad account metrics and credentials shared during active projects as strictly confidential.",
        ],
        highlight:
          "Access to client repositories, staging dashboards, analytics properties and administrative logins is limited strictly to team members assigned to your engagement.",
      },
      {
        id: "third-party-platforms",
        number: "04",
        title: "Third-Party Services & Integrations",
        paragraphs: [
          "Client projects frequently integrate external infrastructure, commerce tools or marketing networks (such as Shopify, WordPress, Vercel, Razorpay, UPI, Stripe, Google Analytics, Google Ads, Meta Platforms or WhatsApp Business APIs). Data processed inside those platforms is governed by each third-party provider's own privacy and security policies.",
        ],
      },
      {
        id: "data-security-retention",
        number: "05",
        title: "Security & Data Retention",
        paragraphs: [
          "We implement HTTPS encryption in transit, structured role-based access controls during development and organized handoff checklists so client credentials can be rotated cleanly upon project completion.",
          "Consultation records and invoicing history are retained only as long as reasonably necessary to support ongoing client maintenance, handle warranty/post-launch requests or comply with statutory financial obligations.",
        ],
      },
      {
        id: "your-rights",
        number: "06",
        title: "Your Privacy Rights & Contact",
        paragraphs: [
          "Consistent with India's Digital Personal Data Protection principles and international privacy standards, you may request access to, correction of or deletion of contact information you previously submitted to Techno Dorbit (subject to statutory record-keeping requirements).",
          "To submit any privacy request, write to technodorbit@gmail.com or call +91 96875 67294 / +91 94089 60797.",
        ],
      },
    ],
  },

  "terms-and-conditions": {
    slug: "terms-and-conditions",
    navLabel: "Terms & Conditions",
    eyebrow: "TERMS OF ENGAGEMENT",
    title: "Terms & Conditions",
    subtitle:
      "Clear commercial terms governing project scoping, milestone approvals, intellectual property ownership, payments and third-party dependencies.",
    seoTitle: "Terms & Conditions | Techno Dorbit",
    seoDescription:
      "Review Techno Dorbit's Terms & Conditions covering service scope, client responsibilities, asset ownership transfer, payments and governing law.",
    lastUpdated: "December 2026",
    effectiveSummary:
      "Governs website usage and all digital, software, branding and marketing engagements entered with Techno Dorbit.",
    clauses: [
      {
        id: "scope-and-proposals",
        number: "01",
        title: "Scope of Services & Approved Briefs",
        paragraphs: [
          "All project deliverables—whether Custom Website Development, WordPress, Shopify stores, CRM/ERP software, Mobile Applications, SEO, Graphic Design, Digital Marketing or 2D Animated Videos—are executed strictly according to the written scope, milestone plan or quotation approved over email or official communication.",
          "Features, integrations, additional pages, extra video edits or third-party modules requested outside the approved initial scope are treated as Change Requests and estimated cleanly in writing before implementation.",
        ],
      },
      {
        id: "client-responsibilities",
        number: "02",
        title: "Client Inputs & Approval Timelines",
        paragraphs: [
          "Smooth project timelines rely on timely inputs from your side. Target launch schedules begin only after advance settlement and receipt of required materials (such as copy, logos, product sheets, domain access, hosting or ad account permissions).",
        ],
        bullets: [
          "Delays in submitting feedback, approvals or credentials extend projected delivery timelines proportionally",
          "Client warrants that all logos, photography, text, fonts and media provided to Techno Dorbit are properly licensed or owned by the client",
        ],
      },
      {
        id: "ip-and-ownership",
        number: "03",
        title: "Intellectual Property & 100% Ownership Transfer",
        paragraphs: [
          "Upon complete and final settlement of all agreed project invoices, Techno Dorbit transfers 100% ownership of bespoke final deliverables (custom codebases written specifically for your project, finalized logos, print designs and exported 2D animated videos) to your business.",
        ],
        highlight:
          "Until final payment clears in full, intellectual property rights in draft designs, staging builds and unreleased software code remain with Techno Dorbit. Open-source packages, commercial plugins and third-party templates remain governed by their respective vendor licenses.",
      },
      {
        id: "payments-and-milestones",
        number: "04",
        title: "Milestones, Invoicing & Third-Party Costs",
        paragraphs: [
          "Projects proceed across clear milestone stages outlined in your project quotation. Domain registrations, cloud hosting, paid Shopify/WordPress themes or plugins, stock media licenses, and Google/Meta ad spends are paid directly by the client unless explicitly bundled in a written invoice.",
          "If a milestone invoice remains overdue past its agreed due date, Techno Dorbit reserves the right to pause ongoing development, staging access or campaign management until accounts are brought current.",
        ],
      },
      {
        id: "portfolio-rights",
        number: "05",
        title: "Showcase & Confidentiality Option",
        paragraphs: [
          "Unless restricted by a mutual written NDA or explicit confidentiality request prior to launch, Techno Dorbit may display general high-level project architecture or public links after launch—without disclosing confidential internal metrics, private credentials or sensitive CRM/ERP data.",
        ],
      },
      {
        id: "liability-and-law",
        number: "06",
        title: "Limitation of Liability & Governing Law",
        paragraphs: [
          "Techno Dorbit is not liable for any errors, indirect business losses, lost revenue, security incidents or downtime resulting from external websites, third-party servers, hosting or cloud outages, payment gateway interruptions, search engine algorithm updates, ad platform account policy reviews or unauthorized code edits performed post-handover by external parties.",
          "If any data, text, images, logos, branding, references or other materials provided by the client for inclusion in a website, application or any project give rise to any trademark dispute, copyright infringement claim, regulatory complaint, government notice or legal case, complete responsibility lies solely with the client—not Techno Dorbit. Techno Dorbit will not bear any liability or pay any fines, penalties, legal fees, government charges or settlement costs in connection with such claims.",
          "Any liability in connection with a specific project engagement shall be limited strictly to the total service fees actually paid by the client to Techno Dorbit for that affected milestone.",
          "These Terms are governed under the applicable laws of India, with both parties agreeing to seek amicable good-faith resolution first before pursuing formal remedies.",
        ],
        bullets: [
          "Client must provide only safe, lawful, original or properly licensed content, data and reference materials free from trademark, copyright or regulatory violations",
          "External server, third-party website, hosting, API or government/legal disputes arising from client-supplied materials remain 100% the client's responsibility",
          "Techno Dorbit will not pay any legal charge, government fine, compensation or third-party penalty related to client content or external infrastructure",
        ],
        highlight:
          "Clients are solely responsible for verifying that all content, logos, brand names, data and references shared for any project are legally safe and cleared; Techno Dorbit bears no responsibility or financial liability for trademark, copyright, external server or government legal cases arising from client-provided inputs.",
      },
    ],
  },

  "refund-policy": {
    slug: "refund-policy",
    navLabel: "Refund & Cancellation Policy",
    eyebrow: "BILLING & CANCELLATION CLARITY",
    title: "Refund & Cancellation Policy",
    subtitle:
      "Transparent terms covering booking deposits, milestone-based engineering/creative work, mid-project cancellations and ad budget handling.",
    seoTitle: "Refund & Cancellation Policy | Techno Dorbit",
    seoDescription:
      "Techno Dorbit's transparent Refund & Cancellation Policy for web development, Shopify, WordPress, CRM, ERP software, design, SEO and digital marketing services.",
    lastUpdated: "December 2026",
    effectiveSummary:
      "Explains how advance deposits, approved milestones and ongoing retainers are handled cleanly for Indian and global clients.",
    clauses: [
      {
        id: "custom-work-nature",
        number: "01",
        title: "Nature of Bespoke IT & Creative Services",
        paragraphs: [
          "Every project at Techno Dorbit allocates dedicated engineering, design, motion or strategy hours customized specifically to your company. Because custom software architecture, design concepts and marketing configurations cannot be returned or resold once produced, completed and delivered stages are non-refundable.",
        ],
      },
      {
        id: "advance-deposits",
        number: "02",
        title: "Project Kickoff Deposits & Approved Milestones",
        paragraphs: [
          "Initial booking or kickoff payments reserve team capacity and cover discovery, architecture planning and setup work immediately.",
        ],
        bullets: [
          "Once discovery, wireframes, design concepts, development builds or video storyboards have commenced or been delivered for review, associated milestone fees are non-refundable",
          "Revisions included within your agreed milestone scope will be completed diligently to align cleanly with your approved project brief",
        ],
      },
      {
        id: "mid-project-cancellation",
        number: "03",
        title: "Mid-Project Cancellation",
        paragraphs: [
          "You may request cancellation of an ongoing project at any time by writing to technodorbit@gmail.com. Upon cancellation notice, work stops immediately and a transparent reconciliation is prepared based on milestones completed and work hours expended up to that date.",
          "Delivered assets corresponding to settled milestones will be handed over once proportional dues up to cancellation are settled.",
        ],
      },
      {
        id: "marketing-seo-retainers",
        number: "04",
        title: "SEO, Google Ads & Meta Ads Retainers",
        paragraphs: [
          "Paid advertising budgets (Google Ads / Meta Ads) are funded directly in your business's own ad account and remain wholly under your control. Any management retainer may be discontinued ahead of the next billing cycle with prior written notice.",
        ],
      },
      {
        id: "eligible-refunds",
        number: "05",
        title: "Eligible Refund Scenarios",
        paragraphs: [
          "A full or partial refund applies cleanly in rare operational cases such as verified duplicate invoice payment or clear written cancellation received prior to work commencement on an upcoming stage.",
        ],
        highlight:
          "Approved refund requests verified via technodorbit@gmail.com are processed back to the original payment method within 7 to 10 business days, subject to bank or payment gateway settlement timelines.",
      },
    ],
  },

  "cookie-policy": {
    slug: "cookie-policy",
    navLabel: "Cookie Policy",
    eyebrow: "COOKIES & BROWSER STORAGE",
    title: "Cookie Policy",
    subtitle:
      "Clear explanation of the essential browser storage and cookies used on Techno Dorbit to keep site themes, navigation and diagnostics running reliably.",
    seoTitle: "Cookie Policy | Techno Dorbit",
    seoDescription:
      "Learn how Techno Dorbit uses local browser storage and essential cookies to remember interface theme preferences and support site reliability.",
    lastUpdated: "December 2026",
    effectiveSummary:
      "Details functional storage (such as theme & accent selection) and optional third-party analytics controls.",
    clauses: [
      {
        id: "what-are-cookies",
        number: "01",
        title: "What Are Cookies & Local Storage",
        paragraphs: [
          "Cookies and browser local storage are small lightweight files saved inside your web browser when you visit websites. They allow an interface to remember settings smoothly as you move between pages.",
        ],
      },
      {
        id: "how-technodorbit-uses",
        number: "02",
        title: "How Techno Dorbit Uses Storage",
        paragraphs: [
          "Techno Dorbit keeps browser storage strictly minimal and purposeful:",
        ],
        bullets: [
          "Functional Preferences (localStorage): Stores your chosen color accent (`td-accent`) and Light/Dark appearance (`td-theme`) so your visual preference stays consistent as you navigate across Home, About, Services, Industries, Projects and Contact",
          "Essential Routing & Hosting Telemetry: Standard HTTP request headers handled by hosting infrastructure (such as Vercel) strictly to deliver static pages, prevent abuse and maintain uptime",
        ],
      },
      {
        id: "third-party-tools",
        number: "03",
        title: "External Embedded Links & Analytics",
        paragraphs: [
          "If you click external links to WhatsApp, Google Mail, Instagram (@technodorbit) or client-facing tools integrated into a custom deployment, those external domains set and control cookies under their own policies.",
        ],
      },
      {
        id: "managing-cookies",
        number: "04",
        title: "How to Manage or Clear Browser Storage",
        paragraphs: [
          "You can clear, restrict or block cookies and `localStorage` data anytime through your browser privacy settings (Chrome, Edge, Safari, Firefox). Clearing browser storage simply resets your theme selection back to our default Orbit Dark preset without breaking core page navigation.",
        ],
      },
    ],
  },

  disclaimer: {
    slug: "disclaimer",
    navLabel: "Disclaimer",
    eyebrow: "TRANSPARENCY & LIMITATIONS",
    title: "Disclaimer",
    subtitle:
      "Important clarity regarding SEO & paid advertising outcomes, third-party platform independence, sample architectural blueprints and external dependencies.",
    seoTitle: "Disclaimer | Techno Dorbit",
    seoDescription:
      "Important business disclaimers for Techno Dorbit covering SEO and marketing results, third-party hosting and tools, project blueprints and informational content.",
    lastUpdated: "December 2026",
    effectiveSummary:
      "Clarifies boundaries around third-party search algorithms, paid campaign metrics, platform billing and informational materials.",
    clauses: [
      {
        id: "general-site-notice",
        number: "01",
        title: "General Website & Content Notice",
        paragraphs: [
          "Information presented across Techno Dorbit—including service pages, industry capabilities and project showcases—is provided strictly for general business planning and capability overview.",
          "While every effort is made to keep service outlines clear and accurate, exact technical specifications, deliverables and timelines for your business are governed solely by your signed or written project scope.",
        ],
      },
      {
        id: "seo-ads-outcomes",
        number: "02",
        title: "SEO, Google Ads & Meta Ads Performance Disclaimer",
        paragraphs: [
          "Techno Dorbit applies proven technical SEO hygiene, clean landing page structure and targeted campaign setup across search and social channels. However, no digital agency controls search engine ranking algorithms (Google Search), ad auction costs (CPC/CPM), competitor bidding, product pricing or market demand.",
        ],
        highlight:
          "Accordingly, Techno Dorbit does not promise guaranteed top #1 search rankings within fixed timelines or predetermined sales revenue figures unless backed by measurable technical deliverables defined cleanly in your scope.",
      },
      {
        id: "third-party-dependencies",
        number: "03",
        title: "Third-Party Accounts, Plugins & Hosting",
        paragraphs: [
          "Most projects rely on independent vendor platforms selected with you during planning—such as domain registrars, Shopify plans, WordPress plugins, Razorpay/UPI gateways, cloud hosting or Google/Meta business suites.",
          "Account approvals, verification policies, subscription pricing updates or temporary downtime on external vendor networks remain outside Techno Dorbit's direct operational control.",
        ],
      },
      {
        id: "post-handover-changes",
        number: "04",
        title: "Post-Handover Edits & Security Hygiene",
        paragraphs: [
          "Upon final deployment and asset transfer, Techno Dorbit is not responsible for unintended layout issues, broken plugins or security vulnerabilities introduced by third-party software installations or unauthorized code modifications performed independently by external personnel without an active maintenance plan.",
        ],
      },
    ],
  },
};
