import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const apiIntegrationRequirements: ArticleContent = {
  intro: <p>A usable API integration brief covers what moves between systems, which system owns each field, how updates are authenticated and what staff do when a record fails. Ask suppliers to test a sample in a sandbox before they quote a full migration or ongoing sync.</p>,
  sections: [
    {
      id: "flow",
      title: "Write the source, destination and trigger",
      body: <>
        <p>Suppose an enquiry form creates a lead in a CRM. The website owns the initial enquiry and the CRM owns follow-up status. If the email already exists, decide whether to create a new enquiry against the same contact or update an existing lead. Both choices affect reporting and how staff spot repeat interest.</p>
        <p>List the policies for create, update and delete actions separately. Include which fields are essential, which can be empty, how the systems identify the same record and who can correct errors.</p>
      </>,
    },
    {
      id: "dependencies",
      title: "Ask the provider about these limits",
      body: <>
        <ArticleTable caption="Ask the provider about these limits worksheet" columns={["Dependency","Evidence to request"]} rows={[
          ["Access","Test account, allowed permissions and how the production account will be approved."],
          ["Contract","Sample requests, responses, identifiers and supported versions."],
          ["Limits","Rate limits, request size, quotas and expected operating volumes."],
          ["Delivery","Polling or webhooks, with published retry and ordering behavior."],
          ["Support","Contact owner, service notices and how version changes are communicated."],
        ]} />
        <p>Separate work for the initial import from ongoing sync. A one-off import may need cleaning, duplicate review and reconciliation. Continuous sync also needs handling for timeouts, delayed events and changes made in both systems.</p>
      </>,
    },
    {
      id: "failure",
      title: "Plan for repeated or missing events",
      body: <>
        <p>A payment provider may send the same confirmation more than once. Use a stable event or transaction reference to make repeats safe. When a connection drops after sending a request, check the destination before creating a second record. Define safe retry, stop and escalation rules for each case.</p>
        <p>Agree where integration health is recorded and how staff can see failed items without reading personal data in raw logs. Keep integration credentials in managed server configuration, and ask the provider what needs to happen if access is rotated.</p>
      </>,
    },
    {
      id: "tests",
      title: "Ask for acceptance evidence",
      body: <>
        <p>Run five examples using test data: new record, corrected record, repeated event, service unavailable, and a record that needs manual review. Compare a source report with the destination at the end. Ensure the vendor documents how staff can approve a re-run and which system wins after a correction.</p>
        <p>For checkout or ticket confirmations, use the <Link href="/blog/event-ticketing-platform-cost">event platform cost guide</Link> to make support and reconciliation visible in the same estimate.</p>
      </>,
    },
  ],
  faq: [
    { question: "Should we use polling or webhooks?", answer: "Use the option the provider supports for your required freshness. Polling needs a schedule and a way to track updates. Webhooks need duplicate handling and periodic reconciliation when events are missed." },
    { question: "What should I provide when requesting a quote?", answer: "Give provider documentation, examples with synthetic data, expected volume, desired freshness and the name of the person who owns failed records." },
  ],
};
