# ARKA production indexing audit

Audited on 9 December 2026. The live site uses the Next.js App Router on Vercel. The Search Console inspection supplied for the apex URL reported Googlebot Smartphone blocked by robots.txt at 14:53:50 IST. The public endpoint tests below were run after that crawl.

## Findings and fixes

| Issue | Cause and previous response | Fix and current verification |
| --- | --- | --- |
| Public crawling | The production build had no `SITE_URL`. The former `src/lib/site.ts` treated that as a private deployment, so `src/app/robots.ts` returned `Disallow: /` sitewide. | Commit `9de9900` made indexing depend on deployment environment. The live canonical robots endpoint returns HTTP 200, `text/plain`, `Allow: /` and one sitemap directive. Browser and Googlebot Smartphone user-agent strings received identical rules. [Live robots.txt](https://www.arkaonline.live/robots.txt) |
| Page indexability | The root layout used the same environment check and rendered `noindex, nofollow` in the older production build. | Production HTML returns `index, follow`. All 30 sitemap URLs returned HTTP 200 without an `X-Robots-Tag: noindex` header. Local development and Vercel previews still block indexing. |
| Sitemap processing | The older XML and robots sitemap directive used `arka.example`. Search Console’s exact processing failure was unavailable for inspection. | The existing Next.js sitemap uses the configured public origin. It returned HTTP 200 and `application/xml`. The XML contains 30 unique, final HTTPS URLs. These include the home page, eight service details, portfolio and case studies, About, Contact, the blog index and ten blog articles. All ten article modification dates are set to the recorded review date. [Live sitemap](https://www.arkaonline.live/sitemap.xml) |
| Canonical host | Vercel redirects HTTPS apex requests to HTTPS `www` with a 308, preserving the path. HTTP currently upgrades to HTTPS before the hostname redirect. | The live sitemap, canonical tags, social URLs and structured data agree on the final `www` address. The requested switch to apex requires changing the Vercel domain settings and the app’s shared origin together. Changing only the app would make sitemap URLs redirect back to `www`. |
| Sitemap index and blog categories | The site serves one sitemap and one blog index with category anchors. | `/sitemap_index.xml` returns 404. Submit the existing `/sitemap.xml`. Category links jump to sections of the blog index and all articles are reachable through HTML links. |
| CDN, API and rendering resources | Vercel serves both SEO endpoints. The app has one generated robots route, one generated sitemap route and no app-level request middleware. | Public endpoint checks showed no authentication challenge or user-agent-dependent block. Sampled Next.js CSS and JavaScript responded successfully. The enquiry API stayed POST-only and returned 405 to GET. No firewall rules or crawler exceptions were changed. The user-agent comparison does not verify Googlebot IP identity or Search Console’s cached rules. [Googlebot verification](https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests) |

The Vercel status for the crawler fix was successful at 14:50:19 IST. Google can reuse a cached robots response after deployment, so a blocked result shortly afterward can still reflect the earlier rules. The Search Console robots report and a live URL test can confirm what Google sees now. [Deployed crawler fix](https://github.com/itsmebalu221/arka/commit/9de990023c6cec716f55e015917cea35e150149a) · [Google’s robots.txt caching guidance](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)

## Technical checks

All 30 sitemap pages rendered in mobile Chromium with JavaScript disabled. Each had one H1, one canonical tag, a unique title and description, Open Graph metadata and an alt attribute on each image. Every listed page was reachable by following internal HTML links from the homepage. No horizontal overflow, broken listed destination or orphan page was found. Organization, Service, BreadcrumbList and BlogPosting markup parsed and used the public canonical host.

In one emulated mobile lab pass, the homepage, website development service page and website cost article recorded LCP of 0.65 s, 0.33 s and 0.40 s respectively, with CLS of 0 on all three. The three pages also passed the automated axe checks. These measurements are local browser observations. Field Core Web Vitals and INP were not verified.

## Apex domain cutover

1. In Vercel, connect `arkaonline.live` to the ARKA production environment and confirm that the apex homepage, robots file and sitemap respond over HTTPS with HTTP 200. Keep the existing `www` domain serving during this step.
2. Change the shared origin in `src/lib/site.ts` to `https://arkaonline.live`. Update the canonical-domain expectation in `tests/browser.mjs`. Deploy and confirm that the sitemap, canonicals, social metadata and structured data point to apex URLs that return HTTP 200.
3. Set a permanent redirect from `www.arkaonline.live` to `arkaonline.live` in the Vercel project. Check that homepage and deep links keep their paths and query strings. Recheck HTTP redirects, both robots URLs and the apex sitemap, then proceed with Search Console. [Vercel domain configuration](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting)

## Search Console revalidation

1. Open the `arkaonline.live` Domain property and inspect the HTTPS URL that serves a direct HTTP 200. It is currently `https://www.arkaonline.live/`. After the host cutover, inspect `https://arkaonline.live/`.
2. Select **Test live URL**. Confirm **Crawl allowed** and **Indexing allowed** are both **Yes** and that **Page fetch** is successful. Open the tested HTML and confirm that the canonical matches the URL tested. Repeat for one service page and one article. [URL Inspection instructions](https://support.google.com/webmasters/answer/9012289)
3. If the live test still reports a robots block, open the **robots.txt report** and check the Google fetch time and rules for the tested host. Use **Request a recrawl** if Google still shows the old blanket block. [Robots report instructions](https://support.google.com/webmasters/answer/6062598)
4. In **Sitemaps**, submit the final host’s `/sitemap.xml`. Its status should show **Success** once Google processes it. During the host transition, use the sitemap on the host that serves the XML directly. [Sitemaps report instructions](https://support.google.com/webmasters/answer/7451001)
5. After the live test passes, use **Request indexing** for the homepage and a few important pages. Use the indexed result in URL Inspection to confirm when Google has recrawled and adopted the intended canonical. [Request indexing](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
