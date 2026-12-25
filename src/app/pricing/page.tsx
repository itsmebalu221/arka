import { Action } from "@/components/common/Action";
import { InnerHero } from "@/components/common/InnerPage";
import { pageMetadata } from "@/lib/seo/metadata";

const description = "Compare website, redesign, MVP and web application costs. Separate launch work from ongoing costs and prepare a scope for a project quote.";
export const metadata = pageMetadata("Website and Software Project Pricing", description, "/pricing");

const examples = [
  {
    id: "websites", title: "Business websites and redesigns",
    intro: "Count layouts separately from pages. A hundred product pages may share a template, while a single interactive configurator can need its own design, integration and tests.",
    items: [
      ["New website", "List the layouts, forms and editing rights you need. Ask who supplies copy, images and mobile designs, who tests enquiries and who can publish changes."],
      ["WordPress or a custom build?", "A theme can fit a standard publishing workflow. Check the cost of custom blocks, plugin licences, updates and backups. A custom frontend needs a plan for preview, publishing and ongoing engineering."],
      ["Redesign and migration", "Inventory current URLs and content first. Include redirects, analytics checks and a rollback plan. Quote rewriting old pages separately from moving them."],
      ["Planning a Dubai launch", "If customers need Arabic and English, budget for translation review, right-to-left layout tests, matching URLs and separate approvals. Confirm currency, payment methods and the hours when someone can respond to enquiries."],
    ],
    links: [["Compare website quotes in India", "/blog/website-development-cost"], ["Plan for ongoing maintenance", "/blog/website-maintenance-cost-india"], ["Plan a business website", "/services/website-development"]],
  },
  {
    id: "applications", title: "Custom applications and startup MVPs",
    intro: "Estimate one complete workflow first. A customer submitting a request and a staff member approving it need two sets of permissions, a shared record and a way to handle mistakes.",
    items: [
      ["First release", "Specify who can act, what changes and how you will verify success. Price optional exports, advanced reports and additional roles separately. A US startup working remotely should agree on review windows and a release owner before fixing dates."],
      ["Integrations and data", "Ask for a small test against each external API and a sample import before committing to migration. Allow for access controls, recovery tests and reconciliation when a sync fails."],
      ["Event registration", "A guest list needs registration and capacity checks. Assigned seats add temporary holds and expiry. Paid multi-event bookings add gateway confirmation, duplicate payment handling and refunds. Separate event-day support, messaging and transaction fees."],
      ["Online stores", "A ready-made checkout can reduce build work. Product variants, shipping rules and warehouse synchronisation add testing. Ask which subscription and payment fees you will pay directly."],
    ],
    links: [["Scope a web application", "/services/web-application-development"], ["Compare MVP development costs", "/blog/mvp-development-cost-india"], ["Compare event booking costs", "/blog/event-ticketing-platform-cost"], ["Plan an online store", "/services/ecommerce-development"]],
  },
  {
    id: "operations", title: "What will you pay for after launch?",
    intro: "Ask for a separate running-cost schedule. A launch estimate alone cannot tell you what it will cost to operate the product.",
    items: [
      ["Hosting and maintenance", "Record who owns the domain, hosting, database and backups. Ask how usage affects charges and which updates, security patches and restore tests are covered."],
      ["What belongs in a proposal?", "Request deliverables, exclusions, acceptance tests, dependencies, review dates and a change process. Agree on code ownership, credentials, handover and support hours. Treat new features separately from defects."],
      ["How to request a quote", "Share one essential task, the people involved, existing tools and any fixed deadline. Leave passwords and customer records out. We can use that scope to discuss what belongs in the first estimate."],
    ],
    links: [["Compare software proposals", "/blog/software-development-proposal-checklist"], ["Request a project quote", "/contact#discovery"]],
  },
];

export default function Pricing() {
  return <>
    <InnerHero title="What shapes your project cost?" description={description} crumbs={[{ label: "Pricing", href: "/pricing" }]}>
      <Action href="/tools/project-cost-estimator">Build a project estimate</Action>
      <nav className="service-topic-nav" aria-label="Pricing topics"><ul>
        {examples.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.title}</a></li>)}
      </ul></nav>
    </InnerHero>
    {examples.map(section => <section key={section.id} className="section section--inner">
      <div className="shell detail-layout">
        <div>
          <h2 tabIndex={-1} id={section.id}>{section.title}</h2>
          <p>{section.intro}</p>
          <div className="project-references">{section.links.map(([label, href]) => <Action variant="text" key={href} href={href}>{label}</Action>)}</div>
        </div>
        <div className="detail-list">{section.items.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
      </div>
    </section>)}
  </>;
}
