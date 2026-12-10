# ARKA Technospace

ARKA is a statically rendered software company website with a five-stage project enquiry form. Its 31 content routes include eight services, four client projects, the blog index and eleven guides, the company and contact pages, and the legal pages.

## Run and verify

Use Node.js 22 or newer. Install with `npm ci`, then use `npm run dev`. The default preview is [localhost on port 3000](http://localhost:3000). For a production preview, run `npm run build` and `npm start`. Use `npm run lint`, `npm run typecheck`, and `npm test` for code checks.

For browser acceptance tests, install Chromium with `npx playwright-core install chromium`, start the production preview, and run `npm run test:browser`. To use an installed browser, set `CHROMIUM_PATH` to its executable. To test another preview, set `ARKA_TEST_URL` to its origin. Set `VERCEL_ENV=production` for the browser test process when the preview is intended to allow indexing. Playwright Core and the axe adapter are development dependencies and stay outside the application bundle.

## Audit and implementation decisions

| Area | Finding on handover | Implementation |
| --- | --- | --- |
| Framework | Next.js 16.5.1 App Router, React 19.3.1 and TypeScript. Public routes already had static rendering, metadata and real 404 handling. | Retained the routing, content, schema markup and SEO utilities. |
| Architecture | Server pages compose sections. Interactive islands handle navigation, filtering and intake. The form uses a shared browser and server validation schema. | The homepage and contact page share one prerendered, interactive discovery form. Validation and confirmation load on demand. |
| Layout | Separate section widths, column ratios, image crops and a centered chat panel broke alignment. | A shared shell and twelve-column layout align the editorial and form columns. Narrow screens use a single reading order. Portfolio cards vary in width and share an image ratio across each layout. |
| Visuals | The site already had optimized project imagery and a continuous background. A full-screen opening animation covered the headline, and the horizon continued animating indefinitely. | Retained the shared charcoal and amber field through the footer. The original logo and hero appear immediately. The horizon settles after one entrance. |
| Navigation | Each label had a duplicate text layer and its own beam. | A single positioned light follows the current route. The browser interpolates a sampled damped spring. Resizing and reduced motion are handled independently. |
| Enquiry | The chat asked for two phone numbers, simulated reply delays and offered limited editing. | Five stages collect a type, description, scope, timeline and contact. Existing projects request additional context. Review supports editing any stage before sending the enquiry. |
| Dependencies | Motion, Lucide and Zod were present alongside Tailwind 4 and Fontsource. | Native disclosure, radio, select and text controls cover the interaction requirements. No new runtime packages. Inter and Space Grotesk are local variable fonts preloaded through Next. |
| Deployment | Public pages are statically rendered. | A Next.js route validates enquiries and forwards them to Formspree. Production indexing depends on a verified origin. |

## Project map

| Path | Responsibility |
| --- | --- |
| `src/app` | Server routes, root layout, palette, typography, layout rules, sitemap and robots |
| `src/components/layout`, `hero`, `sections`, `portfolio`, `services` | Shared navigation, page composition, light, disclosure and filtering |
| `src/components/discovery` | Form rendering, focus, step navigation, review and confirmation |
| `src/features/project-discovery` | Field names, choices, conditional prompts and reusable Zod validation |
| `src/services/discovery.service.ts` | Browser client for the enquiry endpoint |
| `src/app/api/enquiries/route.ts` | Validation and Formspree forwarding |
| `src/data`, `src/lib/seo` | Studio and project content, canonical metadata and structured URL helpers |
| `src/data/blog`, `src/app/blog` | Article catalogue, content, metadata and reading layouts |
| `public/images`, `public/logos` | WebP website previews, social image and brand assets |
| `tests` | Stage, conditional-field, contact, submission and portfolio regressions |

## Design system

`src/app/tokens.css` owns the colors, type families, display sizes, spacing, content width, gutters, grid gap, control and panel radii, surface shadow, timing and breakpoint definitions. The main shell is capped at 1,256 px. Desktop split sections begin on columns one and seven. Gutters change at 1,130, 880, 650 and 365 px. At 880 px, the editorial sections stack and the header offers its mobile menu. At phone widths the form uses full-width contact fields and keeps progress within the panel.

The atmosphere is anchored to the document so opening a disclosure or changing a form step preserves continuity. The hero has its own feathered light core. Content remains legible with reduced motion, before hydration and during scroll reveals.

## Project enquiries

Both the home page and contact page use the same enquiry form at `#discovery`. The form keeps unsubmitted answers in memory, validates each stage, and lets visitors review the full brief before sending. The contact page and footer show the published email address and WhatsApp number.

The form sends JSON to `POST /api/enquiries`. The route limits the request size, validates the complete brief with Zod, checks the honeypot, and forwards only the validated fields to the configured Formspree endpoint. Confirmation requires acceptance from Formspree. The Formspree dashboard controls the notification recipient, spam settings, and submission limits.

The canonical origin is `https://arkaonline.live`. Canonical links, structured data, social metadata, and the XML sitemap all use that address. Vercel permanently redirects the `www` hostname to the apex domain. Production builds permit indexing. The development server and Vercel preview builds block indexing. Set verified social profiles with the values in `.env.example`.

## Handover verification

The browser suite covers all 31 content routes, metadata, internal destinations, image decoding, project filters, native service disclosures and missing-page responses. It exercises invalid answers, back navigation, editing a completed stage, conditional fields, server acceptance, failure, retry and restart. It also verifies that successful submissions and WhatsApp clicks produce separate analytics events. Browser and unit tests stub submission calls so test enquiries do not reach Formspree.

The homepage was inspected at desktop, tablet and phone sizes. The responsive checks cover widths from 320 to 1,920 px. Automated axe checks passed on the homepage and the mobile brief review screen. A local mobile Lighthouse run against the production build scored 97 for performance, 100 for accessibility and 100 for best practices, with a 0.9 s largest contentful paint and zero cumulative layout shift. These are Chromium lab measurements. Safari, Firefox, physical-device and deployed field measurements remain unverified.
