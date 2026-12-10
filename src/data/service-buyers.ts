type ServiceBuyerContent = {
  title: string;
  problems: string;
  deliverables: string[];
  estimate: string;
  handover: string;
  project: { slug: string; context: string };
  questions: { question: string; answer: string }[];
};

export const serviceBuyerContent: Partial<Record<string, ServiceBuyerContent>> = {
  "web-application-development": {
    title: "Custom Web Application Development",
    problems: "Bring us a product idea, a process held together by spreadsheets, or an existing application your team needs to extend. We’ll identify the first workflow worth building and which parts can wait until you’ve tested it with real users.",
    deliverables: [
      "A first-release scope covering user roles, one complete workflow, acceptance criteria and excluded features.",
      "A responsive browser interface, API and data model, with account access and integrations where required.",
      "A staging release and agreed tests for successful actions, errors, and the staff workflow that supports users.",
    ],
    estimate: "Role and permission rules, integrations, migrated records and reliability requirements drive the estimate. A first release is easier to price once the team agrees on the core workflow and confirms the most uncertain integration in a test environment.",
    handover: "Agree on repository and deployment access, environment setup, key data and API decisions, and the owner of support and updates. The project scope specifies which handover materials and support are included.",
    project: { slug: "strangerloop", context: "ARKA built the frontend and backend for StrangerLoop, including account and anonymous entry, the matching queue and real-time text chat." },
    questions: [
      { question: "Can you scope an MVP before building it?", answer: "Yes. Begin with the user, the action they need to complete and how you’ll tell whether the release works. We’ll use that to define a first release and identify what needs testing before a full build." },
      { question: "Can you work on an existing application?", answer: "Share the current stack, repository access arrangements and the workflow that needs improvement. An initial review can establish which parts can be extended and what needs to be tested before changes go live." },
      { question: "What should I bring to a consultation?", answer: "A short account of who uses the product, what they need to accomplish, the systems it must connect to and any hard deadline. A sketch or a description is enough to start." },
    ],
  },
  "website-development": {
    title: "Business Website Development",
    problems: "A business website should help prospects find the right service, see relevant proof and contact the team. We can scope a new site, redesign a hard-to-update site or move existing content while preserving important URLs.",
    deliverables: [
      "A page and content plan with clear service pages, case studies and a tested enquiry route.",
      "Responsive templates, selected editing tools, page metadata, canonical URLs and a sitemap.",
      "A launch checklist covering mobile and keyboard use, forms, old URL redirects and content review.",
    ],
    estimate: "The number of unique templates, readiness of copy and imagery, CMS requirements, integrations and migrations all affect cost and timing. Compare the build and first-year operating costs separately, and agree who supplies and approves the content.",
    handover: "Define who owns the domain, hosting, CMS and analytics access. Where the scope includes a CMS, handover can cover publishing and editing common pages, checking enquiries, and arranging future updates.",
    project: { slug: "rraynex", context: "ARKA’s Rraynex engagement covered website development and SEO for a manufacturer that needed to present its catalogue, facilities and company information online." },
    questions: [
      { question: "Can you redesign a site and retain its search URLs?", answer: "We can inventory important URLs, preserve them where appropriate and plan permanent redirects where paths change. The launch checklist should verify the URL list and sitemap on the new site." },
      { question: "Will my team be able to update the site?", answer: "We can include a CMS when publishing frequently is part of the scope. Tell us who will edit the site and the content they need to change so we can choose the right setup." },
      { question: "Can I get an estimate before the pages are written?", answer: "We can discuss a preliminary scope from a page list and examples, then confirm what copy, imagery and migration work the estimate includes." },
    ],
  },
  "ai-automation": {
    title: "AI and Business Workflow Automation",
    problems: "Start with a repetitive task your team already understands, such as routing an enquiry, reconciling updates between tools or preparing documents for review. Define how the workflow works today, who handles exceptions and what would count as improvement.",
    deliverables: [
      "A workflow map with inputs, actions, owners and the cases that need approval or manual handling.",
      "A pilot connecting the agreed systems, using rules for predictable steps and AI only where it can be evaluated.",
      "Tests for retries, permission limits and exceptions, plus instructions for monitoring or reverting the workflow.",
    ],
    estimate: "The number and quality of integrations, access to sample data, exception handling and privacy requirements affect the estimate. A pilot across one workflow helps surface these dependencies before expanding.",
    handover: "Agree on credentials and access, where processing and review happen, who owns each exception, and how staff can pause or resume the automation.",
    project: { slug: "elysian-hitam", context: "Elysian shows a related workflow challenge. ARKA built participant-specific booking and integrated payment for multiple events. The case documents web application and payment work." },
    questions: [
      { question: "Does every workflow need AI?", answer: "Rules are a good fit for predictable routing, checks and integrations. AI can help with ambiguous text or documents if the output has measurable acceptance criteria and a route to human review." },
      { question: "How do we start small?", answer: "Choose a repetitive task with clear inputs and a named owner. Record the baseline for effort and errors, agree which exceptions need review, and try a controlled pilot." },
      { question: "Can we keep using our current tools?", answer: "Often. We first confirm the available APIs, permissions and data flows. Those constraints determine whether the tools can be connected directly or need a different approach." },
    ],
  },
};
