import { Navbar } from "@/components/Navbar";
import { IndustriesPageShowcase } from "@/components/IndustriesPageShowcase";
import { AeoFaqSection } from "@/components/AeoFaqSection";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { buildBreadcrumbJsonLd, buildWebPageAeoJsonLd } from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

const INDUSTRIES_TITLE = "Industries We Serve Across India | Techno Dorbit";
const INDUSTRIES_DESC =
  "Custom websites, Shopify stores, WordPress portals, CRM & ERP software for retail, B2B, healthcare, AgriTech & SaaS companies across India.";

const INDUSTRIES_AEO_FAQS = [
  {
    question: "Which industries does Techno Dorbit build custom solutions for?",
    answer:
      "We serve Retail & D2C brands, Manufacturing & B2B trade, Healthcare & clinics, Education & EdTech, Real Estate & Hospitality, and Professional Services across India and globally.",
  },
  {
    question: "Can CRM and ERP workflows be customized for specific sectors?",
    answer:
      "Yes. Whether managing B2B dealer quotes, clinic follow-ups, admission pipelines, or specialized dairy operations, we tailor data models and screens to each industry.",
  },
  {
    question: "Do industry solutions include SEO and brand design?",
    answer:
      "Yes. Every website and storefront can be paired with custom logo design, print brochures, technical SEO, and Google/Meta Ads.",
  },
] as const;

export default function IndustriesPage() {
  usePageSeo(INDUSTRIES_TITLE, INDUSTRIES_DESC, { path: "/industries" });

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd
        data={buildWebPageAeoJsonLd({
          title: INDUSTRIES_TITLE,
          description: INDUSTRIES_DESC,
          path: "/industries",
          about: [
            "Retail and D2C eCommerce",
            "Manufacturing and B2B Software",
            "Healthcare Websites",
            "AgriTech CRM",
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <Navbar />
      <IndustriesPageShowcase />
      <AeoFaqSection
        heading="Industry-specific software & website questions"
        faqs={INDUSTRIES_AEO_FAQS}
        relatedArticleSlugs={[
          "shopify-vs-custom-ecommerce-website-development",
          "when-does-a-business-need-custom-software-development",
          "how-to-design-a-company-brochure-for-b2b-sales",
        ]}
      />
      <SiteFooter />
    </main>
  );
}
