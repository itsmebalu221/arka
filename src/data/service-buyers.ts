import type { ArticleSlug } from "./blog/catalog";

type ServiceBuyerContent = {
  title?: string;
  topics: {
    id: string;
    heading: string;
    answer: string;
    subtopic?: { heading: string; answer: string };
    guides?: readonly ArticleSlug[];
    examples?: readonly string[];
  }[];
  deliverables?: string[];
  handover?: string;
  project?: { slug: string; context: string };
  questions?: { question: string; answer: string }[];
};

export const serviceBuyerContent: Partial<Record<string, ServiceBuyerContent>> = {
  "web-application-development": {
    title: "Custom Web Application Development",
    topics: [
      { id: "startup-mvp", heading: "What Goes Into a Startup MVP?", answer: "A startup MVP gives a defined group of users one complete workflow to try. Agree on who it serves, what those users need to accomplish, how you will test success, and which features can wait for a later release.",
        subtopic: { heading: "A first release for a service business", answer: "A customer submits a request and a coordinator assigns it. Test whether each can see the right status. Keep automatic scheduling for later if a coordinator can handle the pilot manually." },
        guides: ["mvp-launch-checklist", "mvp-development-cost-india"] },
      { id: "customer-portals", heading: "Customer Portals and Internal Dashboards", answer: "A customer portal lets users sign in, see their own records and complete tasks such as uploading a document or checking a request. An internal dashboard helps staff manage that work with the right permissions, search and status information.",
        subtopic: { heading: "When does custom software make sense?", answer: "Try a standard tool with one real task first. Consider a custom application when staff must repeatedly re-enter data, share accounts or work around missing approvals. Define which system owns each record before connecting an API." },
        guides: ["customer-portal-requirements", "admin-dashboard-requirements"] },
      { id: "web-app-cost", heading: "What Affects Web App Cost?", answer: "The estimate depends on how many user roles need distinct permissions, which systems must integrate, how much existing data must move, and what the first release includes. Testing an uncertain integration early helps clarify the scope.",
        subtopic: { heading: "What should a development quote include?", answer: "Ask each team to price the same set of workflows and list what is included in testing, deployment and handover. If you are working across time zones, agree on the review window and who can accept a release before the team quotes the schedule." },
        guides: ["software-development-proposal-checklist", "web-application-development-guide"] },
      { id: "api-integrations", heading: "API Development and Integrations", answer: "Start with the records that need to move between systems and name the system that owns each one. Test a real record in a sandbox, agree how to handle missing fields and duplicate events, and define who gets notified when a sync fails.",
        subtopic: { heading: "When do you need a custom API?", answer: "Add an API when another approved tool needs access to your application's data or actions. Define what it can access, how callers authenticate, and what response they receive if the request fails." },
        guides: ["api-integration-requirements"] },
      { id: "event-booking", heading: "Event Ticketing and Seat Booking", answer: "Choose whether attendees register, buy a pass, or reserve an assigned seat. For an assigned seat, decide when a hold expires and what happens if payment arrives late. For multiple events, define what each attendee can book and how staff check their registration.",
        examples: ["tedx-hitam", "elysian-hitam"],
        guides: ["event-ticketing-requirements", "event-ticketing-platform-cost"] },
    ],
    deliverables: [
      "A first-release scope covering user roles, one complete workflow, acceptance criteria and excluded features.",
      "A responsive browser interface, API and data model, with account access and integrations where required.",
      "A staging release and agreed tests for successful actions, errors, and the staff workflow that supports users.",
    ],
    handover: "Agree on repository and deployment access, environment setup, key data and API decisions, and the owner of support and updates. The project scope specifies which handover materials and support are included.",
    project: { slug: "strangerloop", context: "ARKA built the frontend and backend for StrangerLoop, including account and anonymous entry, the matching queue and real-time text chat." },
    questions: [
      { question: "Can you work on an existing application?", answer: "Share the current stack, repository access arrangements and the workflow that needs improvement. An initial review can establish which parts can be extended and what needs to be tested before changes go live." },
      { question: "What should I bring to a consultation?", answer: "A short account of who uses the product, what they need to accomplish, the systems it must connect to and any hard deadline. A sketch or a description is enough to start." },
    ],
  },
  "website-development": {
    title: "Business Website Development",
    topics: [
      { id: "websites-and-redesigns", heading: "New Websites and Redesigns", answer: "For a new website, start with the pages your buyers need to understand the offer, see relevant work and contact your team. For a redesign, review the existing content and important URLs before planning new templates or a migration.",
        subtopic: { heading: "What belongs on a small business website?", answer: "Start with a homepage, a page for each distinct service, relevant work or customer proof, and an enquiry page. Before launch, send a test enquiry from a phone and check where the team receives it." },
        guides: ["website-design-for-small-business", "website-redesign"] },
      { id: "website-development-cost", heading: "What Affects Website Development Cost?", answer: "Estimates depend on the number of unique templates, the readiness of copy and images, CMS and integration needs, and the amount of content to migrate. Separate the build estimate from ongoing hosting, software and support costs.",
        guides: ["website-development-cost", "website-maintenance-cost-india"] },
      { id: "cms-handover", heading: "CMS Handover and Content Ownership", answer: "Decide who owns the domain, hosting, CMS and analytics accounts. If the project includes a CMS, plan a handover for editing common pages, publishing content, checking enquiries and arranging future updates.",
        subtopic: { heading: "What should the editing walkthrough cover?", answer: "Have an editor update a service page, preview it on a phone, and check who can publish it. If the site has Arabic and English versions, also test the language switcher, right-to-left layouts and which editor approves each translation." },
        guides: ["custom-website-vs-wordpress", "bilingual-website-development-dubai"] },
      { id: "website-migration", heading: "Website Migration and Redirects", answer: "Keep useful URLs where they still fit. For each changed URL, map a permanent redirect to the closest equivalent, then test the redirects, internal links, canonical URLs and sitemap on the live site.",
        guides: ["website-migration-seo-checklist"] },
    ],
    deliverables: [
      "A page and content plan with clear service pages, case studies and a tested enquiry route.",
      "Responsive templates, selected editing tools, page metadata, canonical URLs and a sitemap.",
      "A launch checklist covering mobile and keyboard use, forms, old URL redirects and content review.",
    ],
    project: { slug: "rraynex", context: "ARKA’s Rraynex engagement covered website development and SEO for a manufacturer that needed to present its catalogue, facilities and company information online." },
    questions: [
      { question: "Can I get an estimate before the pages are written?", answer: "We can discuss a preliminary scope from a page list and examples, then confirm what copy, imagery and migration work the estimate includes." },
    ],
  },
  "ai-automation": {
    title: "AI and Business Workflow Automation",
    topics: [
      { id: "workflows", heading: "Workflows We Can Automate", answer: "Start with a repeatable task such as routing an enquiry, sending an approval request, syncing data between tools, or preparing a document for review. Map the inputs, which tools the task uses, and who handles exceptions.",
        subtopic: { heading: "How can lead routing and approvals work?", answer: "Send each enquiry to the owner for that service and give unassigned enquiries a fallback queue. For an approval, record the decision and give staff a way to reassign stalled requests without losing the history." },
        guides: ["workflow-automation-examples"] },
      { id: "when-to-use-ai", heading: "When Does a Workflow Need AI?", answer: "Use rules when the inputs and decisions are predictable. Consider AI when the workflow needs to interpret varied text or documents, and when you can test the output and send uncertain or consequential decisions to a person." },
      { id: "automation-cost", heading: "What Affects Automation Cost?", answer: "The estimate depends on the systems involved, how they expose their data, the number of exception paths, and requirements for privacy and human review. A pilot on one workflow helps reveal the work needed before you expand it.",
        subtopic: { heading: "Planning approvals across offices", answer: "For a Dubai team working with overseas colleagues, agree which local working hours apply to escalation timers, who covers a handover and how a bilingual enquiry reaches the right reviewer." } },
      { id: "crm-integration", heading: "CRM Integration and Data Sync", answer: "Choose which system owns contact and company details. Use a stable record ID to match updates, agree how to handle duplicates and test what happens when the CRM is unavailable. Give staff a way to retry failed updates and review records that could not be matched.",
        guides: ["api-integration-requirements"] },
    ],
    deliverables: [
      "A workflow map with inputs, actions, owners and the cases that need approval or manual handling.",
      "A pilot connecting the agreed systems, using rules for predictable steps and AI only where it can be evaluated.",
      "Tests for retries, permission limits and exceptions, plus instructions for monitoring or reverting the workflow.",
    ],
    handover: "Agree on credentials and access, where processing and review happen, who owns each exception, and how staff can pause or resume the automation.",
    project: { slug: "elysian-hitam", context: "Elysian shows a related workflow challenge. ARKA built participant-specific booking and integrated payment for multiple events. The case documents web application and payment work." },
    questions: [
      { question: "How do we start small?", answer: "Choose a repetitive task with clear inputs and a named owner. Record the baseline for effort and errors, agree which exceptions need review, and try a controlled pilot." },
      { question: "Can we keep using our current tools?", answer: "Often. We first confirm the available APIs, permissions and data flows. Those constraints determine whether the tools can be connected directly or need a different approach." },
    ],
  },
  "ecommerce-development": {
    deliverables: ["A catalogue plan covering variants, filters and content imports.", "A mobile checkout test plan for payments, confirmation and stock updates.", "An order handover covering fulfilment, cancellations and refunds."],
    handover: "Assign store, payment and hosting accounts to named owners. Walk through a test order and a refund with the people who will run the shop.",
    questions: [
      { question: "When can we schedule a store migration?", answer: "Confirm that payment accounts and shipping rules are ready, then test a sample product import and a complete order. Schedule the final inventory update and domain switch with the people who handle fulfilment." },
      { question: "Do we need a custom checkout?", answer: "Start by testing the standard checkout against the way your customers pay. Consider extra development when pricing, approvals or fulfilment rules cannot fit that flow." },
    ],
    topics: [
      { id: "catalogues-and-search", heading: "Product Catalogues and Search", answer: "Organise the catalogue around how customers find and compare products. Set up collections, search, filters and product pages using the categories, variants and attributes customers need to make a choice." },
      { id: "checkout-and-payment", heading: "Checkout and Payment Integration", answer: "Plan the checkout around the payment methods, shipping details and confirmation your customers need. Test the cart and payment flow on mobile, including a declined payment and a successful order." },
      { id: "stock-and-orders", heading: "Stock and Order Management", answer: "Agree on where stock is updated and who owns the catalogue. Define how paid orders reach fulfilment, how staff handle exceptions, and how inventory changes appear in the storefront.",
        guides: ["ecommerce-launch-checklist"] },
      { id: "store-development-cost", heading: "What Affects E-commerce Website Cost?", answer: "The estimate depends on catalogue quality, product variants, shipping regions, payment setup and whether orders need to connect to a stock or fulfilment system. Separate the launch quote from recurring costs such as platform subscriptions, apps and payment fees.",
        subtopic: { heading: "When does a store need custom development?", answer: "Test a sample order on a hosted platform such as Shopify. Look at custom development if trade pricing, approval steps or inventory rules cannot fit its supported checkout and integrations." },
        guides: ["shopify-vs-custom-ecommerce"] },
    ],
  },
};
