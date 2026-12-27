import { Navbar } from "@/components/Navbar";
import { PolicyPageShowcase } from "@/components/PolicyPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { POLICY_DOCUMENTS, type PolicySlug } from "@/lib/policies";
import { buildBreadcrumbJsonLd, buildWebPageAeoJsonLd } from "@/lib/seo";
import { usePageSeo } from "@/lib/usePageSeo";

export default function PolicyPage({ slug }: { slug: PolicySlug }) {
  const policy = POLICY_DOCUMENTS[slug];
  usePageSeo(policy.seoTitle, policy.seoDescription, { path: `/${policy.slug}` });

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd
        data={buildWebPageAeoJsonLd({
          title: policy.seoTitle,
          description: policy.seoDescription,
          path: `/${policy.slug}`,
          about: [policy.title, "Techno Dorbit Policies"],
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: policy.navLabel, path: `/${policy.slug}` },
        ])}
      />
      <Navbar />
      <PolicyPageShowcase policy={policy} />
      <SiteFooter />
    </main>
  );
}
