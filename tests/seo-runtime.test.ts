import { describe, expect, it } from "vitest";
import { buildRobots } from "../src/app/robots";
import { buildSitemap } from "../src/app/sitemap";
import { seoPageRegistry, siteConfig } from "../src/content/site";
import { buildPageMetadata, indexableSeoPages } from "../src/lib/seo";

describe("search release modes", () => {
  it("keeps preview pages and discovery surfaces closed", () => {
    expect(buildPageMetadata("/", { isLive: false }).robots).toMatchObject({
      index: false,
      follow: true,
    });
    expect(buildRobots(false)).toEqual({
      rules: { userAgent: "*", disallow: "/" },
    });
    expect(buildSitemap(false)).toEqual([]);
  });

  it("opens only governed indexable pages in live mode", () => {
    expect(buildPageMetadata("/", { isLive: true }).robots).toMatchObject({
      index: true,
      follow: true,
    });
    expect(
      buildPageMetadata("/privacy", { isLive: true }).robots,
    ).toMatchObject({ index: false, follow: true });

    const liveSitemap = buildSitemap(true);
    expect(liveSitemap.map((entry) => entry.url)).toEqual(
      indexableSeoPages.map((page) =>
        new URL(page.canonicalPath, `${siteConfig.url}/`).toString(),
      ),
    );
    expect(liveSitemap).toHaveLength(6);
    expect(
      liveSitemap.some(
        (entry) => entry.url === `${siteConfig.url}${seoPageRegistry["/privacy"].canonicalPath}`,
      ),
    ).toBe(false);
  });

  it("explicitly allows conventional search, AI search, and training crawlers", () => {
    const liveRobots = buildRobots(true);
    expect(Array.isArray(liveRobots.rules)).toBe(true);
    const rules = Array.isArray(liveRobots.rules) ? liveRobots.rules : [];
    const decisions = new Map(
      rules.map((rule) => [String(rule.userAgent), rule.allow]),
    );

    for (const crawler of [
      "Googlebot",
      "Bingbot",
      "OAI-SearchBot",
      "GPTBot",
      "*",
    ]) {
      expect(decisions.get(crawler)).toBe("/");
    }
    expect(liveRobots.sitemap).toBe(`${siteConfig.url}/sitemap.xml`);
  });
});
