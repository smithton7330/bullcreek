import type { MetadataRoute } from "next";
import { crawlerPolicy, siteConfig } from "@/content/site";

export function buildRobots(isLive = siteConfig.isLive): MetadataRoute.Robots {
  if (!isLive) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: [
      ...crawlerPolicy.rules.map((rule) => ({
        userAgent: rule.userAgent,
        allow: "/",
      })),
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}

export default function robots(): MetadataRoute.Robots {
  return buildRobots();
}
