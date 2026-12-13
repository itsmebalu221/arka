# Enquiries and measurement

Service → matching example → scope builder or direct consultation. The tool asks for layouts, features and constraints, provides a reusable brief and possible ongoing expenses, then offers an editable enquiry. No login. No form details leave on calculation. Editing scope resets an open enquiry with an advance warning. Service preselection accepts six known service slugs with equivalent project choices. Other services leave the choice open. Budget and timeline retain Still deciding and Exploring.

The disabled rate model takes a low/high base per kind, extra layout increments and a pair per feature, counted once. Base covers one layout. Keep third-party charges separate. Approve currency, limits, exclusions, combinations, expiry, review owner and example totals before replacing null. No numerical estimate is presented. See [model](../../src/features/project-discovery/estimate.ts).

| GTM event | What happened | Classification |
|---|---|---|
| arka_service_view, arka_case_view, arka_pricing_view | Public route entered | Interest |
| arka_calculator_start, arka_calculator_complete | First change or review, then each completed review | Planning |
| arka_quote_start | First valid step advanced | Enquiry started |
| arka_whatsapp_click | Contact link activated | Intent only |
| arka_enquiry_success | API acknowledged provider acceptance | Submitted lead |

landing_path uses the first allowlisted public route in this document, preserved over client navigation. referral_group is ad-click, search-referrer, other-referrer or unknown. It is a coarse hint. Refreshes and full page loads restart attribution. No local storage, raw referrer, URL parameters, free text or submitted answers enter these payloads. Review GTM defaults separately, especially page_location and enhanced measurement. Restrict tracking to permitted sessions.

Set up GA4 custom event triggers and dimensions in GTM, confirm in preview and DebugView, deduplicate by checking back/forward and retries. Use session source/medium and country for actual market reporting. Compare organic landing sessions → successful submissions by country. Review leads privately for commercially viable budget, decision owner, realistic delivery, service match and timing. Count each qualified opportunity once. No lead IDs connect analytics to customer records here. Do not claim exact per-session qualified attribution. Reconcile aggregate results only with sufficient evidence.

Zod, size cap, origin checks, honeypot, fixed endpoint, fetch timeout and provider throttling remain. A warm Vercel instance now limits repeated valid attempts from the platform client header to five per minute. No durable IP store. Separate instances can reset counters and shared networks can share allowances. Review provider volume before enabling a distributed POST-specific rule. [Request headers](https://vercel.com/docs/headers/request-headers)
