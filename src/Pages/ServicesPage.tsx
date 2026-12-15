import { Navbar } from "@/components/Navbar";
import { ServicesPageShowcase } from "@/components/ServicesPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { buildBreadcrumbJsonLd, buildHomeServiceCatalogJsonLd } from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

export default function ServicesPage() {
  usePageSeo(
    "Web Design, Shopify, CRM & SEO Services | Techno Dorbit",
    "Explore 10 core digital services across India: custom websites, WordPress, Shopify stores, CRM & ERP software, mobile apps, SEO, branding & Meta Ads."
  );

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildHomeServiceCatalogJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <Navbar />
      <ServicesPageShowcase />
      <SiteFooter />
    </main>
  );
}
