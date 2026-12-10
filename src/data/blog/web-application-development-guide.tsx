import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const webApplicationDevelopmentGuide: ArticleContent = {
  intro: <>
    <p>A web application lets people do work in their browser, such as booking a ticket, reviewing an order or updating a shared record. Plan the work from the user’s perspective before selecting a framework or committing to a build cost. Identify who needs access, what changes as they act and what must happen when a step fails.</p>
    <p>For the first release, take one valuable task from start to finish. Include the administrative work needed to support it. A visible customer journey and a workable support path make early delivery easier to evaluate.</p>
  </>,
  sections: [
    { id: "workflow", title: "Turn a workflow into a release scope", body: <>
      <p>Start with a description a team can test. “An attendee can reserve an available event ticket, receive a status and recover from a failed payment” is more useful than “build a booking platform”. Name the people involved, the information that changes and the conditions that mark a step complete. Draw the common path and two or three exceptions.</p>
      <ArticleTable caption="Illustrative booking workflow worksheet" columns={["Step", "Responsible role and state", "Acceptance check"]} rows={[
        ["Select a ticket", "Attendee selects an event and quantity", "Availability is shown and invalid options are explained"],
        ["Pay or retry", "Payment starts and a status is recorded", "Pending and failed payments have clear messages and recovery"],
        ["Confirm booking", "Attendee sees confirmation and organiser sees the order", "Only the right people can see the booking and its status"],
        ["Resolve an exception", "Organiser handles a support request", "Staff can trace the order and record an approved resolution"],
      ]} />
      <p>The <Link href="/work/elysian-hitam">Elysian HITAM project</Link> documents ARKA’s backend work on multi-event booking and payment integration. The worksheet above is an illustrative scope exercise. In a real engagement, verify ticket rules, payment provider and support responsibilities separately.</p>
      <h3>Write roles and data boundaries</h3>
      <p>Specify what an attendee, organiser and administrator can see and change. For each action that changes money, stock or private information, record the expected approval and confirmation. Identify the system that owns the record and agree which access should expire after the project. Use a defensive verification checklist to review permissions, sensitive data and authentication with the development team. <a href="https://owasp.org/www-project-application-security-verification-standard/">OWASP Application Security Verification Standard</a></p>
    </> },
    { id: "mvp-brief", title: "Write a first-release brief", body: <>
      <p>Give the team a one-page brief it can use to compare scope with user needs. Name one primary role and the specific job the first release must support. Add a scenario that shows what success looks like and one exception that needs a human or technical response.</p>
      <ul>
        <li>Who completes the workflow and who supports it?</li>
        <li>Which existing data and integrations are essential?</li>
        <li>How will you observe whether the first release works?</li>
        <li>Which features, roles and integrations can wait for the next release?</li>
      </ul>
      <p>For an events product, the <Link href="/blog/event-ticketing-requirements">ticketing requirements checklist</Link> adds the inventory, payment and organizer scenarios to include in this brief.</p>
    </> },
    { id: "cost", title: "Estimate complexity and operating cost", body: <>
      <p>Use the workflow to ask for an estimate that names assumptions. Cost depends on how many roles and state changes the app needs, how many systems it must integrate, what data it will migrate and which risks the team has to manage. A small number of screens can still involve significant work behind the scenes.</p>
      <p>Include build, hosting, third-party charges, monitoring, backup and ongoing support. Ask which costs change with usage and what happens during peak activity. If a payment or identity integration is uncertain, fund a short discovery task to verify behaviours and responsibilities before requesting a fixed estimate.</p>
      <p>Separate optional expansion from a reliable first release. For the booking example, an MVP might cover event selection, payment status, booking confirmation and a basic organiser view. A later phase might add reporting, discounts or more venues. The first release still needs support for expected failures and a person responsible for them.</p>
      <h3>Make the risks visible in the estimate</h3>
      <ArticleTable caption="Questions to resolve before fixing the budget" columns={["Risk", "Discovery evidence", "Effect on scope"]} rows={[
        ["Unclear migration", "Sample records, volume, formats and error cases", "Estimate mapping, cleanup and verification separately"],
        ["Unfamiliar provider", "Test account and verified limits or documented gaps", "Reserve effort for integration and exception testing"],
        ["Uneven usage", "Likely peak periods and a representative transaction", "Set load expectations and a monitoring plan"],
        ["Manual approvals", "Named owner and turnaround agreed with operators", "Keep human review and status changes in the workflow"],
      ]} />
      <p>Ask the team to break work into slices it can demonstrate. If one quote assumes that customer records are clean and another includes reconciliation, ask them to estimate the same migration. Compare the remaining uncertainty and the plan for resolving it. Put infrastructure and support into recurring operating lines so the build estimate remains easy to compare.</p>
    </> },
    { id: "technology", title: "Choose technology around the work", body: <>
      <p>Choose a frontend based on required interaction and publishing. A content-led route can be delivered as HTML and enhanced for a few actions. A logged-in workspace with persistent filters, alerts or live updates can justify a component-based frontend. The backend usually owns rules, access checks and records that must survive a browser session.</p>
      <p>Compare where the data lives, which managed services reduce operating work, who will maintain the stack and how it can be changed. Ask for a deployment and monitoring plan alongside framework choices. When deciding how to deliver public and interactive pages, refer to the <Link href="/blog/react-vs-traditional-web-development">React and document-led development comparison</Link>. <a href="https://aws.amazon.com/architecture/well-architected/">AWS Well-Architected guidance</a></p>
      <h3>Ask for a small proof before a big commitment</h3>
      <p>Prototype the hardest workflow with representative data. Verify it with an intended user and someone who will support it. Use the findings to confirm the architecture and update the scope, including the edge cases the prototype exposed.</p>
      <p>For the booking scenario, take two useful paths through the prototype. In one, an attendee pays and receives confirmed status. In the other, the provider has not yet reported an outcome. Ask the attendee what they believe has happened and the organiser what they need to act on the support request. Use that feedback to decide what status and history both roles need.</p>
      <p>Keep service boundaries open long enough to validate ownership. A managed identity service may reduce some maintenance, while a separate custom interface may be needed for the business-specific workflow. Write down where data can be exported, what provider credentials staff need and who can resolve account errors. These details help the next team run the application.</p>
    </> },
    { id: "delivery", title: "Deliver in stages with clear acceptance", body: <>
      <ol>
        <li><strong>Discovery:</strong> agree on the user problem, roles, data, dependencies and evidence for success.</li>
        <li><strong>Prototype:</strong> test a representative path and one important exception before building the full product.</li>
        <li><strong>Build:</strong> complete a small end-to-end workflow and review it with the people who will use it.</li>
        <li><strong>Release:</strong> verify access, data migration, errors, monitoring, backups and ownership before opening it.</li>
        <li><strong>Operate:</strong> give staff a way to handle exceptions and review what the initial release revealed.</li>
      </ol>
      <p>Confirm who makes changes after launch, who receives alerts and how the company recovers if a release causes a problem. Define acceptance around user outcomes and recovery, using observable tests. One well-understood workflow gives you a sound basis for pricing and for adding more later. <a href="https://www.gov.uk/service-manual/agile-delivery">GOV.UK agile delivery guidance</a></p>
      <h3>Make launch criteria explicit</h3>
      <p>Give operational staff a shortlist of actions to verify. They should be able to find the correct record, see why an expected workflow is pending and identify who can resolve it. Practice restoring an appropriate test backup and verify which data must be reconciled afterward. Use a release checklist to capture account access, operating instructions, known limitations and review dates.</p>
      <p>For the first weeks of operation, review completed tasks, support volume and unresolved exceptions together. If staff are compensating for a repeated problem outside the app, investigate whether it belongs in the product’s next increment. Use those findings to prioritise new capabilities and to update the cost estimate for operating the application.</p>
    </> },
  ],
  faq: [
    { question: "What belongs in the first release of a web application?", answer: "Choose one useful workflow and include the roles, failure handling and administrative steps needed to support it. Test the complete task with people who will use or operate it." },
    { question: "Which technology stack should I choose for a web application?", answer: "Choose around data, integrations, interaction, support and team experience. Prototype the riskiest requirement and confirm how the product will deploy and operate." },
    { question: "What drives web application development cost?", answer: "Roles, complex workflows, integrations, migrations and reliability requirements affect build cost. Hosting, support, provider charges and maintenance affect the cost of keeping the application running." },
  ],
};
