import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const customWebsiteVsWordPress: ArticleContent = {
  intro: <>
    <p>Choose WordPress when publishing and editing are the main jobs and your requirements fit a managed set of themes, blocks and integrations. Consider a custom build when the site depends on business rules, user roles or connected systems that a standard publishing workflow cannot serve well.</p>
    <p>There is a third option worth putting on the shortlist. A team can build custom templates and editorial controls inside WordPress, or use WordPress as the editorial system behind a separate frontend. Compare how people will maintain the result, starting with the work they need to do every week.</p>
  </>,
  sections: [
    { id: "approaches", title: "Compare three ways to deliver a site", body: <>
      <ArticleTable caption="Three delivery models by ownership and editorial needs" columns={["Approach", "Good fit", "What you own"]} rows={[
        ["Conventional WordPress", "Service pages, case studies and resources", "Hosting, theme, plugins and publishing access"],
        ["Custom WordPress", "Shared page patterns and bespoke content structures", "Custom code, block library and compatible updates"],
        ["Custom frontend and CMS", "Route-specific interactions or multiple connected systems", "Frontend releases, content integration and hosting agreements"],
      ]} />
      <p>A conventional WordPress implementation can be distinctive in layout and typography. What matters is whether the site can meet your requirements with reusable patterns and a small number of maintained extensions. The block editor supports assembling content with blocks. Ask to see the editing experience for the actual page types in your proposal. <a href="https://wordpress.org/documentation/article/wordpress-block-editor/">WordPress Block Editor documentation</a></p>
      <p>A custom WordPress build can provide purpose-built layouts and editorial restrictions while still allowing staff to publish independently. A custom frontend adds another layer for the delivery team to operate. It can make sense when areas of the site have different interaction or performance requirements, or when the frontend needs to connect to several sources. Include preview and publishing latency in the evaluation because editors notice those every week.</p>
    </> },
    { id: "editing", title: "Test the publishing workflow", body: <>
      <p>Pick a representative change, such as adding an available service, changing its price note or publishing a portfolio entry with photos. Ask the vendor to show who can edit each field, where the preview appears and what must be approved. Have the person who will actually use the site perform the task during a prototype review.</p>
      <h3>Specify what remains consistent</h3>
      <p>Flexible page building can be useful for a design team. For a small team, reusable patterns may give it more confidence. Set policies for fields that require matching across the site, such as service names, contact details and the primary CTA. Keep those edits in one place when the platform allows it. Decide whether staff can change the layout or choose from predefined variants.</p>
      <h3>Plan for accounts and systems that touch the website</h3>
      <p>A simple enquiry form usually needs delivery, confirmation and review. A customer portal can need account rules, ownership, data changes and audit history. Map which system owns customer records and what must happen when a service is unavailable. An editorial CMS can still handle the public pages while a separate application runs those workflows.</p>
      <p>Write a test for any integration that makes money or handles private information. If a customer requests a booking, verify how they see a result and how staff see or reverse it. If you rely on a WordPress extension, ask about support, update cadence, backups and recovery ownership. <a href="https://developer.wordpress.org/advanced-administration/security/hardening/">WordPress hardening guidance</a></p>
    </> },
    { id: "examples", title: "Apply the choice to two businesses", body: <>
      <p><strong>Professional association.</strong> Two editors publish news weekly, update member resources and maintain a shared list of events. Their largest risks are inconsistent article layouts and slow approvals. Start with WordPress, then test whether the standard editor and a set of patterns handle those tasks. Use customised blocks only where the tests reveal a need. If approval needs separate roles, verify those roles and show how an editor can recover an earlier version.</p>
      <p><strong>Booking-based service.</strong> A business sells time slots with changing availability and lets customers manage bookings. It also publishes service pages and announcements. The editorial site and booking flow have different owners and risks. First check whether a supported booking system covers the real rules. If it cannot represent availability, cancellation and staff access, prototype the account workflow separately and keep the public publishing requirements simple.</p>
      <p>In both examples, ask who owns credentials, hosting, paid licenses, source files and backups. Document who updates the production site after launch and what information another team would need to take over. Include exports so the company can retain its content if it changes providers.</p>
    </> },
    { id: "price-and-handoff", title: "Compare cost and handover together", body: <>
      <p>Ask for the same quote breakdown for each approach. Capture design, content entry, custom development, licenses, hosting and support. Give each approach the same acceptance tests and add a test for failed integration or publication. If the project requires changing URLs, add mapping and verification to the estimate.</p>
      <p>Choose the smallest option that demonstrably supports the editing and business workflows you need. When a custom build is justified, specify which part needs that investment. For budgets, use the <Link href="/blog/website-development-cost">website cost worksheet</Link>. For the frontend architecture decision, compare the approaches in <Link href="/blog/react-vs-traditional-web-development">React vs traditional web development</Link>.</p>
    </> },
  ],
  faq: [
    { question: "Can WordPress support a custom website design?", answer: "Yes. Developers can build layouts, themes and blocks around a bespoke design. Check that the resulting editor suits your staff and that a named owner handles custom code and updates." },
    { question: "Does a custom website need a CMS?", answer: "Add a CMS where the business has a publishing workflow. For occasional changes, an agreed support process can be enough. Frequent edits or multiple contributors usually make an editor and review permissions worthwhile." },
    { question: "Which option has the lower long-term cost?", answer: "Compare build, hosting, licenses, planned support and the time staff spend editing. A familiar CMS can reduce routine editing work. Complex extensions or custom infrastructure add ownership costs that deserve their own line in the quote." },
  ],
};
