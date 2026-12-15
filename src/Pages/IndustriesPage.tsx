import { Navbar } from "@/components/Navbar";
import { IndustriesPageShowcase } from "@/components/IndustriesPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

export default function IndustriesPage() {
  usePageSeo(
    "Industries We Serve Across India | Techno Dorbit",
    "Custom websites, Shopify stores, WordPress portals, CRM & ERP software for retail, B2B, healthcare, AgriTech & SaaS companies across India."
  );

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <Navbar />
      <IndustriesPageShowcase />
      <SiteFooter />
    </main>
  );
}
