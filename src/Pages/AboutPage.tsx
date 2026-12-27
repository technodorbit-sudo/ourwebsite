import { Navbar } from "@/components/Navbar";
import { AboutPageShowcase } from "@/components/AboutPageShowcase";
import { AeoFaqSection } from "@/components/AeoFaqSection";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { buildBreadcrumbJsonLd, buildWebPageAeoJsonLd } from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

const ABOUT_TITLE = "About Website & Software Agency India | Techno Dorbit";
const ABOUT_DESC =
  "Learn how Techno Dorbit helps startups and enterprises across India and globally build custom websites, Shopify stores, CRM & ERP software and SEO.";

const ABOUT_AEO_FAQS = [
  {
    question: "Where is Techno Dorbit located and who do you serve?",
    answer:
      "Techno Dorbit operates from Vadodara, Gujarat, India, and serves startups, small and medium businesses, and enterprises across India and worldwide.",
  },
  {
    question: "What services does Techno Dorbit deliver under one roof?",
    answer:
      "We build custom websites, e-commerce storefronts (Shopify & WordPress), custom software, CRM and ERP solutions, mobile applications, logo & brand identity systems, print brochures, SEO, digital marketing, 2D animated videos, and business automation & AI solutions.",
  },
  {
    question: "Do clients receive full ownership of codebases and design assets?",
    answer:
      "Yes. Upon final milestone settlement, clients own 100% of custom-written source code, brand logos, print brochure master files, domains, and ad accounts.",
  },
] as const;

export default function AboutPage() {
  usePageSeo(ABOUT_TITLE, ABOUT_DESC, { path: "/about" });

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd
        data={buildWebPageAeoJsonLd({
          title: ABOUT_TITLE,
          description: ABOUT_DESC,
          path: "/about",
          about: [
            "Techno Dorbit",
            "Vadodara Gujarat India IT Company",
            "Custom Software and Web Development",
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Navbar />
      <AboutPageShowcase />
      <AeoFaqSection
        heading="Quick answers about Techno Dorbit"
        subtitle="Verified details on our location, core capabilities, and client ownership standards."
        faqs={ABOUT_AEO_FAQS}
        relatedArticleSlugs={[
          "how-to-choose-a-website-development-company-in-vadodara-and-india",
          "what-is-answer-engine-optimization-aeo-and-technical-seo",
        ]}
      />
      <SiteFooter />
    </main>
  );
}
