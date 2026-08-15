import { siteConfig, type SeoPagePath } from "@/content/site";
import { absoluteUrl, getSeoPage } from "@/lib/seo";

export type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

export type JsonLdNode = { [key: string]: JsonLdValue };

function isResolvedValue(value: string) {
  return Boolean(value) && !value.startsWith("[");
}

function austinAreaServed(): JsonLdNode {
  return {
    "@type": "City",
    name: siteConfig.serviceArea.city,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.serviceArea.city,
      addressRegion: siteConfig.serviceArea.regionCode,
      addressCountry: siteConfig.serviceArea.countryCode,
    },
  };
}

export function buildBusinessJsonLd(): JsonLdNode {
  const business: JsonLdNode = {
    "@context": "https://schema.org",
    "@id": `${siteConfig.url}/#business`,
    "@type": ["Organization", "HomeAndConstructionBusiness"],
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    image: absoluteUrl(siteConfig.defaultSocialImage.src),
    areaServed: austinAreaServed(),
  };

  if (isResolvedValue(siteConfig.contact.phoneDisplay)) {
    business.telephone = siteConfig.contact.phoneDisplay;
  }

  if (isResolvedValue(siteConfig.contact.emailDisplay)) {
    business.email = siteConfig.contact.emailDisplay;
  }

  if (isResolvedValue(siteConfig.contact.businessHours)) {
    business.openingHours = siteConfig.contact.businessHours;
  }

  if (siteConfig.logo.src) {
    business.logo = absoluteUrl(siteConfig.logo.src);
  }

  if (siteConfig.socialProfileUrls.length > 0) {
    business.sameAs = [...siteConfig.socialProfileUrls];
  }

  return business;
}

export function buildServiceJsonLd(path: SeoPagePath): JsonLdNode | null {
  const page = getSeoPage(path);
  if (page.structuredDataType !== "Service") return null;

  const serviceId = page.canonicalPath === "/"
    ? "home"
    : page.canonicalPath.slice(1).replaceAll("/", "-");

  return {
    "@context": "https://schema.org",
    "@id": `${absoluteUrl(page.canonicalPath)}#service-${serviceId}`,
    "@type": "Service",
    name: page.primaryEntity,
    serviceType: page.primaryIntent,
    description: page.description,
    url: absoluteUrl(page.canonicalPath),
    provider: {
      "@id": `${siteConfig.url}/#business`,
    },
    areaServed: austinAreaServed(),
  };
}

export function buildBreadcrumbJsonLd(path: SeoPagePath): JsonLdNode | null {
  const page = getSeoPage(path);
  if (!page.breadcrumbs || page.breadcrumbs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: page.breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.path ?? page.canonicalPath),
    })),
  };
}

export function serializeJsonLd(data: JsonLdNode) {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}
