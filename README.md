# Bull Creek Pool Co. website

A conversion-focused Next.js website for an owner-led pool-care company serving Austin. The private prototype includes Home, Residential Care, Hospitality, Austin Service Area, About, Contact, Privacy, and Terms pages; a validated residential/hospitality lead form; transactional email templates; analytics hooks; launch safety gates; and responsive, accessibility, and search-release tests.

## Preview locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify the production build

```bash
npm run verify
```

This runs linting, TypeScript, unit tests, a production build, and desktop/mobile browser tests. Install the test browser once with `npx playwright install chromium` if needed.

Run only the read-only search release checks against an existing build with:

```bash
npm run test:seo
```

To check the deployed canonical origin, set `EXPECT_INDEXABLE=true` and `PLAYWRIGHT_BASE_URL=https://bullcreekpool.com`. This skips the local server and does not submit a lead form.

## Launch setup

Copy `.env.example` to `.env.local`, then configure:

- `SITE_URL` — the final HTTPS address
- `RESEND_API_KEY` — email delivery key
- `EMAIL_FROM` — verified sender on the business domain
- `LEAD_INBOX` — owner notification inbox
- `SITE_LIVE` — keep `false` until every launch item below is complete

Replace the centralized placeholders in `src/content/site.ts`:

- owner name
- phone display value plus clickable call and text values
- email display value and clickable email value
- business hours
- approved logo and founder portrait paths
- content owner and identity verification date

Before setting `SITE_LIVE=true`, also confirm the pricing, baseline-credit policy, service area, real founder photo, email delivery, privacy notice, and legal/commercial review. The production build intentionally fails if launch mode is enabled while placeholders or required email settings remain.

Use [the search release checklist](docs/seo/release-checklist.md) for the full code, platform, crawler, analytics, and rollback gate. Search Console, Bing Webmaster Tools, Google Business Profile, and production log checks require operator evidence and cannot be proven by the repository alone.

## Lead delivery

In preview mode, submissions validate and display a local success message without sending email. In live mode, the Server Action sends an internal lead notice and customer confirmation through Resend. It does not log lead contact details.

## Hosting

Deploy the `website` directory as the Vercel project root. Do not enable public indexing until the real business details, domain, and launch claims are approved.

The application uses `https://bullcreekpool.com` as its single canonical origin and permanently redirects the `www` hostname there. The hosting/CDN layer must enforce HTTP-to-HTTPS redirects and attach both hostnames to the production project; DNS and certificate setup remain external launch tasks.

Page metadata and the sitemap are governed by the typed registry in `src/content/site.ts`. Preview builds emit `noindex` metadata, block crawlers, and publish an empty sitemap. Live mode allows conventional search plus the separately governed `OAI-SearchBot` and `GPTBot` controls, but it cannot build until `getLaunchReadinessIssues()` returns an empty list.

## Search and AI-search measurement

The [measurement runbook](docs/seo/measurement-runbook.md) governs baselines, analytics event names, crawler verification, and the monthly AI prompt panel. Generate a blank 72-observation panel with:

```bash
npm run seo:prompt-panel -- --month 2026-09
```

The generated file is a measurement worksheet, not evidence of visibility. Fill it only from timestamped manual runs and keep rankings, citations, traffic, and leads as separate outcomes.

Use the [governed content roadmap](docs/seo/content-roadmap.md) for the month-by-month service, hospitality, guide, evidence, and future area-page release gates. Future URLs stay unpublished and outside the sitemap until those gates are met.
