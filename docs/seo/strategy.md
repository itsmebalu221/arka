# ARKA Technospace SEO strategy

Prepared 9 December 2026 for editorial approval. The first 90 days begin once the roadmap is approved. The proposed article paths in this document are planning references.

- [Cleaned keyword inventory](./keyword-inventory.csv)
- [First 10 SEO article briefs](./article-briefs.md)

## Website audit

The local Next.js 16.5.1 App Router preview returned HTTP 200 for all 19 sitemap URLs. Each returned one H1, a unique page title and description, a matching canonical path, Open Graph metadata and a Twitter card. The project has eight service detail pages and four client case studies. It already generates Organization, Service and BreadcrumbList markup. The enquiry entry point is `/contact#discovery`.

The initial local audit found blocked indexing and placeholder canonicals. The domain check confirmed that `https://arkaonline.live` redirects to `https://www.arkaonline.live`, and that the initial live build still used the placeholder settings. The site now generates canonical URLs, social metadata, structured data and the sitemap from the verified `www` origin. Production permits crawling and indexing. Local development and Vercel previews stay blocked. [Google’s SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Google’s robots.txt guidance](https://developers.google.com/search/docs/crawling-indexing/robots/intro)

`/blog` currently returns 404. The existing content and SEO utilities are sufficient to support a static blog without adding a CMS for the first release.

## Keyword inventory and assignment

The keyword library in the new brief supplies 318 entries across sections A–J. Comparing case-insensitively removed 13 repeat entries. The inventory retains 297 distinct terms across 46 clusters after excluding eight phrases whose intent is predominantly occupational, instructional or ambiguous. It keeps original spelling and records every source section that supplied a retained term. In-scope terms without a verified service fit or sufficiently distinct page intent remain available for review with a blank target path.

| Primary search intent | Retained keywords | Treatment |
| --- | ---: | --- |
| Commercial | 180 | Route buyer queries to service pages or service sections. Hold terms outside the current service evidence. |
| Informational | 77 | Answer budgeting, platform, design and implementation questions in guides or existing sections. |
| Comparative | 18 | Use decision criteria, trade-offs and comparable scenarios. |
| Transactional | 13 | Address quotes, package inclusions and pricing. Keep the enquiry next step clear. |
| Local | 9 | Review location and service-area evidence before targeting location-dependent queries. |
| **Total** | **297** | |

Excluded phrases were `backend engineer`, `web development projects`, `web page design in HTML`, `HTML web development`, `web programming`, `application developer`, `UI developer` and `UI UX developer`. The supplied library yielded zero excluded-industry terms. Keep PPC, broad agency terms and social advertising in review until the offering and intended landing page are established.

The January 2027 India Google Ads forecast is a tab-delimited export with eight aggregate rows and no populated Keyword, Keyword Type or Ad Group values. It supplies no term-level metrics. Organic search volume, difficulty, ranking and paid estimates per term are unavailable. Priority follows business relevance, readiness of an existing service page, closeness to an enquiry, and how much original value the brief can add.

## Pillars and search ownership

The CSV contains the detailed cluster primary and secondary terms, funnel stage, priority and target paths. The table below identifies the pages that should own each decision. Service paths are live in the local preview. Future articles have a reference ID from the calendar.

| Pillar | Commercial owner | Educational cluster | Target audience |
| --- | --- | --- | --- |
| Website development | `/services/website-development` owns `website development company` and `custom website development`. | B01 budgets, B03 vendor choice, B05 small-business scope, B10 redesign, B21 maintenance and B27 delivery | Business owners and marketing leads |
| WordPress | A dedicated section on `/services/website-development` owns `WordPress development services`. | B02 custom web vs WordPress. B01 covers cost. B16 covers commerce platform choice. | Teams selecting an editable CMS |
| Shopify and e-commerce | `/services/ecommerce-development` owns `ecommerce website development` and a Shopify section for `Shopify website development`. | B04 platform vs custom, B11 store costs and B26 pre-build planning | Retail operators and founders |
| Web applications and custom software | `/services/web-application-development` owns `web application development` and a custom software section. `/services` is the broader software capability overview. | B07 web app guide, B12 build vs buy, B19 public site vs application and B24 stack selection | Product leads, founders and operations teams |
| React and frontend | The application service page owns framework-related delivery enquiries where the actual service fits. | B09 selects a rendering approach. B24 makes a whole-stack decision. | Product and engineering leads |
| Mobile applications | `/services/mobile-app-development` owns `mobile application development` and mobile developer variants that carry buying intent. | B19 may explain when a client needs a web app or a mobile app. Build a separate mobile cluster once the library supports one. | Product teams evaluating a mobile build |
| UI/UX and website design | `/services/ui-ux-design` owns `UI UX design`. Website design delivery terms belong on the website development service page. | B06 owns conversion on web pages. B17 can cover application onboarding and task completion if it provides distinct examples. | Teams with a site or product workflow to improve |
| AI and business automation | `/services/ai-automation` owns `AI automation` and `AI integration` as services. | B08 covers AI-assisted website work. B18 defines automation and B25 adds an evaluation process for AI-assisted workflows. | Business and operations leaders |
| Cloud | `/services/cloud-solutions` owns the existing hosting and deployment offer. | B14 covers growth and B24 covers deployment choices. The supplied library has no standalone cloud keyword cluster. | Teams assessing operations and scale |
| SEO and digital growth | `/services/digital-marketing` owns `SEO services` and the digital growth offer described on the page. | B22 technical SEO structure, B23 site performance, B30 qualified lead flow | Marketing and growth leads |

Hold dedicated WordPress, Shopify, local and PPC landing pages until ARKA can provide enough distinct scope and evidence for each. Prioritise the existing high-fit pages and link between guides and services with descriptive anchors.

## 90-day content calendar

Rank reflects buyer fit and utility. The B number is the topic ID from the supplied brief. “Merge” means include the angle in the listed owner when useful. “Hold” requires evidence of a distinct reader task before creating a URL. The first ten briefs are in the requested B01–B10 writing order. Publication can follow the ranking below. All entries await approval.

| Rank | ID | Topic and practical angle | Library seed | Intent | Service pillar | Schedule |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | B01 | Website development cost. Compare like-for-like scopes and first-year ownership costs. | website development cost | Informational | Website | Week 1 |
| 2 | B03 | Choose a website development company using a scope and handover scorecard. | website development company | Comparative | Website | Week 2 |
| 3 | B04 | Compare Shopify, a headless storefront and custom commerce using operating constraints. | Shopify website development | Comparative | E-commerce | Week 2 |
| 4 | B02 | Choose custom web development or WordPress using editorial and integration needs. | custom website development | Comparative | WordPress | Week 3 |
| 5 | B05 | Specify a small-business website from goals through acceptance. | website design for small business | Informational | Website | Week 3 |
| 6 | B07 | Scope a web app, estimate complexity and select delivery milestones. | web application development | Informational | Web applications | Week 4 |
| 7 | B10 | Diagnose site problems, decide on a refresh and protect URL equity. | website redesign | Commercial investigation | Website | Week 5 |
| 8 | B06 | Map landing-page friction to qualified enquiries and measurable improvements. | modern website design | Informational | UI/UX | Week 5 |
| 9 | B08 | Use AI in web design with human review and maintainable output. | AI web design | Informational | AI and website | Week 6 |
| 10 | B09 | Choose React, server-rendered React or simple document-led pages by interaction needs. | React web development | Comparative | React and frontend | Week 6 |
| 11 | B11 | E-commerce cost by catalogue, checkout, fulfilment and ongoing overhead. | ecommerce website development cost | Informational | E-commerce | Week 7 |
| 12 | B26 | Prepare product data, payment and fulfilment decisions before commissioning a store. | creating an ecommerce website | Informational | E-commerce | Week 8 |
| 13 | B12 | Compare custom software and off-the-shelf tools by workflow and lifecycle cost. | custom software development | Comparative | Custom software | Week 8 |
| 14 | B21 | Put maintenance tasks, ownership and recurring costs into a service agreement. | website maintenance cost | Informational | Website | Week 9 |
| 15 | B22 | Plan navigation, crawlable links and canonical URLs for a service-led site. | SEO website design | Informational | SEO | Week 9 |
| 16 | B18 | Identify one repeatable workflow and define the manual baseline. | business automation | Informational | Automation | Week 10 |
| 17 | B23 | Measure, diagnose and improve LCP, INP and CLS. | responsive website design | Informational | Website and SEO | Week 10 if measurement examples are ready |
| 18 | B19 | Choose between a public website and a logged-in application. | website and app development | Comparative | Web applications | Week 11 |
| 19 | B30 | Design a lead funnel from landing page to qualification and follow-up. | lead generation digital marketing | Informational | SEO | Week 11 |
| 20 | B27 | Walk through ownership, milestones and release acceptance. | website design and development | Informational | Website | Week 12 |
| 21 | B16 | Compare Shopify and WordPress with WooCommerce for merchants. | build Shopify website | Comparative | E-commerce | Week 12 if beyond B04’s scope |
| 22 | B24 | Choose a full application stack, including hosting and ownership. | full stack web development | Commercial investigation | Web applications and cloud | Week 13 if beyond B07 and B09 |
| 23 | B25 | Pilot AI automation using error handling, human approval and evaluation. | AI automation | Informational | AI and automation | Week 13 if beyond B18 |
| 24 | B14 | Plan growth around traffic, content editing and integration complexity. | custom websites | Informational | Website and cloud | Hold for a distinct scale checklist |
| 25 | B17 | Evaluate task completion and onboarding for web products. | UI UX design | Informational | UI/UX | Hold for a product-specific walkthrough |
| 26 | B28 | Compare a builder with custom design using portability and maintenance. | best website builders | Comparative | Website | Merge decision matrix into B02 |
| 27 | B20 | Define essential pages, content and trust information for a business site. | business website design | Informational | Website | Merge checklist into B05 |
| 28 | B15 | Test mobile navigation, forms and content beyond viewport resizing. | responsive website design | Informational | UI/UX | Merge into B05. Link advanced diagnostics to B23. |
| 29 | B13 | Explain what a web application is and when it fits. | web application development | Informational | Web applications | Merge definition into B07 |
| 30 | B29 | Plan backups and updates, then diagnose performance separately. | website maintenance cost | Informational | Website | Merge into B21 and B23 |

Weeks 1–6 provide 10 article slots after editorial review. Weeks 7–13 offer up to 13 further slots, four of which depend on the evidence or distinct scope specified above. At the end of Week 6, review query-to-page alignment and the quality of enquiries before committing the remaining slots. Preserve the IDs if timing changes.

## Short briefs for topics 11–30

Pair each brief with its intent, keyword seed and publication decision in the calendar. A library seed can inform a guide without moving ownership away from the assigned service page. Use the proposed paths only after editorial review. Where an entry merges into another brief, add a section to the owner’s outline.

| ID | Proposed path or owner | Outline and reader deliverable | Internal links |
| --- | --- | --- | --- |
| B11 | `/blog/ecommerce-website-cost` | Compare three merchant scopes using the same checklist. Cover catalogue and migration, storefront and checkout, recurring fees, and payment and fulfilment work. Include a first-year worksheet that separates quoted work from variable selling costs. Verify current plan terms in India. [Shopify India pricing](https://www.shopify.com/in/pricing) | E-commerce service, B01 and B04 |
| B12 | `/blog/custom-software-vs-ready-made` | Map a real workflow, assess fit and integration constraints, then compare subscription, configuration, build and exit costs. Include a decision matrix for buy, configure or commission and a short pilot acceptance checklist. [AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/) | Web application service, B07 and B18 |
| B13 | B07 | Define a web application using sign-in, state and one completed workflow. Use an event booking example to show how roles and status tracking affect scope. Link to B19 for the public website decision. | Web application service and B19 |
| B14 | Hold | Separate traffic growth, publishing growth and integration growth. Give each a measurable trigger, an owner and a response. Approve only with a worked example that distinguishes capacity planning from release maintenance. [AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/) | Cloud service and B21 |
| B15 | B05 | Add mobile acceptance checks for content parity, navigation, text resizing and enquiry forms. Show what an owner can test with one phone and a keyboard, with a link to B23 for measurement. [Google mobile-first indexing](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | UI/UX service and B23 |
| B16 | `/blog/woocommerce-vs-shopify` | Compare the same merchant on Shopify and WordPress with WooCommerce. Cover operating roles, extensions, checkout changes, updates and migration. Include a recurring-work checklist. Publish only if the WooCommerce comparison adds enough analysis beyond B04. [WooCommerce documentation](https://woocommerce.com/documentation/woocommerce/) · [Shopify migration guide](https://help.shopify.com/en/manual/migrating-to-shopify) | E-commerce service, B02 and B04 |
| B17 | Hold | Evaluate onboarding and task completion inside a browser-based product. Map failure points, combine an accessibility check with completion measures and include one state-by-state walkthrough before seeking approval. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | UI/UX service, B06 and B07 |
| B18 | `/blog/business-automation-guide` | Identify repeatable steps, define an exception owner and establish today’s handling time. Compare rules, integrations and manual review, then choose one workflow for a small pilot. Use a hypothetical enquiry routing example. [GOV.UK agile delivery](https://www.gov.uk/service-manual/agile-delivery) | AI automation service, B12 and B25 |
| B19 | `/blog/website-vs-web-application` | Decide when sign-in, permissions, saved state or self-service justify a web application. Include a decision tree covering a service website, an embedded form and a logged-in portal. [MDN progressive enhancement](https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement) | Website and web application services, B07 |
| B20 | B05 | Add a minimum page and content checklist with ownership, contact paths, service proof and accessibility checks. Group items by what the business needs at launch and what it can validate after launch. [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Website service and B01 |
| B21 | `/blog/website-maintenance` | Compare routine upkeep, incident response and improvement work. Include an owner and frequency for updates, recoverable backups, form checks and access reviews. Use package inclusions to explain cost without quoting unsupported rates. [WordPress hardening](https://developer.wordpress.org/advanced-administration/security/hardening/) | Website service, B01 and B10 |
| B22 | `/blog/seo-friendly-website-architecture` | Map services, cases and guides to a site tree. Cover crawlable navigation, descriptive anchors, canonicals and sitemap discovery. Show how a marketing lead can spot a useful page that lacks an internal link. [Google link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [URL Inspection](https://support.google.com/webmasters/answer/9012289) | Digital marketing service, B05 and B10 |
| B23 | `/blog/core-web-vitals` | Distinguish field data and lab diagnosis, then show how to inspect one problem each for LCP, INP and CLS. Include a repeatable measurement table and a real or clearly marked illustrative comparison. [Core Web Vitals](https://web.dev/articles/vitals) | Website service, B06 and B15 within B05 |
| B24 | `/blog/choose-web-application-stack` | Evaluate data, integrations, hosting, deployment, team capacity and long-term operations alongside the frontend. Show how requirements change the shortlist and require a costed proof of concept. [AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/) · [React framework guidance](https://react.dev/learn/creating-a-react-app) | Web application and cloud services, B07 and B09 |
| B25 | `/blog/ai-automation-for-business` | Choose one AI-assisted workflow, create a representative review set and define quality, privacy and escalation criteria. Compare pilot output to the baseline from B18. Cover who approves outputs and when to fall back to human handling. [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) | AI automation service, B08 and B18 |
| B26 | `/blog/ecommerce-website-planning` | Prepare product data, variant rules, shipping, payments, returns and staff access. Include a handoff checklist and test the first order through fulfilment and refund. [Shopify migration guide](https://help.shopify.com/en/manual/migrating-to-shopify) · [Baymard checkout research](https://baymard.com/research/checkout-usability) | E-commerce service, B04 and B11 |
| B27 | `/blog/website-development-process` | Cover discovery, content, design, build, acceptance, launch and support from the customer’s perspective. Specify what the client supplies and approves, and list what changes trigger a revised quote. [GOV.UK agile delivery](https://www.gov.uk/service-manual/agile-delivery) | Website service, B01 and B03 |
| B28 | B02 | Add a builder column to the platform decision matrix. Compare editor access, export and portability, integrations, accessibility and recurring costs. Source current platform capabilities during drafting. | Website service and B01 |
| B29 | B21 and B23 | Put account ownership, supported dependencies, updates and backup restores in B21. Put field performance and diagnostic prioritisation in B23. Provide a shared owner checklist for testing both after a release. [WordPress hardening](https://developer.wordpress.org/advanced-administration/security/hardening/) · [Core Web Vitals](https://web.dev/articles/vitals) | Website and cloud services |
| B30 | `/blog/website-lead-generation` | Follow the journey from landing page to accepted submission, qualification and reply. Provide an event and ownership map with a worked example that measures qualified leads alongside traffic. [W3C accessible forms](https://www.w3.org/WAI/tutorials/forms/) | Digital marketing service, B06 and B22 |

## Cannibalization controls and linking

| Collision | Ownership and linking decision |
| --- | --- |
| Website development company vs provider guide | Keep the service page as the destination for a provider search. Phrase B03 as a buyer’s checklist. Route related quote and package searches to the service page and enquiry. |
| Custom website, WordPress and builders | Preserve the website service page’s commercial ownership. B02 handles platform choice and can absorb B28. B01 owns pricing. |
| Website cost vs design cost vs small-business cost | Combine formatting and plural variants in B01. B05 describes what to build and links to B01 for numbers. B11 owns e-commerce-specific costs. |
| Shopify development vs Shopify comparison | E-commerce service owns provider terms. B04 handles Shopify vs custom, including the hosted headless middle ground. B16 goes live only if a WooCommerce comparison adds distinct operational value. |
| Web app overlap | Use one B07 for definition, scope and process. B19 handles the threshold between a public site and software. B24 becomes a stack selection guide only after the intent is validated. |
| Responsive, UI/UX, modern design and conversions | B05 owns responsive small-business requirements. B06 owns website conversion. B17 needs a product workflow angle and B30 needs a post-submit qualification angle. Place Core Web Vitals diagnostics in B23. |
| Redesign vs maintenance | B10 answers whether and how to change an existing website. B21 covers recurring upkeep. Cross-link rather than reusing maintenance checklists. |
| AI website design vs automation | B08 deals with design and production workflows. B18 owns process automation discovery. B25 needs an AI-specific evaluation and fallback plan. |
| SEO agency and local variants | Keep the commercial owner on the digital growth service page. Hold city or near-me pages until the business can substantiate a location-specific offer. |

Use one primary contextual service link and one optional related project where it illustrates the reader’s decision. Each initial brief supplies a return link and related articles. Add these links only when their target pages exist. Use verified cases such as StrangerLoop for an interactive web product, Elysian HITAM for workflow and payment requirements, or TEDxHITAM for booking interfaces. Hold numerical project results until ARKA supplies supporting records.

## Implementation and release checks after approval

1. Build `/blog` and `/blog/[slug]` with published content in a typed local manifest and text kept separate from templates. Reuse the charcoal design, breadcrumb component, shared typography and CTA component. Use filters on the index until a category can support a curated editorial page with several distinct posts and an original introduction.
2. Generate only approved article routes. Each article needs a unique title, description, H1, canonical URL, crawlable references and related links, social metadata, an optimized cover and meaningful alt text. Add it to the sitemap after publication. Serve unknown slugs with the existing 404. [Google’s SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
3. Add `BlogPosting` and `BreadcrumbList` for visible article content. Populate headline, description, actual publish or modification dates, canonical URL, crawlable cover and verified authorship. Use ARKA Technospace as Organization publisher and a verified author identity only when it appears in the article. Keep relevant questions and answers in the article. Google retired the FAQ rich result in May 2026. [Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article) · [Google’s FAQ rich result update](https://developers.google.com/search/updates#may-2026)
4. Validate prerendered markup, responsive layout, images, related links, invalid slugs, accessibility and the existing inquiry flow. Check deployed robots.txt, page-level indexability, canonical URLs and sitemap against the verified domain. Run Rich Results Test and Schema Markup Validator for representative pages, then URL Inspection and sitemap submission in the verified Search Console property. [URL Inspection](https://support.google.com/webmasters/answer/9012289) · [Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article)
5. Track Search Console impressions and clicks by page and query, indexed article URLs, article-to-service clicks, and enquiries accepted by the form endpoint. Review on Days 30, 60 and 90. Confirm the event on successful submission rather than counting button presses, and keep project or contact fields out of analytics. Use field Core Web Vitals once real-user data is available. [Core Web Vitals](https://web.dev/articles/vitals)

Review the intent and decision aid, refresh time-sensitive sources and prices, and check claims, links, mobile presentation, rendered metadata and schema for every release.

## Editorial status

The approved briefs B01–B10 were drafted, source-checked and implemented in the local website on 9 December 2026. The [article catalogue](../../src/data/blog/catalog.ts) records each article’s review date and route. Topics B11–B30 remain in the roadmap. Public release and verification in the production Search Console property are pending. Keep the staged cadence above when planning public release, and review time-sensitive inputs again at each release.
