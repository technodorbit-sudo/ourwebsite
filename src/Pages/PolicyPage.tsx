import { Navbar } from "@/components/Navbar";
import { PolicyPageShowcase } from "@/components/PolicyPageShowcase";
import { SiteFooter } from "@/components/SiteFooter";
import { POLICY_DOCUMENTS, type PolicySlug } from "@/lib/policies";
import { usePageSeo } from "@/lib/usePageSeo";

export default function PolicyPage({ slug }: { slug: PolicySlug }) {
  const policy = POLICY_DOCUMENTS[slug];
  usePageSeo(policy.seoTitle, policy.seoDescription);

  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <Navbar />
      <PolicyPageShowcase policy={policy} />
      <SiteFooter />
    </main>
  );
}
