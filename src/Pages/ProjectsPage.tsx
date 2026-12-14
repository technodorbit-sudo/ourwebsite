import { Navbar } from "@/components/Navbar";
import { ProjectsPageShowcase } from "@/components/ProjectsPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import {
  buildBreadcrumbJsonLd,
  buildProjectsCollectionJsonLd,
} from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

export default function ProjectsPage() {
  usePageSeo(
    "Portfolio | Websites, Custom CRM, Brochures & Brand Design in India | Techno Dorbit",
    "Explore real websites, eCommerce stores, enterprise CRM platforms, interactive 3D brochures and custom brand logo identities engineered by Techno Dorbit for Indian and global clients."
  );

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildProjectsCollectionJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <Navbar />
      <ProjectsPageShowcase />
      <SiteFooter />
    </main>
  );
}
