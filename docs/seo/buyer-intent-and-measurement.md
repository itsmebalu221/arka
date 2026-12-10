# ARKA Technospace buyer SEO and lead measurement

Baseline checked 10 December 2026 on commit `1df3b4a`. The verified checkout is `itsmebalu221/arka`. It uses the Next.js App Router, static public routes, typed service, project and blog data, Google Tag Manager container `GTM-PQKR78C2`, and a server-side Formspree enquiry endpoint. Vercel deploys production from `main`. This implementation is reviewed on a feature branch and a production-like local build.

## Technical baseline

The live apex robots file allowed crawling and advertised the direct XML sitemap. All 30 baseline sitemap URLs returned HTTP 200 with canonical apex URLs, indexable HTML and matching social metadata. The `www` homepage redirected to the apex, and the XML referenced the apex only. A public search sample did not independently confirm the previously reported Google appearances for the homepage and India cost guide. Search Console indexing, Keyword Planner volume, and GA4 reporting were unavailable for this review.

The three buyer pages, three expanded case studies, and the new event guide use the existing static architecture. The updated sitemap contains 31 URLs. The browser suite checks that production crawling is allowed, that sitemap routes return without redirects, that canonical and indexability data agree, and that missing routes return 404. The priority pages expose their consultation links, case references and answer sections in HTML.

## Mobile performance

Three cold Chromium runs per page used an emulated Pixel 7, three-times CPU slowdown, 65 ms simulated latency and about 4 Mbps download. Tag Manager was stubbed for repeatability. The baseline was the live production site and the comparison was a local production build, so the timings include different hosting and are directional lab observations.

| URL | Median LCP, live to preview | Median long-task time, live to preview | CLS |
| --- | ---: | ---: | ---: |
| `/` | 1.36 s → 1.19 s | 704 ms → 618 ms | 0 in both |
| `/services/web-application-development` | 0.93 s → 0.73 s | 242 ms → 175 ms | 0 in both |
| `/blog/web-application-development-guide` | 1.21 s → 0.81 s | 369 ms → 155 ms | 0 in both |

The homepage had the most long-task time in the baseline. Its stardust texture was generated once in a client canvas, then animated by CSS. A 17 KB lossless WebP derived from the actual canvas render replaces its client drawing code. The visual uses the existing CSS position, motion and mask. The canvas count fell from one to zero, and median transferred first-party JavaScript in the lab fell from about 157 to 154 KiB on the homepage. The browser selected a different LCP element after replacement. Field Core Web Vitals and INP were not measured.

## Buyer intent by page

| URL | Primary buyer intent | Candidate query |
| --- | --- | --- |
| `/services/web-application-development` | Hire a team to scope and build custom browser-based software | custom web application development services |
| `/services/website-development` | Commission or redesign a business website | business website development services |
| `/services/ai-automation` | Hire a team to automate a business workflow or pilot an AI-assisted process | business workflow automation services |
| `/blog/web-application-development-guide` | Understand and specify an MVP or first release | web application MVP scoping |
| `/blog/event-ticketing-requirements` | Plan ticket inventory, seat allocation, payments and staff support | event ticketing and seat booking requirements |

All phrases are intent candidates. Search Console query evidence and Keyword Planner volume have not been validated. A dedicated event ticketing service page remains a separate option. The TEDxHITAM and Elysian HITAM projects substantiate capability and a distinct organizer need. Confirm that ARKA currently takes these projects, and agree on launch support and post-event operation, before publishing a standalone service offer.

## Regional candidates

| Candidate | Search result observations | Publication requirement |
| --- | --- | --- |
| US startup MVP development | Provider results emphasize a clearly bounded first release, engineering ownership and source-code handover. The general web application service and MVP guide answer those discovery needs. [Example result](https://upcode.com/mvp-development-agency) | Confirm which US time zones ARKA can support, contracting and billing arrangements, delivery cadence and a relevant public example. |
| Dubai workflow automation | Provider results focus on approval flows, CRM and document intake, system integration and human review. The AI automation service explains those requirements in a general service context. [Example result](https://waggle.ae/services/ai-workflow-automation) | Confirm Gulf working-hour overlap, delivery arrangements, any data-location requirements and suitable proof. |

Use Search Console’s Performance report to compare these queries by page and country over the last 90 days. Validate related terms separately in Keyword Planner with United States and United Arab Emirates targeting. The sample above indicates competitor positioning. It provides no demand estimates for ARKA. Create a regional page when the actual offer differs in ways a buyer needs to know. Add reciprocal `hreflang` only when equivalent localized versions exist. [Google’s localized-version guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)

## Project credit opportunities for review

| Client or organizer surface | Suggested credit | Destination |
| --- | --- | --- |
| Elysian 2026 festival homepage or registration credits | “Multi-event registration backend and payment integration by ARKA Technospace.” | [Elysian case study](https://arkaonline.live/work/elysian-hitam) · [Festival homepage](https://elysianhitam.com/) |
| HITAM’s TEDxHITAM organizer recap or the official event website when its public credits can be verified | “Event website and attendee seat booking developed by ARKA Technospace.” | [TEDxHITAM case study](https://arkaonline.live/work/tedx-hitam) · [HITAM recap](https://www.linkedin.com/posts/hitamhyderabad_ted-tedx-hitam-activity-7377346866000211968-BDgQ) |
| Rraynex company website footer or project acknowledgments | “Website development and SEO by ARKA Technospace.” | [Rraynex case study](https://arkaonline.live/work/rraynex) · [Company homepage](https://rraynex.com/) |

Credits are proposed for owner review. No outreach was sent. Published case-study claims use the stated project scope and available public material. The existing site preview images remain in place. Founder and team identities, new screenshot approvals, outcome metrics and organization-owned profile URLs still need verification. Add confirmed organization profiles using the existing `ARKA_LINKEDIN_URL`, `ARKA_INSTAGRAM_URL`, and `ARKA_GITHUB_URL` configuration so the homepage can publish them as `sameAs`.

## Tag Manager and GA4 verification

| Website event | When it queues | Fields | Owner setup |
| --- | --- | --- | --- |
| `arka_enquiry_success` | After the enquiry endpoint confirms acceptance | `form_location` of `home` or `contact` | Add a GTM Custom Event trigger and send GA4’s `generate_lead` event. Mark the GA4 event as a key event. |
| `arka_whatsapp_click` | On the contact page or footer WhatsApp link | `link_location` of `contact` or `footer` | Send a separate GA4 event for contact intent and keep it separate from accepted enquiries. |

Use GTM Preview and GA4 DebugView on the production hostname after release. Verify a single successful enquiry through the live funnel, verify a WhatsApp click produces only the contact-intent event, and exclude validation failures, retries that fail, and automatic form-start events from accepted enquiry totals. Publish GTM changes only after that check. The site sends only an event name and location label in these custom events. GA4 supplies acquisition, landing page and country dimensions.

Report `generate_lead` key events by landing page, filtered to **Organic Search**, and compare **United States** and **United Arab Emirates** using **Country**. Compare that report with Search Console country and landing-page data. Separately review accepted enquiries against project fit, timeline and buying readiness in the inbox or CRM. A successful submission measures an enquiry. Sales review determines whether it qualifies. [GA4 recommended lead event](https://developers.google.com/analytics/devguides/collection/ga4/reference/events#generate_lead) · [GA4 landing-page report](https://support.google.com/analytics/answer/12931766)

After production authorization and release, inspect the apex homepage and three priority services in Search Console. Compare each indexed result with its live test. Submit `https://arkaonline.live/sitemap.xml`. If a robots warning recurs, retain the exact inspected URL, crawl timestamp, crawler, and robots fetch details before comparing with Vercel logs. Crawl eligibility can be verified separately from Google’s indexing decision.
