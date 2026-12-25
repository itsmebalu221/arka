import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const websiteMigrationSeoChecklist: ArticleContent = {
  intro: <p>A website migration SEO checklist begins with a list of the URLs people already use. For each page, decide whether to keep its address, redirect it to a relevant replacement or retire it. Then test those decisions on the final domain. A redesign that keeps the same paths still needs content, metadata and form checks.</p>,
  sections: [
    {
      id: "inventory",
      title: "Inventory URLs and assign a destination",
      body: <>
        <p>Combine the existing sitemap, internal links, Search Console landing pages and pages used in marketing campaigns. Keep a column for the current status, current canonical, new address, decision and owner. Include linked downloads if they will move.</p>
        <p>For example, keep /services/design when the service still exists. If two pages merge, redirect each to the appropriate combined page. If an expired campaign has no equivalent, return a proper 404 or 410. Redirecting every missing URL to the homepage leaves visitors without the content they expected.</p>
      </>,
    },
    {
      id: "staging",
      title: "Test the new pages before launch",
      body: <>
        <ArticleTable caption="Test the new pages before launch worksheet" columns={["Check","What to confirm"]} rows={[
          ["Redirect map","Each moved address goes straight to an equivalent page using a permanent server-side redirect."],
          ["Internal links","Navigation, related links and campaign destinations already use the new address."],
          ["Metadata","Indexable pages use the expected title, canonical and sharing image."],
          ["Forms","Run an approved test and check who receives it."],
          ["Staging access","Protect the staging deployment and list exactly which restrictions must be absent on production."],
        ]} />
        <p>Test with the final URL rules. A preview can look correct while the live host redirects to another domain or returns restrictive robots directives. Have someone other than the author check the route list.</p>
      </>,
    },
    {
      id: "launch",
      title: "Validate the public host",
      body: <>
        <p>Read robots.txt and the XML sitemap from the production origin. Confirm the sitemap only lists final canonical addresses that return HTTP 200. Check common host and protocol variations, and make sure retired URLs return their planned response. Keep a dated record of redirects and the pages inspected.</p>
        <p>Open priority pages from the sitemap and follow a service enquiry on mobile. Confirm contact details, navigation and analytics are working. Search Console URL Inspection on a few high-priority URLs can reveal a cached canonical or a live access issue.</p>
      </>,
    },
    {
      id: "monitor",
      title: "Follow up on crawl and traffic changes",
      body: <>
        <p>Watch crawl errors, index reports and search landing pages after launch. Use the inventory to trace a missing page to its former address. Check redirect loops, unusual 404s, wrong titles and lost content. Compare periods with similar business conditions and allow for the time it takes crawlers to revisit URLs.</p>
        <p>Keep the mapping with the site’s release notes. If you are still deciding how much to change, start with the <Link href="/blog/website-redesign">redesign scoping guide</Link>.</p>
      </>,
    },
  ],
  faq: [
    { question: "Do we need redirects when we only change the design?", answer: "Unchanged URLs do not need new redirects. Verify that the redesign keeps content reachable and the important page metadata and internal links still work." },
    { question: "Can we launch a new domain, CMS and design at once?", answer: "For a large or sensitive move, changing fewer components at once can make problems easier to identify. If changes must coincide, increase the pre-launch rehearsal and post-launch checks." },
  ],
};
