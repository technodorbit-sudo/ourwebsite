export interface Metadata {
  title: string;
  description: string;
  keywords?: readonly string[];
  alternates?: {
    canonical?: string;
    languages?: Record<string, string>;
  };
  openGraph?: Record<string, unknown>;
  twitter?: Record<string, unknown>;
  robots?: Record<string, unknown>;
}
import { FOOTER_BRAND } from "@/lib/closing";
import { getContactPhones } from "@/lib/contactNumbers";
import { SERVICE_DETAIL_PAGES, type ServiceDetailPage } from "@/lib/innerPages";
import { AROMINES_BROCHURE, FEATURED_PROJECTS, GRAPHIC_DESIGN_LOGOS } from "@/lib/projects";

export const SITE_URL = (
  import.meta.env?.VITE_SITE_URL || "https://technodorbit.com"
).replace(/\/+$/, "");

export const SITE_NAME = FOOTER_BRAND.name;

export const LOCAL_VADODARA_PATH = "/website-development-company-in-vadodara";

export const AREA_SERVED_SCHEMA = [
  { "@type": "City", name: "Vadodara" },
  { "@type": "City", name: "Ahmedabad" },
  { "@type": "City", name: "Surat" },
  { "@type": "City", name: "Rajkot" },
  { "@type": "AdministrativeArea", name: "Gujarat" },
  { "@type": "Country", name: "India" },
  "Worldwide",
] as const;

export const INDIA_CORE_KEYWORDS: readonly string[] = [
  "Website Development Company in India",
  "Web Development Company India",
  "Custom Website Development India",
  "Website Design Company in India",
  "Shopify Development Company India",
  "WordPress Development Company India",
  "eCommerce Website Development India",
  "CRM Software Development Company India",
  "ERP Software Development India",
  "SEO Services in India",
  "Best SEO Company in India",
  "Digital Marketing Agency in India",
  "Mobile App Development Company India",
  "Graphic Design Services India",
  "2D Animated Video Company India",
  "Website Development Agency in Vadodara",
  "Website Development Company Gujarat",
  "E-commerce Website Development India",
  "Business Automation and AI Solutions India",
  "Brochure Design Services India",
  "Logo Design and Branding India",
  "Techno Dorbit",
];

export const CORE_SERVICE_ENTITIES: readonly string[] = [
  "Website Development",
  "E-commerce Website Development",
  "Custom Software Development",
  "CRM and ERP Solutions",
  "Mobile Application Development",
  "Logo Design and Branding",
  "Brochure Design",
  "Business Automation and AI Solutions",
  "WordPress Development",
  "Shopify Development",
  "Technical SEO and Answer Engine Optimization (AEO)",
  "Digital Marketing",
  "2D Animated Videos",
] as const;

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+/, "")}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;
  const mergedKeywords = Array.from(
    new Set([...keywords, ...INDIA_CORE_KEYWORDS])
  );

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: normalizedPath,
      languages: {
        "en-IN": normalizedPath,
        "x-default": normalizedPath,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: "/logo.png",
          width: 300,
          height: 300,
          alt: `${SITE_NAME} — Website Development, CRM, ERP & SEO Services in India`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/logo.png"],
    },
    robots: {
      index: !noIndex,
      follow: true,
      googleBot: {
        index: !noIndex,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function buildGlobalGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: "TechnoDorbit",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
          width: 300,
          height: 300,
        },
        image: `${SITE_URL}/logo.png`,
        email: FOOTER_BRAND.email,
        telephone: [FOOTER_BRAND.phone, FOOTER_BRAND.secondaryPhone],
        description: FOOTER_BRAND.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Vadodara",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        areaServed: AREA_SERVED_SCHEMA,
        sameAs: [FOOTER_BRAND.instagramHref],
        contactPoint: getContactPhones().map((p) => ({
          "@type": "ContactPoint",
          telephone: p.number,
          email: FOOTER_BRAND.email,
          contactType: "sales",
          availableLanguage: ["English", "Hindi", "Gujarati"],
          areaServed: ["IN", "Vadodara", "Gujarat", "Worldwide"],
        })),
        knowsAbout: Array.from(
          new Set([
            ...CORE_SERVICE_ENTITIES,
            ...SERVICE_DETAIL_PAGES.map((s) => s.name),
          ])
        ),
        serviceType: Array.from(
          new Set([
            ...CORE_SERVICE_ENTITIES,
            ...SERVICE_DETAIL_PAGES.map((s) => s.name),
          ])
        ),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Techno Dorbit Digital, Software & Branding Services",
          itemListElement: SERVICE_DETAIL_PAGES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.summary,
              url: `${SITE_URL}/services/${service.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          "Website development company in India delivering custom websites, Shopify, WordPress, CRM, ERP, mobile apps, SEO and digital marketing.",
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildFaqJsonLd(
  faqs: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildHomeServiceCatalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Core IT & Digital Services by Techno Dorbit",
    itemListElement: SERVICE_DETAIL_PAGES.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: service.name,
      url: `${SITE_URL}/services/${service.slug}`,
      description: service.summary,
    })),
  };
}

export function buildServiceDetailJsonLd(service: ServiceDetailPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.seoDescription,
    serviceType: service.name,
    url: `${SITE_URL}/services/${service.slug}`,
    areaServed: AREA_SERVED_SCHEMA,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name} Deliverables`,
      itemListElement: service.deliverables.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.detail,
        },
      })),
    },
  };
}

export function buildLocalVadodaraJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Website Development Agency in Vadodara, Gujarat",
    serviceType: "Website Design & Development, eCommerce, CRM, ERP & SEO Services",
    url: `${SITE_URL}${LOCAL_VADODARA_PATH}`,
    description:
      "Custom website development, WordPress, Shopify stores, CRM & ERP software, mobile apps, and local SEO services across Vadodara and Gujarat by Techno Dorbit.",
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: [
      { "@type": "City", name: "Vadodara" },
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "City", name: "Surat" },
      { "@type": "AdministrativeArea", name: "Gujarat" },
      { "@type": "Country", name: "India" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Vadodara Web & Software Solutions",
      itemListElement: SERVICE_DETAIL_PAGES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `${service.name} in Vadodara`,
          url: `${SITE_URL}/services/${service.slug}`,
        },
      })),
    },
  };
}

export function buildWebPageAeoJsonLd({
  title,
  description,
  path,
  about,
  speakableSelectors = ["h1", "[data-aeo-summary]", "main p"],
}: {
  title: string;
  description: string;
  path: string;
  about?: readonly string[];
  speakableSelectors?: readonly string[];
}) {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const pageUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}/#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    ...(about && about.length > 0
      ? {
          about: about.map((topic) => ({
            "@type": "Thing",
            name: topic,
          })),
        }
      : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: speakableSelectors,
    },
  };
}

export interface ArticleSchemaInput {
  slug: string;
  title: string;
  description: string;
  directAnswer: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  keywords: readonly string[];
}

export function buildArticleJsonLd(article: ArticleSchemaInput) {
  const url = `${SITE_URL}/blog/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}/#article`,
    headline: article.title,
    description: article.description,
    abstract: article.directAnswer,
    articleSection: article.category,
    keywords: article.keywords.join(", "),
    inLanguage: "en-IN",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
    },
    author: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    image: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "[data-aeo-summary]"],
    },
  };
}

export function buildBlogCollectionJsonLd(
  articles: ReadonlyArray<ArticleSchemaInput>
) {
  const blogUrl = `${SITE_URL}/blog`;
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${blogUrl}/#blog`,
    name: "Techno Dorbit Insights & AEO Knowledge Hub",
    description:
      "Practical guides answering common business questions about website development, e-commerce, custom software, CRM, ERP, mobile apps, branding, brochures, and business automation.",
    url: blogUrl,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    blogPost: articles.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      url: `${SITE_URL}/blog/${article.slug}`,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      author: {
        "@type": "Organization",
        name: SITE_NAME,
      },
    })),
  };
}

export function buildProjectsCollectionJsonLd() {
  const portfolioWorks = [
    ...FEATURED_PROJECTS.map((project) => ({
      name: `${project.name} — ${project.industry}`,
      description: project.summary,
    })),
    {
      name: `${AROMINES_BROCHURE.clientName} — ${AROMINES_BROCHURE.title}`,
      description: AROMINES_BROCHURE.subtitle,
    },
    ...GRAPHIC_DESIGN_LOGOS.map((logo) => ({
      name: `${logo.clientName} — ${logo.category}`,
      description: logo.tagline,
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Techno Dorbit Client Portfolio",
    url: `${SITE_URL}/projects`,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: portfolioWorks.map((work, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: work.name,
        description: work.description,
      })),
    },
  };
}
