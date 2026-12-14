import { Navbar } from "@/components/Navbar";
import { IndustriesPageShowcase } from "@/components/IndustriesPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

export default function IndustriesPage() {
  usePageSeo(
    "Industries We Serve in India | Retail, B2B, Healthcare, AgriTech & SaaS | Techno Dorbit",
    "Industry-specific custom websites, Shopify stores, WordPress portals, CRM, ERP software, mobile apps and SEO built for businesses across India and worldwide."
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
