import { useEffect } from "react";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export interface UsePageSeoOptions {
  path?: string;
  ogType?: "website" | "article";
  keywords?: readonly string[];
  publishedTime?: string;
  modifiedTime?: string;
  articleSection?: string;
}

function upsertMeta(
  attrName: "name" | "property",
  attrValue: string,
  content: string
) {
  let meta = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

export function usePageSeo(
  title: string,
  description?: string,
  pathOrOptions?: string | UsePageSeoOptions
) {
  const options: UsePageSeoOptions =
    typeof pathOrOptions === "string"
      ? { path: pathOrOptions }
      : (pathOrOptions ?? {});

  const {
    path,
    ogType = "website",
    keywords,
    publishedTime,
    modifiedTime,
    articleSection,
  } = options;

  const keywordsKey = keywords?.join(", ") ?? "";

  useEffect(() => {
    document.title = title;

    if (description) {
      upsertMeta("name", "description", description);
    }

    if (keywordsKey) {
      upsertMeta("name", "keywords", keywordsKey);
    }

    const rawPath = path ?? window.location.pathname;
    const normalizedPath =
      rawPath === "/" ? "/" : `/${rawPath.replace(/^\/+|\/+$/g, "")}`;
    const canonicalHref = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalHref);

    // Sync Open Graph metadata per route
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:locale", "en_IN");
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:url", canonicalHref);
    upsertMeta("property", "og:image", `${SITE_URL}/logo.png`);
    if (description) {
      upsertMeta("property", "og:description", description);
    }

    // Sync Twitter Card metadata per route
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:image", `${SITE_URL}/logo.png`);
    if (description) {
      upsertMeta("name", "twitter:description", description);
    }

    if (ogType === "article") {
      if (publishedTime) {
        upsertMeta("property", "article:published_time", publishedTime);
      }
      if (modifiedTime) {
        upsertMeta("property", "article:modified_time", modifiedTime);
      }
      if (articleSection) {
        upsertMeta("property", "article:section", articleSection);
      }
    }
  }, [
    title,
    description,
    path,
    ogType,
    keywordsKey,
    publishedTime,
    modifiedTime,
    articleSection,
  ]);
}
