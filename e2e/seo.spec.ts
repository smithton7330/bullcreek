import { expect, test, type Page } from "@playwright/test";

const indexableRoutes = [
  ["/", "Good water. Every week."],
  ["/residential-pool-care", "The weekly work, already handled."],
  ["/hospitality", "Quiet pool operations for guest-facing properties."],
  ["/service-areas/austin", "Austin pool service, qualified by route."],
  ["/about", "Pool care that doesn’t make you wonder."],
  ["/contact", "Let’s see if your pool fits the route."],
] as const;

const nonIndexableRoutes = ["/thank-you", "/privacy", "/terms"] as const;
const expectPublicIndexing =
  process.env.EXPECT_INDEXABLE === "true" || process.env.SITE_LIVE === "true";

function robotsTokens(content: string | null) {
  return (content ?? "")
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(Boolean);
}

function parseRobotsRules(source: string) {
  const rules = new Map<string, { allow: string[]; disallow: string[] }>();
  let agents: string[] = [];
  let hasDirective = false;

  for (const rawLine of source.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) {
      if (hasDirective) {
        agents = [];
        hasDirective = false;
      }
      continue;
    }

    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const field = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();

    if (field === "user-agent") {
      if (hasDirective) {
        agents = [];
        hasDirective = false;
      }
      agents.push(value.toLowerCase());
      continue;
    }

    if (field !== "allow" && field !== "disallow") continue;
    hasDirective = true;
    for (const agent of agents) {
      const directives = rules.get(agent) ?? { allow: [], disallow: [] };
      directives[field].push(value);
      rules.set(agent, directives);
    }
  }
  return rules;
}

function nestedValues(value: unknown): unknown[] {
  if (Array.isArray(value)) return value.flatMap((item) => [item, ...nestedValues(item)]);
  if (value && typeof value === "object") {
    return Object.values(value).flatMap((item) => [item, ...nestedValues(item)]);
  }
  return [];
}

async function internalPaths(page: Page) {
  return page.locator("a[href]").evaluateAll((anchors) => {
    const currentOrigin = window.location.origin;
    return Array.from(
      new Set(
        anchors.flatMap((anchor) => {
          const href = anchor.getAttribute("href");
          if (!href || href.startsWith("#")) return [];
          const url = new URL(href, window.location.href);
          if (url.origin !== currentOrigin || !["http:", "https:"].includes(url.protocol)) {
            return [];
          }
          const normalizedPath = url.pathname === "/" ? "/" : url.pathname.replace(/\/$/, "");
          return [normalizedPath];
        }),
      ),
    );
  });
}

for (const [path, heading] of indexableRoutes) {
  test(`${path} exposes release-ready search metadata`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(await response?.text()).toMatch(/<h1(?:\s|>)/i);

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();

    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    const canonicalLocator = page.locator('link[rel="canonical"]');
    await expect(canonicalLocator).toHaveCount(1);
    const canonicalValue = await canonicalLocator.getAttribute("href");

    expect(title.trim().length).toBeGreaterThan(0);
    expect(description?.trim().length).toBeGreaterThan(0);
    expect(canonicalValue).toBeTruthy();

    const canonical = new URL(canonicalValue!);
    expect(canonical.pathname).toBe(path);
    expect(canonical.search).toBe("");
    expect(canonical.hash).toBe("");

    if (process.env.PLAYWRIGHT_BASE_URL && expectPublicIndexing) {
      expect(canonical.origin).toBe(new URL(process.env.PLAYWRIGHT_BASE_URL).origin);
    }

    const openGraphUrlValue = await page
      .locator('meta[property="og:url"]')
      .getAttribute("content");
    expect(openGraphUrlValue).toBeTruthy();
    const openGraphUrl = new URL(openGraphUrlValue!);
    expect(openGraphUrl.origin).toBe(canonical.origin);
    expect(openGraphUrl.pathname).toBe(canonical.pathname);
    expect(openGraphUrl.search).toBe(canonical.search);
    expect(openGraphUrl.hash).toBe(canonical.hash);
    const openGraphImage = await page
      .locator('meta[property="og:image"]')
      .first()
      .getAttribute("content");
    expect(openGraphImage).toMatch(/^https?:\/\//);

    const tokens = robotsTokens(
      await page.locator('meta[name="robots"]').getAttribute("content"),
    );
    if (expectPublicIndexing) {
      expect(tokens).not.toContain("noindex");
    } else {
      expect(tokens).toContain("noindex");
    }

    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.length).toBeGreaterThan(0);
    for (const source of jsonLd) {
      const data = JSON.parse(source) as unknown;
      const values = [data, ...nestedValues(data)];
      expect(values).not.toContain("Review");
      expect(values).not.toContain("AggregateRating");
      expect(source).not.toMatch(/"streetAddress"\s*:/i);
    }
  });
}

test("indexable titles and descriptions are unique", async ({ page, isMobile }) => {
  test.skip(isMobile, "Metadata is viewport invariant.");
  const titles: string[] = [];
  const descriptions: string[] = [];

  for (const [path] of indexableRoutes) {
    await page.goto(path);
    titles.push(await page.title());
    descriptions.push(
      (await page.locator('meta[name="description"]').getAttribute("content")) ?? "",
    );
  }

  expect(new Set(titles).size).toBe(indexableRoutes.length);
  expect(new Set(descriptions).size).toBe(indexableRoutes.length);
});

test("utility and legal routes are noindexed", async ({ page, isMobile }) => {
  test.skip(isMobile, "Metadata is viewport invariant.");

  for (const path of nonIndexableRoutes) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    const tokens = robotsTokens(
      await page.locator('meta[name="robots"]').getAttribute("content"),
    );
    expect(tokens).toContain("noindex");
    if (expectPublicIndexing) expect(tokens).toContain("follow");
  }
});

test("sitemap contains only canonical indexable URLs with stable dates", async ({
  request,
  isMobile,
}) => {
  test.skip(isMobile, "The sitemap is viewport invariant.");
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const xml = await response.text();
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const lastModified = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(
    (match) => match[1],
  );

  if (!expectPublicIndexing) {
    expect(locations).toEqual([]);
    expect(lastModified).toEqual([]);
    return;
  }

  expect(locations).toHaveLength(indexableRoutes.length);
  expect(new Set(locations).size).toBe(locations.length);
  expect(new Set(locations.map((location) => new URL(location).pathname))).toEqual(
    new Set(indexableRoutes.map(([path]) => path)),
  );
  expect(lastModified).toHaveLength(locations.length);
  for (const value of lastModified) {
    const timestamp = Date.parse(value);
    expect(Number.isNaN(timestamp)).toBe(false);
    expect(timestamp).toBeLessThanOrEqual(Date.now() + 24 * 60 * 60 * 1000);
  }

  for (const path of nonIndexableRoutes) {
    expect(locations.some((location) => new URL(location).pathname === path)).toBe(false);
  }
});

test("crawler policy matches the launch state", async ({ request, isMobile }) => {
  test.skip(isMobile, "The crawler policy is viewport invariant.");
  const response = await request.get("/robots.txt");
  expect(response.status()).toBe(200);
  const robots = await response.text();
  const rules = parseRobotsRules(robots);

  if (expectPublicIndexing) {
    expect(robots).toMatch(/^Sitemap:\s*https?:\/\//im);
    for (const crawler of ["Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot"]) {
      const directives = rules.get(crawler.toLowerCase());
      expect(directives?.allow, `${crawler} must be explicitly allowed`).toContain("/");
      expect(directives?.disallow ?? []).not.toContain("/");
    }
  } else {
    expect(rules.get("*")?.disallow).toContain("/");
  }
});

test("launch pages are within two links of the homepage and internal links resolve", async ({
  page,
  request,
  isMobile,
}) => {
  test.skip(isMobile, "The crawl graph is viewport invariant.");
  const graph = new Map<string, string[]>();
  const allLinks = new Set<string>();

  for (const [path] of indexableRoutes) {
    await page.goto(path);
    const links = await internalPaths(page);
    graph.set(path, links);
    links.forEach((link) => allLinks.add(link));
  }

  const depth = new Map([["/", 0]]);
  const queue = ["/"];
  while (queue.length > 0) {
    const current = queue.shift()!;
    const currentDepth = depth.get(current)!;
    for (const target of graph.get(current) ?? []) {
      if (!depth.has(target) && graph.has(target)) {
        depth.set(target, currentDepth + 1);
        queue.push(target);
      }
    }
  }

  for (const [path] of indexableRoutes) {
    expect(depth.get(path), `${path} is orphaned or deeper than two links`).toBeLessThanOrEqual(2);
  }

  for (const path of allLinks) {
    const response = await request.get(path);
    expect(response.status(), `Broken internal link: ${path}`).toBeLessThan(400);
  }
});
