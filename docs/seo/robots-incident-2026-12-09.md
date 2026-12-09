# ARKA Search Console robots incident

Search Console reported **Crawl allowed: No** and **Page fetch: Failed** during a live URL Inspection test at approximately 15:15 IST (09:45 UTC) on 9 December 2026.

## Diagnosis

The current public deployment does not reproduce the block. The strongest explanation is reuse of robots rules from the earlier deployment, but the contents Google used at 15:15 are unconfirmed. Vercel’s logs show a Googlebot-labeled fetch of the old `www` deployment before the crawler fix and a Googlebot-labeled apex redirect at 14:53:50 IST. They show no Googlebot or Google Inspection Tool user-agent match on the homepage or robots endpoint around the later test. The browser request recorded at 15:15:38 received HTTP 200 for `/robots.txt`. Google documents that it generally caches robots rules for up to 24 hours. [Google’s robots.txt caching guidance](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec#caching)

| Time (IST) | Evidence |
| --- | --- |
| 14:38:35 | Two Googlebot-labeled requests received HTTP 200 for the `www` robots endpoint on the old deployment. Its code returned `Disallow: /` and the placeholder sitemap when `SITE_URL` was unset. That was the restrictive response observed on the old production site before the fix. |
| 14:50 | The indexing fix deployed. The public rules began allowing crawls and advertised the live sitemap. [Crawler fix](https://github.com/itsmebalu221/arka/commit/9de990023c6cec716f55e015917cea35e150149a) |
| 14:53:50 | A Googlebot-labeled request to the apex robots endpoint received the then-configured 308 redirect to `www`. Vercel recorded the firewall action as `allow`. |
| 15:12–15:14 | The apex deployment went live and the hostname redirect was reversed. [Apex deployment](https://github.com/itsmebalu221/arka/commit/30e978b513341adb9d74f8d03c3179b67f46174c) |
| 15:10–15:20 | Vercel recorded 23 CDN requests to `/` or `/robots.txt` on the two custom hosts. All were allowed. The window had 19 HTTP 200 and four HTTP 308 responses, zero runtime log records and zero Firewall Actions API events. The CDN query returned all its results without excluded intervals. |

The CDN records expose user-agent strings and country codes without the source IPs needed to authenticate a Google request. The historical Googlebot-labeled requests remain unverified. The current probes sent simulated user-agent strings from the audit machine. [Google’s crawler identity verification](https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests)

## Vercel and application configuration

- The Next.js App Router generates robots rules in `src/app/robots.ts`. There is no second robots file, middleware, proxy, `vercel.json`, or framework rewrite for either endpoint. Vercel’s project-level routing rules list is empty.
- Vercel Authentication excludes the custom domains. Password protection and trusted-IP restrictions are unset. The Firewall API returned no active or draft project ruleset and no custom rule revisions. No project-level bot challenge was configured in an active ruleset, and no firewall event was recorded in the incident window. Platform protections were left in place.
- The project’s public `arka-chi-tan.vercel.app` alias serves the same permissive robots file and directs indexing to the apex sitemap. The generated deployment hostname requires Vercel Authentication. The two verified custom domains are scoped to production. [Vercel Firewall documentation](https://vercel.com/docs/vercel-firewall)

## Live production verification

The homepage and robots endpoint were tested with ordinary browser, Googlebot Smartphone, and Google Inspection Tool user-agent strings. Each agent produced the same status chains for both paths, for a total of 24 probes.

| Entry host | Status chain for both paths |
| --- | --- |
| HTTPS apex | `200` |
| HTTPS `www` | `308 → 200` on the same apex path |
| HTTP apex | `308 → 200` on the same HTTPS apex path |
| HTTP `www` | `308 → 308 → 200` via HTTPS `www`, then HTTPS apex |

Every final robots response was byte-identical and declared `Allow: /` with the apex sitemap. The response used `text/plain; charset=utf-8` and `Cache-Control: public, max-age=0, must-revalidate`. The homepage used `text/html; charset=utf-8`, emitted `index, follow`, and declared the apex canonical. Neither endpoint produced an `X-Robots-Tag` restriction or a mitigation challenge header. [Live robots.txt](https://arkaonline.live/robots.txt) · [Live homepage](https://arkaonline.live/)

## Changes and confirmation

This investigation changed only this report. The live robots directives, hostname redirects, authentication, Firewall and Bot Protection settings were kept in place. There was no verified production block to correct.

In the Search Console robots report, check which host Google fetched, the fetch time and any displayed rules. If Google shows the old blanket block on a custom host, request a robots recrawl from that report. A newly timestamped **Test live URL** can then be matched against the Vercel request logs. That combination can confirm whether Google refreshed its rules and reached the page. [Search Console robots report](https://support.google.com/webmasters/answer/6062598) · [URL Inspection](https://support.google.com/webmasters/answer/9012289)
