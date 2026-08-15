# Search and AI-search measurement runbook

This runbook keeps crawl/index eligibility, search visibility, AI citations, referrals, and leads as separate outcomes. Do not set growth targets until the site has 30–60 days of reliable baseline data.

Current external status: both `bullcreekpool.com` and `www.bullcreekpool.com` failed public DNS resolution on 2026-08-15. Treat platform setup and live-site measurements below as pending—not zero—until the domain and production deployment resolve.

## 1. Establish the accounts and baseline

| System | One-time setup | Baseline evidence | Cadence |
|---|---|---|---|
| Google Search Console | Verify the `bullcreekpool.com` Domain property by DNS, submit `/sitemap.xml`, and inspect each launch URL | Property owner, sitemap status, Page Indexing export, URL Inspection result for each launch URL, Performance export | Weekly for the first 90 days; monthly afterward |
| Bing Webmaster Tools | Import the verified Search Console property or verify it directly, then submit `/sitemap.xml` | Verification status, sitemap status, URL Inspection sample, Search Performance export | Weekly for the first 90 days; monthly afterward |
| Google Business Profile | Verify the single service-area profile and keep the operating address hidden | Profile status, categories, service areas, calls, website clicks, searches, views, review count and distribution | Monthly |
| Vercel Web Analytics | Confirm production page views and the approved custom events below | Dashboard screenshot/export and one test event per event name | After launch and after tracking changes; monthly reporting |
| Server/CDN logs | Retain enough request fields to classify crawler user agent, path, status, timestamp, and source IP | A verified sample for each crawler in `crawler-policy.csv`, or `not observed` | Monthly |
| Lead outcome record | Assign every inquiry a source family, service type, qualification result, quote result, and closed value | Aggregated counts only; keep contact details outside analytics | Monthly |

Google recommends a Domain property when practical because it combines protocols and subdomains, and Search Console provides sitemap, indexing, performance, and URL Inspection reporting. Bing supports Search Console import as well as direct verification and sitemap submission. See the official [Search Console task guide](https://support.google.com/webmasters/answer/10351509), [Bing site verification guide](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b), and [Bing sitemap guide](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed).

Use [monthly-kpi-template.csv](templates/monthly-kpi-template.csv) for the first export. Enter `not available` rather than estimating a missing metric.

## 2. Analytics event contract

These browser events already exist and are the governed names. Renaming one breaks trend continuity.

| Event | Meaning | Allowed properties |
|---|---|---|
| `quote_cta_clicked` | A quote CTA was activated | None currently |
| `baseline_cta_clicked` | A baseline CTA was activated | None currently |
| `hospitality_cta_clicked` | A hospitality inquiry CTA was activated | None currently |
| `call_clicked` | A tracked call link was activated | None currently |
| `text_clicked` | A tracked text link was activated | None currently |
| `email_clicked` | A tracked email link was activated | None currently |
| `lead_submitted` | The lead action returned success | `kind`: `residential` or `hospitality` |

Never send names, phone numbers, email addresses, street addresses, free-text messages, access details, or other form values to analytics. Vercel documents custom-event support and warns against sending personal data in custom events; see [custom events](https://vercel.com/docs/analytics/custom-events) and [privacy controls](https://vercel.com/docs/analytics/privacy-policy).

Browser events measure intent, not qualified leads. Join aggregate monthly counts to the lead outcome record by landing page/source family; do not place contact information in analytics or a repository file.

## 3. Monthly AI prompt panel

Run the panel only after the public site is crawlable and the launch pages are indexed or their indexing status has been recorded. Generate a blank run sheet:

```bash
npm run seo:prompt-panel -- --month 2026-09
```

This creates `measurement/ai-prompt-panels/2026-09.csv` from [ai-prompt-library.json](ai-prompt-library.json): six query families, two paraphrases, three platforms, and two runs per prompt (72 planned observations). The generator refuses to overwrite an existing panel unless `--force` is supplied.

For each row:

1. Run the exact prompt in the recorded platform/interface and keep geography, account state, device state, model label, and timestamp.
2. Mark a run invalid only for a platform failure, blocked/empty response, wrong market, or material deviation from the recorded prompt. Do not invalidate an unfavorable answer.
3. Record every cited Bull Creek URL and citation order. Citation order is not a rank.
4. Score brand treatment and claim accuracy manually against current site facts. Link to the response archive rather than pasting long responses into the CSV.
5. Record whether the interface exposed a usable source click.

Report:

- Citation rate = valid runs citing `bullcreekpool.com` / all valid runs.
- Query-family coverage = families with at least one valid citation / six families.
- Claim accuracy = accurate brand-treatment observations / observations that mention Bull Creek.
- Click opportunity = valid runs exposing a usable Bull Creek link / all valid runs.

Segment these by platform and query family. Keep rankings, citations, referral visits, and leads in separate rows in the KPI file. Two repeated runs reduce anecdotal reporting; they do not eliminate stochastic variation or establish causality.

## 4. Crawler verification

The intended policy is recorded in [crawler-policy.csv](crawler-policy.csv). OpenAI documents `OAI-SearchBot` (search) and `GPTBot` (potential training use) as independent controls. A user-agent string can be spoofed, so use published IP ranges or the provider’s verification method before calling a log hit verified. See [OpenAI crawler controls](https://developers.openai.com/api/docs/bots), [Googlebot verification](https://developers.google.com/search/docs/crawling-indexing/googlebot), and [Bing crawler verification](https://www.bing.com/webmasters/help/help/which-crawlers-does-bing-use-8c184ec0).

For each governed crawler, record one of: `verified fetch`, `observed but unverified`, or `not observed`. Absence in a short log window is not a defect by itself. Recheck provider documentation on the policy’s `next_review` date and whenever crawler behavior changes.

## 5. Reporting and decisions

Every monthly report must show the earliest failing gate:

`discover → crawl → index/canonicalize → rank/retrieve → cite/represent → click → convert`

For each metric include baseline, current value, trend, source, owner, cadence, and limitation. Use the experiment template before claiming that a site change caused an outcome. Stop or roll back a treatment when it causes indexation loss, conversion decline beyond observed normal variance, accessibility failure, factual/compliance risk, or tracking corruption.
