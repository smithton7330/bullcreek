import { describe, expect, it } from "vitest";
import { seoPageRegistry, seoPages, siteConfig } from "../src/content/site";
import {
  absoluteUrl,
  buildPageMetadata,
  getSeoPage,
  indexableSeoPages,
} from "../src/lib/seo";

const expectedIndexablePaths = [
  "/",
  "/residential-pool-care",
  "/hospitality",
  "/service-areas/austin",
  "/about",
  "/contact",
];

const expectedNoindexPaths = ["/privacy", "/terms", "/thank-you"];

describe("SEO page registry", () => {
  it("has one governed record for every launch route", () => {
    expect(Object.keys(seoPageRegistry)).toEqual([
      ...expectedIndexablePaths,
      ...expectedNoindexPaths,
    ]);
    expect(seoPages).toHaveLength(9);
    expect(indexableSeoPages.map((page) => page.canonicalPath)).toEqual(
      expectedIndexablePaths,
    );
  });

  it("keeps canonical paths, titles, and descriptions unique", () => {
    expect(new Set(seoPages.map((page) => page.canonicalPath)).size).toBe(seoPages.length);
    expect(new Set(seoPages.map((page) => page.title)).size).toBe(seoPages.length);
    expect(new Set(seoPages.map((page) => page.description)).size).toBe(seoPages.length);

    for (const page of seoPages) {
      expect(page.title.trim()).not.toBe("");
      expect(page.description.trim()).not.toBe("");
      expect(page.primaryEntity.trim()).not.toBe("");
      expect(page.primaryIntent.trim()).not.toBe("");
      expect(getSeoPage(page.canonicalPath)).toBe(page);
    }
  });

  it("uses stable, parseable governance dates and resolvable relations", () => {
    for (const page of seoPages) {
      expect(page.lastSubstantiveModification).toMatch(/^20\d{2}-\d{2}-\d{2}$/);
      expect(page.nextReviewDate).toMatch(/^20\d{2}-\d{2}-\d{2}$/);
      expect(Date.parse(page.lastSubstantiveModification)).toBeLessThanOrEqual(Date.now());
      expect(Date.parse(page.nextReviewDate)).toBeGreaterThanOrEqual(
        Date.parse(page.lastSubstantiveModification),
      );
      expect(page.owner.trim()).not.toBe("");
      expect(new Set(page.relatedPages).size).toBe(page.relatedPages.length);
      expect(page.relatedPages).not.toContain(page.canonicalPath);
      for (const relatedPath of page.relatedPages) {
        expect(seoPageRegistry[relatedPath]).toBeDefined();
      }
      for (const crumb of page.breadcrumbs ?? []) {
        if (crumb.path) expect(seoPageRegistry[crumb.path]).toBeDefined();
      }
    }
  });

  it("builds absolute metadata from the canonical production origin", () => {
    for (const page of seoPages) {
      const metadata = buildPageMetadata(page.canonicalPath);
      expect(absoluteUrl(page.canonicalPath)).toBe(
        new URL(page.canonicalPath, `${siteConfig.url}/`).toString(),
      );
      expect(metadata.alternates?.canonical).toBe(absoluteUrl(page.canonicalPath));
      expect(metadata.openGraph?.url).toBe(absoluteUrl(page.canonicalPath));
    }
  });
});
