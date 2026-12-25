import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const mvpDevelopmentCostIndia: ArticleContent = {
  intro: <p>To estimate MVP development cost in India, give each developer the same first workflow, user roles, integration requirements and acceptance tests. Ask for the build and the operating costs as separate figures. A quote for a public demo and one for a hosted product with real customer data can share the same screen count and cover very different work.</p>,
  sections: [
    {
      id: "scope",
      title: "Describe the first workflow in one sentence",
      body: <>
        <p>A repair business wants customers to submit a photo and follow the status. A coordinator sees new requests, assigns a technician and updates the status. For a pilot, the coordinator can email appointment times manually. Scheduling, messaging and automated invoicing become separately priced follow-ups.</p>
        <p>Write down who enters the request, who reviews it and what each person sees after completion. Include a bad photo upload, a rejected request and an applicant trying to open someone else’s record in the test criteria. Those cases let a developer quote an operational product.</p>
      </>,
    },
    {
      id: "cost-drivers",
      title: "What changes the estimate?",
      body: <>
        <ArticleTable caption="What changes the estimate? worksheet" columns={["Quote driver","What to ask each developer"]} rows={[
          ["Design","Does the quote include mobile states, empty views and error messages?"],
          ["Permissions","How many user roles and organizations must be kept separate?"],
          ["Integrations","Does the estimate include a sandbox test, limits and failure recovery?"],
          ["Data migration","What needs cleaning or mapping? Can we import a sample first?"],
          ["Release","Who owns hosting, acceptance testing, deployment and training?"],
        ]} />
        <p>An API someone has previously used can still be an unknown if your account lacks the required permissions. Ask the vendor to show their assumptions for each dependency and price discovery separately when access is uncertain.</p>
      </>,
    },
    {
      id: "recurring",
      title: "Separate one-time spending from operating costs",
      body: <>
        <p>Ask which currency and taxes the quote assumes. List hosting, storage, transactional email, payment processing and ongoing support separately. Ask who receives each bill, what usage band the estimate assumes and which charges grow with file uploads, transactions or messages.</p>
        <p>Set aside time for acceptance and feedback from the pilot group. Delayed approvals can affect delivery even when no additional features are requested. Use the <Link href="/tools/project-cost-estimator">project scope builder</Link> to record your layouts and integrations before the proposal call.</p>
      </>,
    },
    {
      id: "compare",
      title: "Compare two quotes for the same pilot",
      body: <>
        <p>Ask both vendors to price the repair workflow with a shared checklist: customer creates a request, coordinator assigns it, customer sees the new status, and each account can see only its own requests. Request one line for all later work and each exclusion. If the higher quote includes a real migration or a monitored rollout, compare those items separately before choosing.</p>
        <p>Keep a copy of the accepted scope, repository access and the deployment instructions. The <Link href="/blog/software-development-proposal-checklist">software proposal checklist</Link> gives you a way to record the handover before the build begins.</p>
      </>,
    },
  ],
  faq: [
    { question: "Can I get a usable estimate before I have designs?", answer: "Yes. Share workflow sketches, roles, example data and the acceptance tests you care about. Ask whether the quote includes design and how extra screens or revisions are handled." },
    { question: "Should I commission iOS and Android in the first release?", answer: "If a responsive browser flow covers the pilot, price it first. Ask separately about offline use, background notifications or hardware access if those are necessary to test your product." },
  ],
};
