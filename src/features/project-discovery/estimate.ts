export const projectKinds = {
  Website: "website-development",
  "Web application": "web-application-development",
  "E-commerce": "ecommerce-development",
  "AI automation": "ai-automation",
} as const;

export const options = {
  design: ["Custom visual design", ""],
  cms: ["Content editor", "CMS plan and plugin renewals"],
  migration: ["Move existing content or data", ""],
  roles: ["Sign-in and user permissions", "Identity provider usage"],
  database: ["Database and admin dashboard", "Database storage and backups"],
  payments: ["Online payments", "Payment processing fees"],
  bookings: ["Bookings and registration", ""],
  qr: ["QR tickets and check-in", ""],
  email: ["Email notifications", "Transactional email usage"],
  integrations: ["Connect another system", "Third-party subscriptions or API usage"],
  maintenance: ["Ongoing maintenance", "Updates and support"],
  urgent: ["Fixed launch deadline", ""],
} as const;

export type Kind = keyof typeof projectKinds;
export type Feature = keyof typeof options;
type Range = readonly [number, number];
type ApprovedRates = {
  currency: "INR" | "USD" | "AED";
  base: Record<Kind, Range>;
  additionalLayout: Range;
  features: Record<Feature, Range>;
};

// Only populate a complete rate card after written business approval.
const approvedRates: ApprovedRates | null = null;

export function estimate(kind: Kind, layouts: number, features: Feature[], rates: ApprovedRates | null = approvedRates) {
  const selected = [...new Set(features)];
  const recurring = ["Hosting and domain renewal", ...selected.map(key => options[key][1]).filter(Boolean)];
  const summary = [kind, layouts + (layouts === 1 ? " layout" : " layouts"), "Responsive build", ...selected.map(key => options[key][0])].join(" · ");
  if (!rates) return { summary, recurring, range: null };
  const total = (end: 0 | 1) => rates.base[kind][end] + (layouts - 1) * rates.additionalLayout[end]
    + selected.reduce((cost, key) => cost + rates.features[key][end], 0);
  const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: rates.currency });
  return { summary, recurring, range: money.format(total(0)) + " – " + money.format(total(1)) };
}
