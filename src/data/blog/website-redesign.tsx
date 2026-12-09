import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const websiteRedesign: ArticleContent = {
  intro: <>
    <p>Begin a website redesign when evidence shows the current site holds back a business goal and smaller fixes cannot resolve enough of the problem. A broken mobile form calls for a focused repair. Changing services, inaccessible templates or a CMS that blocks routine publishing can justify broader work.</p>
    <p>Decide from observable problems, record which pages already serve customers and plan how to move anything that must change. The redesign is complete when important customer and staff tasks work on the new site and you can monitor the change.</p>
  </>,
  sections: [
    { id: "diagnose", title: "Gather evidence before changing the site", body: <>
      <p>List the outcomes customers need, such as reviewing a service, comparing project examples or requesting a quote. Attempt those tasks on mobile, desktop and with a keyboard. Check where visitors land, which search queries bring them there and whether enquiries reach the person responsible for responding. Ask staff to show how they edit pages and what repeatedly delays them.</p>
      <ul>
        <li>Use successful and qualified enquiries as outcomes alongside traffic.</li>
        <li>Capture relevant queries and URLs from Search Console if the verified property is available.</li>
        <li>Record form errors, delivery failures and support requests by task and device.</li>
        <li>Identify supported integrations, editable templates and pages receiving valuable links.</li>
      </ul>
      <p>Check website performance with real-user data if enough is available, then diagnose example issues separately. A tracking change, seasonal campaign or shift in traffic can change the numbers without a design change. Note those events before using a single metric to choose a project. <a href="https://web.dev/articles/vitals">Core Web Vitals guidance</a></p>
      <p>Mark each problem with its affected journey, frequency and likely cause. If customers fail to find a service only after arriving on one campaign page, inspect that page and entry path first. If editors report the same problem across several templates, record each occurrence and which tasks it prevents. Record one baseline or example per issue so you can compare the result after an intervention.</p>
    </> },
    { id: "choose-scope", title: "Choose a repair, refresh or rebuild", body: <>
      <ArticleTable caption="Turn the evidence into a scope decision" columns={["Decision", "Example evidence", "Minimum work"]} rows={[
        ["Repair", "One important form fails on mobile", "Fix the error, verify delivery, monitor completion"],
        ["Refresh", "Navigation and a few templates no longer fit the service offer", "Improve page structure, content and the affected templates"],
        ["Rebuild", "Publishing and key workflows are blocked across the current platform", "Replace the platform and migrate content and URLs with acceptance tests"],
      ]} />
      <p>Imagine a B2B company receives relevant visits but its mobile form drops a required input and enquiries fail. Repair the form, test a failed and successful submission and verify delivery with the sales lead. Measure whether the customer journey recovers. Keep the repair in the release plan if a wider redesign still makes sense.</p>
      <p>Now imagine editors need weeks to update several service pages and the unsupported platform regularly prevents changes. Review whether new templates and updated tools within the current CMS can remove that constraint. If they cannot, define what new editing and ownership need to look like before pricing a replacement. Include a temporary option for critical updates while migration is underway.</p>
      <p>Use the <Link href="/blog/website-development-cost">cost worksheet</Link> to compare design, content and ongoing support. If the evidence points toward unclear calls to action, apply the <Link href="/blog/modern-website-design-conversion">conversion review</Link> before committing to every page.</p>
      <p>A simple workshop can resolve which work belongs in the first release. Give each problem a named owner and a task to test before and after. Group issues that share a cause, such as a template that displays form errors poorly. Separate urgent failures from preferences about colours or layout. If a team proposes a rebuild, ask which practical constraints justify changing the platform and which can be solved in the existing one.</p>
    </> },
    { id: "migration", title: "Keep important content and URLs discoverable", body: <>
      <h3>Inventory the old site</h3>
      <p>Collect the sitemap, existing navigation, landing pages and pages that generate enquiries. Keep a record of URLs, page purpose, important files and links to public assets people still use. Retain URLs and content where that serves the same user need. When paths must change, map each important old URL to the closest relevant new one.</p>
      <h3>Rehearse the migration</h3>
      <p>Test redirects, canonical URLs, navigational links, forms and assets before launch. Avoid sending unrelated old pages to the homepage. Check that production pages and the sitemap reflect the new domain and actual intended URLs. Keep private staging access controlled and confirm the production crawl and indexing configuration after release. <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">Google’s site move guidance</a></p>
      <p>If a team needs both a domain move and a significant content or design change, consider sequencing those changes where practical. Fewer simultaneous changes can help the team diagnose issues and verify each stage’s outcome.</p>
      <ArticleTable caption="Example migration mapping" columns={["Before", "After", "What to verify"]} rows={[
        ["/services/design", "/services/design", "URL and service information stay available"],
        ["/old-portfolio/booking", "/work/booking", "Permanent redirect to the matching case study"],
        ["/downloads/service-guide.pdf", "/downloads/service-guide.pdf", "Previously linked guide remains available"],
      ]} />
      <p>Give URL and content review to the people who understand those pages. An old project page may have little traffic and still be valuable to a sales team or a partner that links to it. Preserve content when it continues to serve a reader. Update internal links to use the final URLs and test key inbound paths separately.</p>
    </> },
    { id: "launch", title: "Agree on acceptance and post-launch ownership", body: <>
      <p>Verify representative old and new URLs, mobile tasks, page metadata, crawl behaviour and staff access. Send a test enquiry and confirm that staff can trace it from form acceptance through delivery. Confirm who owns rollback decisions and monitor the pages and conversions you recorded before designing the change.</p>
      <p>After release, check analytics and Search Console where available, review unexpected missing pages and look for changes in task completion. Assign updates, backup checks and form delivery checks to named owners. A redesign gives the business a new baseline it can operate and improve.</p>
      <h3>Decide what would trigger correction or rollback</h3>
      <p>Before crossing over, identify which failures justify a rollback, such as inaccessible critical pages or broken enquiries. Plan how to preserve any records entered during the launch window. Agree which owner confirms recovery. A tested decision and recovery plan lets the team address the immediate issue while it investigates the cause.</p>
      <p>Keep a launch log with expected changes, tests and real observations. For a drop in search visibility, inspect which URLs are affected and whether their content and canonical paths match the release plan. For a drop in leads, verify intake and follow-up on the affected devices and pages. These checks connect the redesign to the business outcomes that justified it.</p>
    </> },
  ],
  faq: [
    { question: "How can I protect search visibility during a website redesign?", answer: "Inventory valuable pages and links, keep useful URLs where possible, map changes to relevant destinations and verify redirects, canonicals, sitemaps and crawlability on the production site." },
    { question: "Do I need a full redesign if enquiries have dropped?", answer: "Check enquiry delivery, traffic sources, the affected landing pages and recent changes first. An isolated failure may be repairable. Repeated problems across templates, content or editing can justify broader work." },
    { question: "What belongs on the redesign launch checklist?", answer: "Include device and accessibility checks, critical forms, redirects, metadata, analytics, editor access, ownership and a tested recovery or rollback plan." },
  ],
};
