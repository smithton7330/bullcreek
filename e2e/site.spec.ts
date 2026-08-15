import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  ["/", "Good water. Every week."],
  ["/residential-pool-care", "The weekly work, already handled."],
  ["/hospitality", "Quiet pool operations for guest-facing properties."],
  ["/service-areas/austin", "Austin pool service, qualified by route."],
  ["/about", "Pool care that doesn’t make you wonder."],
  ["/contact", "Let’s see if your pool fits the route."],
] as const;

for (const [path, heading] of routes) {
  test(`${path} renders without serious accessibility issues`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBe(false);

    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact ?? ""),
    );
    expect(serious).toEqual([]);
  });
}

test("mobile navigation opens and reaches Hospitality", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile navigation behavior");
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: "Hospitality" })
    .click();
  await expect(page).toHaveURL(/\/hospitality$/);
});

test("preview residential form validates and confirms", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("Jordan Lee");
  await page.getByLabel("Mobile phone").fill("512-555-0100");
  await page.getByLabel("Email address").fill("jordan@example.com");
  await page.getByLabel("Neighborhood or ZIP code").fill("78746");
  await page.getByLabel("Preferred start timing").fill("Within two weeks");
  await page.getByRole("checkbox", { name: /I agree to be contacted/ }).check();
  await page.getByRole("button", { name: "Request My Quote" }).click();
  await expect(page.getByRole("heading", { name: "Your request is in." })).toBeVisible();
});

test("invalid quote request moves focus to the error summary", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Request My Quote" }).click();
  const summary = page.locator(".form-error-summary");
  await expect(summary).toBeVisible();
  await expect(summary).toBeFocused();
  await expect(page.getByLabel("Full name")).toHaveAttribute("aria-invalid", "true");
  await expect
    .poll(async () => {
      const box = await summary.boundingBox();
      const viewport = page.viewportSize();
      return Boolean(
        box &&
          viewport &&
          box.y >= 0 &&
          box.y + box.height <= viewport.height,
      );
    })
    .toBe(true);
});
