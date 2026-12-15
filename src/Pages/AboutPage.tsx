import { Navbar } from "@/components/Navbar";
import { AboutPageShowcase } from "@/components/AboutPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

export default function AboutPage() {
  usePageSeo(
    "About Website & Software Agency India | Techno Dorbit",
    "Learn how Techno Dorbit helps startups and enterprises across India and globally build custom websites, Shopify stores, CRM & ERP software and SEO."
  );

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Navbar />
      <AboutPageShowcase />
      <SiteFooter />
    </main>
  );
}
