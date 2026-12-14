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
import { buildFaqJsonLd, buildHomeServiceCatalogJsonLd } from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

export default function HomePage() {
  usePageSeo(
    "Website Development Company in India | Custom Web, Shopify, CRM, ERP & SEO | Techno Dorbit",
    "Best website development company in India offering custom website design, Shopify & WordPress stores, CRM & ERP software, mobile apps, SEO services and digital marketing pan-India."
  );

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildFaqJsonLd(FAQ_ITEMS)} />
      <JsonLd data={buildHomeServiceCatalogJsonLd()} />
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
