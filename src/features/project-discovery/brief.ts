export const types = ["Website", "Web application", "E-commerce", "Mobile application", "AI automation", "Cloud solutions", "Custom software"] as const;
export const budgets = ["Under ₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "₹1,00,000–₹3,00,000", "₹3,00,000+", "Still deciding"] as const;
export const releases = ["MVP", "Complete product"] as const;
export const startingPoints = ["New development", "Existing project"] as const;
export const timelines = ["Immediate", "Within one month", "One to three months", "Exploring"] as const;

export const stages = ["Project type", "Description", "Budget and scope", "Timeline", "Contact details"] as const;

export const fieldLabels = {
  type: "Project type", problem: "What problem should it solve?", features: "Which features are essential?",
  audience: "Who will use it?", budget: "Estimated budget (INR)", release: "First release",
  start: "Starting point", existing: "What are you building on?", timeline: "Target timeline",
  fullName: "Full name", email: "Email", whatsapp: "WhatsApp number", company: "Company name (optional)",
};
export type Field = keyof typeof fieldLabels;
export type Draft = Record<Field, string>;
export const emptyDraft: Draft = {
  type: "", problem: "", features: "", audience: "", budget: "", release: "", start: "",
  existing: "", timeline: "", fullName: "", email: "", whatsapp: "", company: "",
};
export const stageFields: Field[][] = [
  ["type"], ["problem", "features", "audience"], ["budget", "release", "start", "existing"],
  ["timeline"], ["fullName", "email", "whatsapp", "company"],
];

export const featurePrompts: Record<typeof types[number], string> = {
  Website: "For example, appointments, an article library or a content editor",
  "Web application": "For example, user roles, approvals or a dashboard",
  "E-commerce": "For example, inventory, checkout or order tracking",
  "Mobile application": "For example, offline access, camera capture or notifications",
  "AI automation": "Which tasks, tools and human approvals are involved?",
  "Cloud solutions": "Which workloads, integrations or migrations should we plan for?",
  "Custom software": "Which workflows or existing tools should it connect?",
};
