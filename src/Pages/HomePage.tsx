import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { LogoMarquee } from "@/components/LogoMarquee";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { HowItWorks } from "@/components/HowItWorks";
import { ServicesHub } from "@/components/ServicesHub";
import { EngineeringAssurance } from "@/components/EngineeringAssurance";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { ClosingCtaSection } from "@/components/ClosingCtaSection";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { FAQ_ITEMS } from "@/lib/faq";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHomeServiceCatalogJsonLd,
  buildWebPageAeoJsonLd,
} from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

const HOME_TITLE = "Techno Dorbit | Website & Software Development Company";
const HOME_DESC =
  "Techno Dorbit is a website development company in India building custom websites, Shopify & WordPress stores, CRM, ERP software, mobile apps and SEO.";

export default function HomePage() {
  usePageSeo(HOME_TITLE, HOME_DESC, { path: "/" });

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildFaqJsonLd(FAQ_ITEMS)} />
      <JsonLd data={buildHomeServiceCatalogJsonLd()} />
      <JsonLd
        data={buildWebPageAeoJsonLd({
          title: HOME_TITLE,
          description: HOME_DESC,
          path: "/",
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
        data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }])}
      />
      <Navbar />
      <HeroSection />
      <div className="relative z-10 overflow-x-clip bg-td-bg">
        <LogoMarquee />
        <FeatureShowcase />
        <HowItWorks />
        <ServicesHub />
        <EngineeringAssurance />
        <TestimonialsSection />
        <FaqSection />
      </div>
      <ClosingCtaSection />
      <SiteFooter />
    </main>
  );
}
