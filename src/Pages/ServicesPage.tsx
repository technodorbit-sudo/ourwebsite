import { Navbar } from "@/components/Navbar";
import { ServicesPageShowcase } from "@/components/ServicesPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { buildBreadcrumbJsonLd, buildHomeServiceCatalogJsonLd } from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

export default function ServicesPage() {
  usePageSeo(
    "Web Development, Shopify, CRM, ERP & SEO Services in India | Techno Dorbit",
    "Full-service IT agency in India providing custom website development, WordPress, Shopify stores, CRM & ERP software, mobile apps, SEO, graphic design, digital marketing & animated videos."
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
