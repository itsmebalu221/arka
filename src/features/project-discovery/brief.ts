export const types = ["Website", "Web application", "E-commerce", "Mobile application", "AI automation", "Cloud solutions", "Custom software", "Not sure yet"] as const;
export const budgets = ["Under ₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "₹1,00,000–₹3,00,000", "₹3,00,000+", "Still deciding"] as const;
export const releases = ["MVP", "Complete product"] as const;
export const startingPoints = ["New development", "Existing project"] as const;
export const timelines = ["Immediate", "Within one month", "One to three months", "Exploring"] as const;

export const fieldLabels = {
  fullName: "Full name",
  email: "Email",
  whatsapp: "WhatsApp number (optional)",
  type: "Project type",
  problem: "Project details",
};
export type Field = keyof typeof fieldLabels;
export type Draft = Record<Field, string>;
export const emptyDraft: Draft = {
  fullName: "", email: "", whatsapp: "", type: "Not sure yet", problem: "",
};
