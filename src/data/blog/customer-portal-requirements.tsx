import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const customerPortalRequirements: ArticleContent = {
  intro: <p>A customer portal should help a signed-in person finish a repeatable job. Start with the action they need to take, the record they need to see and what staff do next. That is enough to scope a first release before choosing a framework.</p>,
  sections: [
    {
      id: "first-workflow",
      title: "Choose a workflow customers will use",
      body: <>
        <p>Consider a building maintenance provider. A tenant reports a problem, uploads a photo and checks the request status. A property manager can view requests for buildings they manage. The service desk needs to assign each request and see unresolved items. Those are separate tasks even if they share a record.</p>
        <p>List the records the customer already sends by email or phone. Replace one loop with a clear confirmation and next step. A library of invoices, messages and appointment tools can wait until there is a demonstrated need.</p>
      </>,
    },
    {
      id: "access",
      title: "Make the permissions explicit",
      body: <>
        <ArticleTable caption="Make the permissions explicit worksheet" columns={["Role","First release access"]} rows={[
          ["Requester","Create a request and view its own status and permitted attachments."],
          ["Customer manager","Review requests for its organization when the business grants that access."],
          ["Support operator","See assigned requests and record a decision. Keep internal notes restricted."],
          ["Administrator","Manage memberships and access removal. Record changes for later review."],
        ]} />
        <p>For contractors, consultants and partner offices, decide how users are invited and removed. Require the developer to demonstrate access with two separate test accounts and sample records. Review what happens to shared files when either account loses access.</p>
      </>,
    },
    {
      id: "documents",
      title: "Specify documents, messages and status",
      body: <>
        <p>Write a short state list your customers can understand: received, scheduled, waiting for information and closed. Give staff an owner for each waiting state. Decide what goes into a notification and what remains in the portal. If customer data is sensitive, prefer a short notice linking to the authenticated page over copying private details into email.</p>
        <p>Define supported file types and size limits based on real examples. Set an accountable owner for retention and deletion. Ask what a customer can export, how staff can find duplicates and how a corrected upload appears.</p>
      </>,
    },
    {
      id: "acceptance",
      title: "Agree on a demo before you ask for quotes",
      body: <>
        <p>Use a scenario: a customer opens a request, adds a photo and leaves. The service desk assigns it and asks a question. The same customer opens the status later and sees the reply. Run it in a phone browser and with a different account. Then try an expired invite and an unavailable file.</p>
        <p>If staff need a separate queue to make decisions, scope it with the <Link href="/blog/admin-dashboard-requirements">admin dashboard requirements guide</Link>. If a CRM already stores customer details, map the fields with the <Link href="/blog/api-integration-requirements">API integration checklist</Link>.</p>
      </>,
    },
  ],
  faq: [
    { question: "Should customers be able to sign up themselves?", answer: "Use invitations when access depends on an existing customer relationship or organization. Consider self-signup when the service is open and you can verify which records a new account may see." },
    { question: "What should be in a first portal quote?", answer: "Ask for one complete workflow, role boundaries, mobile design, acceptance tests, account setup, handover and any recurring costs." },
  ],
};
