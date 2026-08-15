import type { Metadata } from "next";
import {
  seoPageRegistry,
  seoPages,
  siteConfig,
  type SeoPage,
  type SeoPagePath,
} from "@/content/site";

export { seoPages } from "@/content/site";

export const indexableSeoPages = seoPages.filter(
  (page) => page.indexStatus === "index",
);

export function absoluteUrl(path: string) {
  return new URL(path, `${siteConfig.url}/`).toString();
}

export function getSeoPage(path: SeoPagePath): SeoPage {
  return seoPageRegistry[path];
}

export function buildPageMetadata(
  path: SeoPagePath,
  options: { isLive?: boolean } = {},
): Metadata {
  const page = getSeoPage(path);
  const canonicalUrl = absoluteUrl(page.canonicalPath);
  const socialImageUrl = absoluteUrl(siteConfig.defaultSocialImage.src);
  const isIndexable =
    (options.isLive ?? siteConfig.isLive) && page.indexStatus === "index";

  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: isIndexable,
      follow: true,
      googleBot: {
        index: isIndexable,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: socialImageUrl,
          width: siteConfig.defaultSocialImage.width,
          height: siteConfig.defaultSocialImage.height,
          alt: siteConfig.defaultSocialImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [socialImageUrl],
    },
  };
}
