# ARKA sitemap and technical indexing verification

Investigated on 9 December 2026 after Search Console reported a sitemap detection or fetch problem. The [robots incident report](./robots-incident-2026-12-09.md) records the earlier production crawl block, its fix and the Vercel evidence for the 15:15 IST inspection.

## What the sitemap investigation found

| URL | Observed production response |
| --- | --- |
| [Apex sitemap](https://arkaonline.live/sitemap.xml) | Direct HTTP 200, `application/xml`, valid sitemap namespace and 30 distinct apex HTTPS URLs. |
| [www sitemap](https://www.arkaonline.live/sitemap.xml) | HTTP 308 to the apex sitemap. |
| [HTTP apex sitemap](http://arkaonline.live/sitemap.xml) | HTTP 308 to HTTPS. |
| [HTTP www sitemap](http://www.arkaonline.live/sitemap.xml) | Upgrades to HTTPS and redirects to the apex sitemap. |
| [Apex sitemap index](https://arkaonline.live/sitemap_index.xml) | HTTP 404. The site has one sitemap. |
| [Apex robots file](https://arkaonline.live/robots.txt) | Direct HTTP 200, `text/plain`, `Allow: /` and the apex sitemap declaration. |

Fifteen sitemap probes covered the four public host and protocol variants plus the Vercel project alias, using ordinary browser, Googlebot Smartphone, and Google Inspection Tool user-agent strings. They reached the same XML bytes. These were simulated requests from the audit machine. The XML listed ten article modification dates, each matching the recorded review date. All 30 entries returned HTTP 200 at their listed URLs.

Vercel’s CDN logs from 14:40:38 to 15:35:38 IST recorded 112 requests to the robots and sitemap paths. Every recorded firewall action was `allow`. Apex sitemap responses included HTTP 200, 304 for conditional requests and 308 before the hostname cutover. The only sitemap requests labeled with a Google crawler user agent matched earlier simulated probes. No verified Google sitemap request was identified. The record does not show which URL was submitted in Search Console or the reason Google displayed for its fetch failure.

The original robots block came from an older deployment treating its unset `SITE_URL` as a private build. It returned `Disallow: /` and advertised the placeholder sitemap. The production restriction was fixed before this investigation. Google may reuse its older robots response, but its latest snapshot and the exact sitemap failure are unconfirmed. [Crawler fix](https://github.com/itsmebalu221/arka/commit/9de990023c6cec716f55e015917cea35e150149a) · [Google’s robots caching guidance](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec#caching)

## Site and deployment changes

| Scope | Change |
| --- | --- |
| `src/app/page.tsx` | Added homepage `WebSite` structured data for the real site name, canonical URL and existing publisher. [Google’s site name guidance](https://developers.google.com/search/docs/appearance/site-names) |
| `tests/browser.mjs` | Added checks for direct HTTP 200 robots and sitemap responses, correct MIME types, XML sitemap namespace, direct listed URLs, absence of blocking production response headers and a canonical `WebSite` node on the homepage. |
| Vercel domain configuration | Added a permanent redirect from the duplicate public `arka-chi-tan.vercel.app` alias to the apex. This alias was returning duplicate pages and XML. The redirect preserves paths and query strings. |

The existing robots and sitemap routes needed no change. The project has no application middleware, proxy, `vercel.json`, alternate robots file or rewrite affecting either endpoint. Public pages require no cookies or sign-in. Vercel Deployment Protection still protects generated deployment URLs, and the previous Firewall audit found no active custom ruleset or relevant denial. This release adds no crawler exception. [Earlier Vercel and firewall evidence](./robots-incident-2026-12-09.md)

## Production and content verification

The 30 sitemap URLs include the homepage, contact and company pages, eight service pages, four project case studies, ten articles, the blog index and legal pages. All served distinct titles and descriptions, a self-referencing apex canonical, one H1, Open Graph metadata and initial HTML. Internal navigation, fragments and image loading passed the public browser check. The blog topic links point to sections on the existing index, and article links work without JavaScript.

The added `WebSite` node complements the existing `Organization`, `Service`, `BreadcrumbList` and `BlogPosting` data. A slash after the blog index redirects to the same URL without the slash. Tracking queries resolve with the clean page canonical. Service and case-study pages identify their individual scope, and the two legal pages are supporting pages. Technical eligibility checks do not determine Google’s quality or indexing decisions.

All 30 pages rendered distinct content in mobile Chromium with JavaScript disabled. The audit found no orphan pages, heading skips, missing image alt attributes, or horizontal overflow. A separate mobile lab pass with analytics stubbed measured LCP of 1.64 s on the homepage, 0.90 s on the website service page and 0.79 s on the website cost article. CLS was zero and automated axe checks passed on all three. These are lab observations. Field Core Web Vitals and INP were not measured.

## Remaining Search Console checks

1. In **Sitemaps**, confirm the selected property is the `arkaonline.live` Domain property or the exact `https://arkaonline.live/` URL-prefix property. Submit [https://arkaonline.live/sitemap.xml](https://arkaonline.live/sitemap.xml) there. A sitemap entry under a different property will have its own reporting history. [Sitemaps report](https://support.google.com/webmasters/answer/7451001)
2. If the exact apex entry reports **Couldn't fetch**, open its details and record the submitted URL, error and **Last read** if populated. Run **Test live URL** on the sitemap URL itself and check **Crawl allowed** and **Page fetch**. If it reports a robots block, compare the Search Console robots snapshot and fetch time with the live file. Request a robots recrawl if Google still shows the old blocking rules. [Sitemap fetch troubleshooting](https://support.google.com/webmasters/answer/7451001#troubleshooting) · [Robots report](https://support.google.com/webmasters/answer/6062598)
3. Check **Manual Actions**, **Security Issues**, and **Removals** in the verified property. The investigation had no authenticated Search Console access, so the submitted entry, Google's fetch status and these account-level reports are unverified. [Search Console overview](https://developers.google.com/search/docs/monitor-debug/search-console-start)
4. Review field Core Web Vitals when the property has enough data. The public PageSpeed API returned HTTP 429, so field LCP, INP and CLS were unavailable in this run.
