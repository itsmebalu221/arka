type ServiceBuyerContent = {
  title?: string;
  topics: { id: string; heading: string; answer: string; subtopic?: { heading: string; answer: string } }[];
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
        subtopic: { heading: "A first release for a service business", answer: "A customer submits a request and a coordinator assigns it. Test whether each can see the right status. Keep automatic scheduling for later if a coordinator can handle the pilot manually." } },
      { id: "customer-portals", heading: "Customer Portals and Internal Dashboards", answer: "A customer portal lets users sign in, see their own records and complete tasks such as uploading a document or checking a request. An internal dashboard helps staff manage that work with the right permissions, search and status information.",
        subtopic: { heading: "When does custom software make sense?", answer: "Try a standard tool with one real task first. Consider a custom application when staff must repeatedly re-enter data, share accounts or work around missing approvals. Define which system owns each record before connecting an API." } },
      { id: "web-app-cost", heading: "What Affects Web App Cost?", answer: "The estimate depends on how many user roles need distinct permissions, which systems must integrate, how much existing data must move, and what the first release includes. Testing an uncertain integration early helps clarify the scope." },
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
        subtopic: { heading: "Keeping important URLs", answer: "Keep valuable URLs where they still fit the site. When a path changes, plan a permanent redirect to its closest equivalent and check the redirect and sitemap after launch." } },
      { id: "website-development-cost", heading: "What Affects Website Development Cost?", answer: "Estimates depend on the number of unique templates, the readiness of copy and images, CMS and integration needs, and the amount of content to migrate. Separate the build estimate from ongoing hosting, software and support costs." },
      { id: "cms-handover", heading: "CMS Handover and Content Ownership", answer: "Decide who owns the domain, hosting, CMS and analytics accounts. If the project includes a CMS, plan a handover for editing common pages, publishing content, checking enquiries and arranging future updates." },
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
      { id: "workflows", heading: "Workflows We Can Automate", answer: "Start with a repeatable task such as routing an enquiry, sending an approval request, syncing data between tools, or preparing a document for review. Map the inputs, which tools the task uses, and who handles exceptions." },
      { id: "when-to-use-ai", heading: "When Does a Workflow Need AI?", answer: "Use rules when the inputs and decisions are predictable. Consider AI when the workflow needs to interpret varied text or documents, and when you can test the output and send uncertain or consequential decisions to a person." },
      { id: "automation-cost", heading: "What Affects Automation Cost?", answer: "The estimate depends on the systems involved, how they expose their data, the number of exception paths, and requirements for privacy and human review. A pilot on one workflow helps reveal the work needed before you expand it.",
        subtopic: { heading: "Planning approvals across offices", answer: "For a Dubai team working with overseas colleagues, agree which local working hours apply to escalation timers, who covers a handover and how a bilingual enquiry reaches the right reviewer." } },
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
      { question: "What affects the cost and launch date?", answer: "Product data quality, variations, shipping rules and payment approvals affect the schedule. Test a sample import and a complete order before scheduling the full migration." },
      { question: "Do we need a custom checkout?", answer: "Start by testing the standard checkout against the way your customers pay. Consider extra development when pricing, approvals or fulfilment rules cannot fit that flow." },
    ],
    topics: [
      { id: "catalogues-and-search", heading: "Product Catalogues and Search", answer: "Organise the catalogue around how customers find and compare products. Set up collections, search, filters and product pages using the categories, variants and attributes customers need to make a choice." },
      { id: "checkout-and-payment", heading: "Checkout and Payment Integration", answer: "Plan the checkout around the payment methods, shipping details and confirmation your customers need. Test the cart and payment flow on mobile, including a declined payment and a successful order." },
      { id: "stock-and-orders", heading: "Stock and Order Management", answer: "Agree on where stock is updated and who owns the catalogue. Define how paid orders reach fulfilment, how staff handle exceptions, and how inventory changes appear in the storefront." },
    ],
  },
};
