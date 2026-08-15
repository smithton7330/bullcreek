import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { absoluteUrl, indexableSeoPages } from "@/lib/seo";

export function buildSitemap(isLive = siteConfig.isLive): MetadataRoute.Sitemap {
  if (!isLive) return [];

  return indexableSeoPages.map((page) => ({
    url: absoluteUrl(page.canonicalPath),
    lastModified: page.lastSubstantiveModification,
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemap();
}
