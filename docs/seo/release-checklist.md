# Search release checklist

Release owner: __________  Date: __________  Production origin: __________

A checked item needs evidence, not an assumption. Attach command output, platform screenshots/exports, or a ticket/reference. Mark unavailable external evidence `pending` and do not represent it as verified.

> **Current P0 blocker (observed 2026-08-15):** `bullcreekpool.com` and `www.bullcreekpool.com` do not resolve in public DNS. Production crawl, redirect, Search Console, Bing, and live metadata checks remain `not verified` until DNS and hosting are configured and the checks below are rerun.

## Blocking launch gates

- [ ] Real owner name, phone, text number, email, hours, logo, and approved public claims have replaced every placeholder.
- [ ] Privacy notice and website terms are approved; email delivery succeeds end to end; no lead contact data reaches analytics or logs.
- [ ] `SITE_URL` is the final HTTPS origin and `SITE_LIVE=true` is set only in the approved production environment.
- [ ] HTTPS and the chosen hostname return the canonical site; HTTP and the secondary hostname use one permanent redirect with no chain.
- [ ] The production `robots.txt` allows `Googlebot`, `Bingbot`, `OAI-SearchBot`, and `GPTBot` and names the canonical sitemap.
- [ ] The pre-launch environment remains blocked from indexing. Preview/staging URLs are not used as canonicals.

## Automated repository and rendered checks

Run from `website/`:

```bash
npm run verify
```

For a read-only check of the deployed production origin:

```bash
PLAYWRIGHT_BASE_URL=https://bullcreekpool.com npm run test:seo
```

- [ ] Lint, types, unit tests, production build, desktop e2e, and mobile e2e pass.
- [ ] All registered pages return `200` and expose critical HTML server-side.
- [ ] Every indexable page has one unique title, description, H1, and self-canonical.
- [ ] Canonical and Open Graph URLs use the configured production origin, never a request host or query string.
- [ ] Preview `/sitemap.xml` exposes no public URLs; the live production sitemap contains exactly the canonical indexable registry URLs, with parseable, nonfuture modification dates.
- [ ] Thank-you and legal-draft pages are noindexed and absent from the sitemap.
- [ ] Structured data is parseable JSON, uses visible governed facts, and never exposes the hidden operating address.
- [ ] Important launch pages are reachable from the homepage within two ordinary links; sampled internal links are not broken.
- [ ] Existing form, keyboard, accessibility, mobile overflow, and navigation tests pass.

## Platform and observability proof

- [ ] The `bullcreekpool.com` Domain property is verified in Search Console; `/sitemap.xml` is submitted without parse errors.
- [ ] URL Inspection evidence is saved for each indexable launch URL, including Google-selected canonical when available.
- [ ] Bing Webmaster Tools is verified/imported; `/sitemap.xml` is submitted and launch URLs are sampled in URL Inspection.
- [ ] One hidden-address service-area Google Business Profile is verified with accurate service areas, categories, hours, phone, and website.
- [ ] Vercel Analytics records production page views and one test for every governed event name.
- [ ] Analytics payload inspection confirms that form PII and free text are absent.
- [ ] Server/CDN logs retain path, status, timestamp, user agent, and source IP; crawler verification status is recorded without treating a spoofable user agent as proof.
- [ ] The crawler policy owner and next-review date in `crawler-policy.csv` are current.

## Baseline and rollback record

- [ ] The KPI template contains the initial Search Console, Bing, GBP, analytics, referring-domain, lead, and commercial baselines—or explicitly says `not available`.
- [ ] The first AI prompt panel is scheduled only after crawl/index status is known; empty rows are not reported as zero visibility.
- [ ] Ranking, citation, traffic, and revenue outcomes are reported separately.
- [ ] Rollback owner and last known-good deployment are recorded.
- [ ] Release will be rolled back or indexing disabled if the change causes indexation loss, broken conversion, accessibility failure, misleading claims, privacy leakage, or hospitality/compliance risk.

## Sign-off

| Role | Name | Evidence/reference | Approved at |
|---|---|---|---|
| Founder/business facts |  |  |  |
| Developer/release |  |  |  |
| SEO/measurement |  |  |  |
| Legal/commercial claims, where required |  |  |  |
