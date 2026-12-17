import { z } from "zod";
import { budgets, releases, startingPoints, timelines, types } from "./brief";

const detail = z.string().trim().max(1200, "Use 1,200 characters or fewer.");

export const briefSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.string().trim().max(254).pipe(z.email("Enter a valid email address.")),
  whatsapp: z.string().trim().max(30).refine(
    v => v === "" || (/^\+?[\d ().-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ""))),
    "Enter a valid WhatsApp number with country code where applicable.",
  ).optional(),
  type: z.enum(types, {error: "Choose a project type."}).default("Not sure yet"),
  problem: detail.min(1, "Tell us a little about your project."),
  // Let visitors with the previous form already open finish their enquiries.
  features: detail.optional(),
  audience: detail.optional(),
  budget: z.enum(budgets).optional(),
  release: z.enum(releases).optional(),
  start: z.enum(startingPoints).optional(),
  existing: detail.optional(),
  timeline: z.enum(timelines).optional(),
  company: z.string().trim().max(120).optional(),
}).refine(
  v => v.start !== "Existing project" || Boolean(v.existing),
  { path: ["existing"], message: "Describe the existing project or platform." },
).transform(v => ({
  ...v,
  ...(v.existing !== undefined && v.start !== "Existing project" ? { existing: "" } : {}),
}));

export type Brief = z.infer<typeof briefSchema>;
