import type { Metadata } from "next";
import type { Viewport } from "next";
import "@fontsource/league-gothic";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/600.css";
import "@fontsource/source-sans-3/700.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { assertLaunchReady, seoPageRegistry, siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";
import { buildBusinessJsonLd } from "@/lib/structured-data";
import "./globals.css";

assertLaunchReady();

const homeMetadata = buildPageMetadata("/");

export const metadata: Metadata = {
  ...homeMetadata,
  metadataBase: new URL(siteConfig.url),
  title: {
    default: seoPageRegistry["/"].title,
    template: "%s | Bull Creek Pool Co.",
  },
  applicationName: siteConfig.name,
};

export const viewport: Viewport = {
  themeColor: "#17483d",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const contract = `
THESIS: Weekly pool care is made visible as a calibrated creek-gauge record; this surface refuses glossy resort photography and the generic service-card stack.
OWN-WORLD: Limestone paper, creek green, faded pool blue, and burnt clay form open field-report bands, calibrated rails, flat ink illustration, and near-square controls.
STORY: The visitor understands the weekly standard, sees the documented mechanism, checks route and price fit, then requests a quote or hospitality evaluation.
FIRST VIEWPORT: Quiet nav above a two-line sign-scale headline; a creek-to-pool cutaway and steady gauge cross the fold; copy and two actions sit left while a sample service record overlaps right.
FORM: Creek Gauge Field Station, grounded direction 7, seed b7fcac36.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md`;

  return (
    <html lang="en">
      <body>
        <template
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: `<!-- ${contract} -->` }}
        />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
        <JsonLd data={buildBusinessJsonLd()} id="business-json-ld" />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
