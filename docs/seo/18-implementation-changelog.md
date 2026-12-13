# ARKA organic growth release review · 13 December 2026

Local branch codex/organic-growth from main 14d5bea. No push, deployment, outreach, customer submissions or new price claims. The release needs editorial review and authorization.

## Implementation checklist

- [x] Confirm ARKA repository, templates, previous incident, live URLs and baseline build.
- [x] Sample the competitor shortlist, map buyer intent, capture technical and mobile baselines.
- [x] Extend existing page metadata, entity markup, service and case templates, contact flow and guide catalog.
- [x] Build a project pricing guide and an ungated estimator with numerical rates disabled.
- [x] Add contextual links, service preselection, bounded request throttling and measurement.
- [x] Run production-mode validation, failure simulations, browser tests and mobile comparison.
- [ ] Owner review of copy, capabilities, privacy and release. Verify the new production deployment only after authorization.

## Status matrix

| Status | Evidence and scope |
|---|---|
| VERIFIED | [31 live pages](research/live-inventory.csv), [24 redirect and crawler simulations](research/live-redirects.csv), [33 local pages](12-internal-linking-report.md), 19 unit and 7 browser tests, lint, typecheck, production build, HTML audit, [performance comparison](14-performance-report.md). |
| IMPLEMENTED | Local /pricing and /tools/project-cost-estimator, registry, JSON-LD, article publication states, buyer content, estimator-to-enquiry handoff, analytics events and build validation. |
| PROPOSED | [409 candidate queries](04-master-keyword-research.csv), [preferred destinations](06-keyword-to-page-mapping.csv), [24 briefs](11-editorial-calendar.md), [buyer worksheets](research/buyer-worksheets.md), [14 authority prospects](16-backlink-opportunities.csv). |
| BLOCKED | No Search Console or GA4 reports, keyword-level measurements or field vitals. No independent ranking or demand confirmations. Bacancy direct HTTP 403 and Radixweb limited body. Current Vercel active firewall API returned 404. |
| NOT TESTED | Deployment of this version, end-to-end third-party delivery, GTM/GA4 receipt, authenticated Google requests, live managed WAF behavior for actual Google traffic and competitor device rendering. |
| REQUIRES OWNER APPROVAL | Numeric rates, production release, additional service or regional promises, new case material, company profiles, editorial publication and outreach. |

## Findings and changes

[Competitor research](01-competitor-intelligence.md) covered twenty names and 75 directly sampled HTML responses from nineteen domains. Eighteen full signal groups, one partial and one unavailable. [Source notes](research-sources.md) distinguish observations from editorial judgement. [Market gaps](05-keyword-gap-analysis.md) prioritize scoping and evidence ahead of additional city URLs. The prior restrictive configuration was already corrected. The historical Google cache state remains unknown.

All existing URLs remain. The homepage links to pricing and preloads its measured LCP asset. The eight service pages now connect to pricing, the planner and the contact route. Web applications, automation and e-commerce have additional buyer answers. The portfolio hub compares two Hyderabad projects and all four existing cases link to the planner. Eleven articles and the blog hub have commercial next steps. Contact, privacy, navigation and entity references changed across the shared templates. No new founder or overseas presence claims. [Full route plan](09-information-architecture.md).

## Verification record

- npm run build succeeded before and after. The final Next output had 38 generated entries including framework and machine routes. The public sitemap contained 33 HTML URLs. npm run seo:validate passed. [Machine report](research/graph.json) has zero errors, all pages within two clicks and eleven editorial warnings. Eight relate to snippets, three to pages with no commercial link inside main. The contact page already contains the enquiry form and the two legal pages need no sales pitch.
- npm run lint and npm run typecheck completed cleanly. npm test passed 19 of 19, including synthetic rates and throttling. Seven of seven Chrome tests passed after correcting preselection during client navigation and the estimator control locator. Browser tests include mocked failure/retry, accessibility, mobile keyboard operation, JavaScript-disabled links, contact intent, site-wide metadata and image checks and true 404s.
- A separate temporary copy of the built HTML passed as a control. Seven isolated changes each failed the gate as intended. They were a site-wide disallow, a missing sitemap URL, noindex, a second title, invalid JSON-LD, a broken link and a canonical on another domain. Production was untouched.
- See [public validation](19-production-validation.md), [owner steps](20-pending-owner-actions.md) and [the next 90 days](21-90-day-roadmap.md). Highest priorities are reviewing the candidate, approving a scope-only launch, verifying accepted enquiry events and obtaining country-level query data before commissioning new pages.

## File inventory

### Modified

- `package-lock.json`
- `package.json`
- `src/app/api/enquiries/route.ts`
- `src/app/blog/[slug]/page.tsx`
- `src/app/blog/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/privacy/page.tsx`
- `src/app/services/[slug]/page.tsx`
- `src/app/sitemap.ts`
- `src/app/work/[slug]/page.tsx`
- `src/app/work/page.tsx`
- `src/components/common/InnerPage.tsx`
- `src/components/discovery/ProjectDiscovery.tsx`
- `src/components/layout/Footer.tsx`
- `src/data/blog/catalog.ts`
- `src/data/service-buyers.ts`
- `src/lib/analytics.ts`
- `tests/browser.mjs`

### Created

- `docs/seo/01-competitor-intelligence.md`
- `docs/seo/02-competitor-page-analysis.csv`
- `docs/seo/03-competitor-strategy-matrix.csv`
- `docs/seo/04-master-keyword-research.csv`
- `docs/seo/05-keyword-gap-analysis.md`
- `docs/seo/06-keyword-to-page-mapping.csv`
- `docs/seo/07-existing-website-audit.md`
- `docs/seo/08-technical-seo-strategy.md`
- `docs/seo/09-information-architecture.md`
- `docs/seo/10-content-cluster-strategy.md`
- `docs/seo/11-editorial-calendar.md`
- `docs/seo/12-internal-linking-report.md`
- `docs/seo/13-structured-data-report.md`
- `docs/seo/14-performance-report.md`
- `docs/seo/15-conversion-strategy.md`
- `docs/seo/16-backlink-opportunities.csv`
- `docs/seo/17-ai-search-readiness.md`
- `docs/seo/18-implementation-changelog.md`
- `docs/seo/19-production-validation.md`
- `docs/seo/20-pending-owner-actions.md`
- `docs/seo/21-90-day-roadmap.md`
- `docs/seo/research-sources.md`
- `docs/seo/research/buyer-worksheets.md`
- `docs/seo/research/graph.json`
- `docs/seo/research/live-inventory.csv`
- `docs/seo/research/live-redirects.csv`
- `docs/seo/research/performance.csv`
- `docs/seo/research/requests.csv`
- `docs/seo/research/responsive-signals.csv`
- `scripts/seo-audit.mjs`
- `src/app/contact/ContactBrief.tsx`
- `src/app/pricing/page.tsx`
- `src/app/tools/project-cost-estimator/Estimator.tsx`
- `src/app/tools/project-cost-estimator/estimate.css`
- `src/app/tools/project-cost-estimator/page.tsx`
- `src/components/common/RouteMetrics.tsx`
- `src/features/project-discovery/estimate.ts`
- `src/features/project-discovery/limit.ts`
- `src/lib/seo/routes.ts`
- `src/lib/seo/schema.ts`
- `tests/estimate.test.ts`
