import { useEffect } from "react";
import { SITE_URL } from "@/lib/seo";

export function usePageSeo(title: string, description?: string, path?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }

    const rawPath = path ?? window.location.pathname;
    const normalizedPath =
      rawPath === "/" ? "/" : `/${rawPath.replace(/^\/+|\/+$/g, "")}`;
    const canonicalHref = `${SITE_URL}${normalizedPath}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalHref);
  }, [title, description, path]);
}
