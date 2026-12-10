import { AppWindow, Cloud, CodeXml, MousePointer2, ShoppingBag, Smartphone, TrendingUp, Workflow } from "lucide-react";

export const services = [
  {
    slug: "website-development", name: "Website Development", icon: AppWindow,
    short: "Fast, distinctive websites that make the right first impression.",
    description: "ARKA Technospace builds and redesigns business websites with clear service pages, editable content and a straightforward path to enquiry.",
    outcomes: [
      { title: "Tell a clearer story", body: "Plan a site structure around what visitors need to know, with focused landing pages and clear paths to enquiry." },
      { title: "Go live with a solid foundation", body: "Build responsive, accessible pages with careful image handling, semantic markup and search-friendly rendering." },
      { title: "Publish on your terms", body: "Connect a CMS when your team needs to manage content, and define reusable page sections for common updates." },
    ],
    scope: "Marketing websites, company sites, landing pages, redesigns and content migrations.",
  },
  {
    slug: "web-application-development", name: "Web Application Development", icon: CodeXml,
    short: "Purpose-built platforms that turn complex work into simpler workflows.",
    description: "ARKA Technospace builds custom web applications, including startup MVPs, customer portals and internal tools. Start with the workflow users need to complete.",
    outcomes: [
      { title: "Define the core workflow", body: "Map user roles and essential journeys to decide what belongs in the first release." },
      { title: "Design for everyday use", body: "Make dashboards, search, uploads and collaboration easy to navigate, including slow connections and empty states." },
      { title: "Plan for change", body: "Define an API and data model that can evolve as the team adds roles, integrations and new workflows." },
    ],
    scope: "SaaS products, dashboards, customer portals, internal tools and custom integrations.",
  },
  {
    slug: "ecommerce-development", name: "E-commerce Solutions", icon: ShoppingBag,
    short: "Online stores designed around how people discover, decide and buy.",
    description: "Create a storefront with clear product discovery and a straightforward checkout, backed by tools that fit how your team runs the business.",
    outcomes: [
      { title: "Help people find the right product", body: "Shape collections, search, filters and product pages around the buying questions shoppers need answered." },
      { title: "Simplify the path to payment", body: "Design a responsive cart and checkout and connect payment providers appropriate to your market." },
      { title: "Support day-to-day operations", body: "Plan catalog ownership, stock updates, fulfilment and order management before launch." },
    ],
    scope: "Catalogs, direct-to-consumer stores, checkout integrations and storefront redesigns.",
  },
  {
    slug: "mobile-app-development", name: "Mobile App Development", icon: Smartphone,
    short: "Considered mobile experiences built for everyday use.",
    description: "Create a mobile app that feels at home on a phone and makes its most important tasks fast to complete.",
    outcomes: [
      { title: "Validate the smallest useful app", body: "Identify the people, devices and key moments the first release needs to support." },
      { title: "Choose a practical foundation", body: "Evaluate native and cross-platform options against device features, team skills and ongoing support." },
      { title: "Prepare for a real release", body: "Account for permissions, connectivity, accessibility, testing and app store submission early." },
    ],
    scope: "Consumer apps, companion apps, field tools and cross-platform products.",
  },
  {
    slug: "ui-ux-design", name: "UI/UX Design", icon: MousePointer2,
    short: "Clear, intuitive interfaces designed around people and their goals.",
    description: "Make complex products easier to understand and use through research, thoughtful interaction design and a coherent visual system.",
    outcomes: [
      { title: "Understand the people using it", body: "Review your existing experience, clarify user needs and prioritise friction across key journeys." },
      { title: "Try ideas early", body: "Use clickable prototypes and feedback to evaluate navigation, content and task flows before development." },
      { title: "Build a system that holds up", body: "Document responsive components, accessibility considerations and interaction states for a clean handoff." },
    ],
    scope: "UX audits, product design, responsive prototypes and design systems.",
  },
  {
    slug: "ai-automation", name: "AI and Business Automation", icon: Workflow,
    short: "Practical automation that gives your team time for higher-value work.",
    description: "ARKA Technospace builds workflow automation and internal AI tools for teams handling repetitive intake, approvals and data updates across systems.",
    outcomes: [
      { title: "Choose the right task", body: "Map a repetitive workflow, understand the inputs and agree on what a successful run looks like." },
      { title: "Build sensible controls", body: "Set clear rules for retries, exceptions and human approvals before expanding what gets automated." },
      { title: "Measure what matters", body: "Define how to evaluate results, track failures and monitor changes once the workflow is in regular use." },
    ],
    scope: "Workflow automation, data routing, document assistance and internal AI tools.",
  },
  {
    slug: "cloud-solutions", name: "Cloud Solutions", icon: Cloud,
    short: "Reliable infrastructure with a clear path from launch to scale.",
    description: "Plan hosting and deployments around how your product needs to run, with visibility into reliability, cost and operational ownership.",
    outcomes: [
      { title: "Select the right services", body: "Choose a hosting and data setup that meets your availability, operational and budget needs." },
      { title: "Make deployment repeatable", body: "Set up environments and release workflows so changes can be tested and shipped consistently." },
      { title: "Keep the product observable", body: "Plan logs, alerts, backup verification and recovery steps for the team that will operate the system." },
    ],
    scope: "Cloud readiness, hosting architecture, CI/CD, monitoring and migrations.",
  },
  {
    slug: "digital-marketing", name: "Digital Growth and SEO", icon: TrendingUp,
    short: "Search-ready foundations and clearer paths from discovery to enquiry.",
    description: "Improve how people find and understand your business through technical SEO, purposeful content structure and measurable conversion paths.",
    outcomes: [
      { title: "Make pages easier to discover", body: "Review redirects, indexing, internal links and the technical structure that search engines rely on." },
      { title: "Match content to intent", body: "Map common questions to useful, differentiated pages with wording your customers recognise." },
      { title: "Learn from real behaviour", body: "Plan measurement around meaningful actions such as enquiries, completed purchases or qualified sign-ups." },
    ],
    scope: "Technical SEO, search content planning, conversion audits and measurement setup.",
  },
];

