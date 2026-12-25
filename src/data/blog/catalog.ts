import { growthArticles } from "./growth-catalog";

export const blogCategories = {
  "website-development": "Website development",
  ecommerce: "E-commerce",
  "software-development": "Software development",
  "startup-mvp": "Startup MVPs",
  "event-ticketing": "Event ticketing",
  "ui-ux-design": "UI/UX design",
  "ai-automation": "AI and automation",
} as const;

export type ArticleMetadata = {
  state: "draft" | "review" | "published";
  publishedOn?: string;
  modifiedOn?: string;
  author?: { name: string; url: string };
  sources?: readonly { title: string; url: string }[];
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: keyof typeof blogCategories;
  coverAlt: string;
  service: string;
  cta: string;
  related: readonly string[];
  reviewedOn: string;
};

const catalog = [
  ...growthArticles,
  {
    slug: "website-development-cost",
    title: "How Much Does It Cost to Build a Website?",
    seoTitle: "Website Development Cost in India: A Scope-Based Guide",
    description: "Compare one-time and ongoing website costs in India and use a practical scope worksheet to evaluate development quotes.",
    category: "website-development",
    coverAlt: "Website budget worksheet with columns for build costs, recurring costs and support",
    service: "website-development",
    cta: "Share your scope for an estimate",
    related: ["choose-website-development-company", "website-design-for-small-business", "website-maintenance-cost-india", "bilingual-website-development-dubai"],
    state: "published", modifiedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
  },
  {
    slug: "custom-website-vs-wordpress",
    title: "Custom Website Development vs WordPress",
    seoTitle: "Custom Website Development vs WordPress: How to Choose",
    description: "Compare a conventional WordPress site, custom WordPress and a custom frontend by editing, integrations, maintenance and ownership.",
    category: "website-development",
    coverAlt: "Comparison worksheet with columns for WordPress, custom WordPress and a custom frontend",
    service: "website-development",
    cta: "Discuss your publishing requirements",
    related: ["website-development-cost", "react-vs-traditional-web-development"],
    state: "published", modifiedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
  },
  {
    slug: "choose-website-development-company",
    title: "How to Choose the Right Website Development Company",
    seoTitle: "How to Choose a Website Development Company",
    description: "Compare website development partners with a scorecard for scope, accessibility, ownership, launch and post-launch support.",
    category: "website-development",
    coverAlt: "Vendor proposal scorecard showing scope, accessibility, ownership and handover checks",
    service: "website-development",
    cta: "Send ARKA your project summary",
    related: ["website-development-cost", "website-redesign"],
    state: "published", modifiedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
  },
  {
    slug: "shopify-vs-custom-ecommerce",
    title: "Shopify vs Custom E-commerce Development",
    seoTitle: "Shopify vs Custom E-commerce Development: Which Fits?",
    description: "Compare a Shopify theme, headless Shopify and custom e-commerce across checkout, operations, integrations and cost of ownership.",
    category: "ecommerce",
    coverAlt: "Store planning board comparing Shopify themes, headless Shopify and custom commerce",
    service: "ecommerce-development",
    cta: "Discuss your store requirements",
    related: ["website-development-cost", "ecommerce-launch-checklist", "web-application-development-guide"],
    state: "published", modifiedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
  },
  {
    slug: "website-design-for-small-business",
    title: "Website Design for Small Businesses",
    seoTitle: "Website Design for Small Businesses: Pages and Priorities",
    description: "Plan a small-business website with the right pages, mobile enquiry paths, accessible content and a practical launch checklist.",
    category: "website-development",
    coverAlt: "Mobile business site preview beside a checklist for services, proof and enquiries",
    service: "website-development",
    cta: "Share your website and enquiry goals",
    related: ["website-development-cost", "modern-website-design-conversion"],
    state: "published", modifiedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
  },
  {
    slug: "modern-website-design-conversion",
    title: "What Makes a Modern Website Convert Visitors Into Customers?",
    seoTitle: "Modern Website Design That Turns Visits Into Enquiries",
    description: "Find landing-page friction, clarify the next step, improve form accessibility and measure which changes affect qualified enquiries.",
    category: "ui-ux-design",
    coverAlt: "Landing page review showing the offer, supporting proof, enquiry form and success confirmation",
    service: "ui-ux-design",
    cta: "Discuss your enquiry journey",
    related: ["website-design-for-small-business", "website-redesign"],
    state: "published", modifiedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
  },
  {
    slug: "web-application-development-guide",
    title: "Web Application Development: Process, Costs and Technologies",
    seoTitle: "Web Application Development: Process, Costs and Technology",
    description: "Scope a web application, define roles and workflows, compare technology choices, and plan the first release and its operating costs.",
    category: "software-development",
    coverAlt: "Web application scope board showing booking, payment confirmation and organiser review",
    service: "web-application-development",
    cta: "Bring one workflow to ARKA",
    related: ["mvp-development-cost-india", "customer-portal-requirements", "api-integration-requirements", "event-ticketing-requirements"],
    state: "published", modifiedOn: "2026-12-10",
    reviewedOn: "2026-12-10",
  },
  {
    slug: "ai-website-design",
    title: "How AI Is Changing Website Design and Development",
    seoTitle: "AI Website Design: Where It Helps and What to Review",
    description: "See where AI can assist website planning, layouts, copy and code, and how to review accuracy, accessibility and maintainability.",
    category: "ai-automation",
    coverAlt: "Website production board with AI-assisted drafts and human checks before release",
    service: "ai-automation",
    cta: "Discuss where AI fits in your project",
    related: ["workflow-automation-examples", "custom-website-vs-wordpress", "modern-website-design-conversion"],
    state: "published", modifiedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
  },
  {
    slug: "react-vs-traditional-web-development",
    title: "React vs Traditional Web Development: What Should Businesses Choose?",
    seoTitle: "React vs Traditional Web Development: How to Choose",
    description: "Compare document-led pages, client-side React and React frameworks by interaction, performance, publishing and maintenance.",
    category: "software-development",
    coverAlt: "Rendering comparison showing initial HTML and interactive behaviour for three delivery models",
    service: "web-application-development",
    cta: "Discuss your productâ€™s delivery approach",
    related: ["web-application-development-guide", "custom-website-vs-wordpress"],
    state: "published", modifiedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
  },
  {
    slug: "event-ticketing-requirements",
    title: "Event Ticketing and Seat Booking Requirements Checklist",
    seoTitle: "Event Ticketing and Seat Booking Requirements",
    description: "Scope event ticketing, assigned seats, participant access, payment status and organizer tools before commissioning an event platform.",
    category: "event-ticketing",
    coverAlt: "Event booking requirements board showing inventory, payment and organizer checks",
    service: "web-application-development",
    cta: "Discuss your event booking requirements",
    related: ["event-ticketing-platform-cost", "web-application-development-guide", "api-integration-requirements"],
    state: "published", modifiedOn: "2026-12-10",
    reviewedOn: "2026-12-10",
  },
  {
    slug: "website-redesign",
    title: "Website Redesign: Signs Your Business Needs a New Website",
    seoTitle: "Website Redesign: Signs, Scope and a Safe Launch Plan",
    description: "Decide whether to fix, refresh or redesign your site, then plan content migration, redirects, analytics and launch validation.",
    category: "website-development",
    coverAlt: "Website redesign worksheet comparing a targeted fix, a refresh and a rebuild",
    service: "website-development",
    cta: "Share the site and the problem to assess",
    related: ["website-migration-seo-checklist", "website-development-cost", "modern-website-design-conversion"],
    state: "published", modifiedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
  },
] as const satisfies readonly ArticleMetadata[];

type PublishedEntry = Extract<(typeof catalog)[number], { state: "published" }>;
export type BlogArticle = ArticleMetadata & Pick<PublishedEntry, "slug" | "related" | "state">;
export const blogArticles: readonly BlogArticle[] = catalog.filter(item => item.state === "published");
export type ArticleSlug = BlogArticle["slug"];

export function articlePath(slug: ArticleSlug) {
  return `/blog/${slug}`;
}

export function articleCover(slug: ArticleSlug) {
  return `/images/blog/${slug}.jpg`;
}
