import { Navbar } from "@/components/Navbar";
import { ServicesPageShowcase } from "@/components/ServicesPageShowcase";
import { AeoFaqSection } from "@/components/AeoFaqSection";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import {
  buildBreadcrumbJsonLd,
  buildHomeServiceCatalogJsonLd,
  buildWebPageAeoJsonLd,
} from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

const SERVICES_TITLE = "Web Design, Shopify, CRM & SEO Services | Techno Dorbit";
const SERVICES_DESC =
  "Explore 10 core digital services across India: custom websites, WordPress, Shopify stores, CRM & ERP software, mobile apps, SEO, branding & Meta Ads.";

const SERVICES_AEO_FAQS = [
  {
    question: "Which website and e-commerce platforms does Techno Dorbit build?",
    answer:
      "We build custom-coded websites and web applications, corporate WordPress websites, and customized Shopify e-commerce stores with UPI, Razorpay, and shipping workflows.",
  },
  {
    question: "Can Techno Dorbit automate business workflows or integrate AI?",
    answer:
      "Yes. Alongside custom CRM, ERP, and mobile app development, we automate lead routing, WhatsApp and email follow-ups, billing notifications, and AI-assisted inquiry handling.",
  },
  {
    question: "Do you design logos and company brochures alongside websites?",
    answer:
      "Yes. Our graphic branding team creates custom logos, visual brand identities, multi-page company brochures, pamphlets, and print-ready PDFs that match your digital presence.",
  },
] as const;

export default function ServicesPage() {
  usePageSeo(SERVICES_TITLE, SERVICES_DESC, { path: "/services" });

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildHomeServiceCatalogJsonLd()} />
      <JsonLd
        data={buildWebPageAeoJsonLd({
          title: SERVICES_TITLE,
          description: SERVICES_DESC,
          path: "/services",
          about: [
            "Website Development",
            "E-commerce Website Development",
            "Custom Software Development",
            "CRM and ERP Solutions",
            "Mobile Application Development",
            "Logo Design and Branding",
            "Brochure Design",
            "Business Automation and AI Solutions",
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <Navbar />
      <ServicesPageShowcase />
      <AeoFaqSection
        heading="Questions about choosing the right service"
        subtitle="Clear guidance across website builds, custom CRM/ERP software, automation, and branding."
        faqs={SERVICES_AEO_FAQS}
        relatedArticleSlugs={[
          "how-much-does-custom-website-development-cost-in-india",
          "crm-vs-erp-solutions-what-is-the-difference",
          "how-business-automation-and-ai-solutions-save-time",
        ]}
      />
      <SiteFooter />
    </main>
  );
}
