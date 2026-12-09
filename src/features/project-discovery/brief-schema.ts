import { z } from "zod";
import { budgets, releases, startingPoints, timelines, types } from "./brief";

const text = (message: string) => z.string().trim().min(1, message).max(1200, "Use 1,200 characters or fewer.");
const project = z.object({ type: z.enum(types, {error: "Choose a project type."}) });
const description = z.object({
  problem: text("Describe the problem you want to solve."), features: text("Add the features you need or tell us you’re still deciding."),
  audience: text("Tell us who will use the product."),
});
const scope = z.object({
  budget: z.enum(budgets, {error: "Choose a budget range."}), release: z.enum(releases, {error: "Choose a first release."}),
  start: z.enum(startingPoints, {error: "Choose a starting point."}), existing: z.string().trim().max(1200),
});
const timing = z.object({ timeline: z.enum(timelines, {error: "Choose a timeline."}) });
const contact = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.string().trim().max(254).pipe(z.email("Enter a valid email address.")),
  whatsapp: z.string().trim().max(30).refine(v => /^\+?[\d ().-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, "")), "Enter a valid WhatsApp number with country code where applicable."),
  company: z.string().trim().max(120),
});
const hasContext = (v: z.infer<typeof scope>) => v.start !== "Existing project" || v.existing.length > 0;
const contextIssue = {path: ["existing"], message: "Describe the existing project or platform."};
export const stageSchemas = [project, description, scope.refine(hasContext, contextIssue), timing, contact] as const;
export const briefSchema = z.object({...project.shape, ...description.shape, ...scope.shape, ...timing.shape, ...contact.shape})
  .refine(hasContext, contextIssue)
  .transform(v => ({...v, existing: v.start === "Existing project" ? v.existing : ""}));
export type Brief = z.infer<typeof briefSchema>;
