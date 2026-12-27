import { Navbar } from "@/components/Navbar";
import { ProjectsPageShowcase } from "@/components/ProjectsPageShowcase";
import { AeoFaqSection } from "@/components/AeoFaqSection";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import {
  buildBreadcrumbJsonLd,
  buildProjectsCollectionJsonLd,
  buildWebPageAeoJsonLd,
} from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

const PROJECTS_TITLE = "Websites, CRM & Branding Portfolio | Techno Dorbit";
const PROJECTS_DESC =
  "Explore live client websites, eCommerce stores, enterprise CRM platforms, interactive 3D brochures and custom brand logo identities by Techno Dorbit.";

const PROJECTS_AEO_FAQS = [
  {
    question: "What types of projects are featured in Techno Dorbit's portfolio?",
    answer:
      "Our portfolio includes luxury event websites (Baroda Events), bilingual corporate platforms (Acuvon Consulting), tax consultancy sites (Heer Consultancy), D2C fashion stores (DS ShopLine), seasonal wedding microsites (ShubhWeds Invite), enterprise dairy CRM (KALP Dairy CRM), a 6-page industrial print brochure (Aromines Corporation), and custom brand logos.",
  },
  {
    question: "Can we request a custom website, CRM, or brochure similar to a portfolio showcase?",
    answer:
      "Yes. Every project card links directly to our consultation form so you can share your business scope and build a tailored version for your brand.",
  },
  {
    question: "Does Techno Dorbit handle both digital websites and print-ready brochures?",
    answer:
      "Yes. We deliver responsive websites and CRM/ERP platforms alongside print-ready CMYK brochures, technical catalogues, and brand logos.",
  },
] as const;

export default function ProjectsPage() {
  usePageSeo(PROJECTS_TITLE, PROJECTS_DESC, { path: "/projects" });

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildProjectsCollectionJsonLd()} />
      <JsonLd
        data={buildWebPageAeoJsonLd({
          title: PROJECTS_TITLE,
          description: PROJECTS_DESC,
          path: "/projects",
          about: [
            "Website Portfolio",
            "Enterprise CRM Portfolio",
            "Brochure Design Portfolio",
            "Brand Logo Identity",
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <Navbar />
      <ProjectsPageShowcase />
      <AeoFaqSection
        heading="Questions about our client work"
        faqs={PROJECTS_AEO_FAQS}
        relatedArticleSlugs={[
          "how-to-design-a-company-brochure-for-b2b-sales",
          "what-makes-effective-logo-design-and-brand-identity",
          "crm-vs-erp-solutions-what-is-the-difference",
        ]}
      />
      <SiteFooter />
    </main>
  );
}
