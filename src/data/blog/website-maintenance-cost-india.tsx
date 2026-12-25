import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const websiteMaintenanceCostIndia: ArticleContent = {
  intro: <p>Website maintenance cost in India is easier to budget when you separate annual renewals, planned upkeep and urgent support. Ask for the actual provider bills and a written list of included work before comparing annual maintenance contract (AMC) quotes. The same brochure site can cost more to maintain when it depends on several paid tools or needs frequent content changes.</p>,
  sections: [
    {
      id: "renewals",
      title: "List the accounts and renewal dates",
      body: <>
        <p>Start with the domain, hosting, CMS or website builder, plugins, email and any form or booking service. Record who controls the account and who receives renewal reminders. Note the standard renewal price, billing currency and tax treatment as shown on the invoice. A discounted initial year can make costs look lower than the second year.</p>
        <p>List services in the buyer’s name and services covered by the supplier. Confirm whether storage, traffic or form limits trigger a higher plan before signing a renewal.</p>
      </>,
    },
    {
      id: "upkeep",
      title: "Ask what the maintenance contract includes",
      body: <>
        <ArticleTable caption="Ask what the maintenance contract includes worksheet" columns={["Work","What to compare"]} rows={[
          ["Updates","Scheduled plugin, theme and dependency updates, and a test after each change."],
          ["Backups","Frequency, separate storage and evidence that someone can restore the site."],
          ["Content","Which pages, images or notices can be edited each month?"],
          ["Monitoring","Who receives uptime, broken form and expiring domain alerts?"],
          ["Incident support","Response window, covered hours and billing for unexpected work."],
        ]} />
        <p>A WordPress site generally needs a backup of both its files and database. A custom static site may need repository and deployment access plus separate backups of the CMS or backend data. Ask the maintainer to name everything needed for a restore.</p>
      </>,
    },
    {
      id: "example",
      title: "Compare two plans with the same scenario",
      body: <>
        <p>Imagine a five-page professional firm site with one enquiry form. Plan A includes hosting and plugin updates. Plan B adds a restore rehearsal and an approved form delivery test. Ask how each supplier would respond if new leads stopped reaching the inbox after an update, or if a renewal notice went to a former employee.</p>
        <p>Quote a fixed amount of monthly content work separately if the marketing team expects frequent changes. Request a separate estimate for redesigned pages, a CMS change or a new integration. Those are project decisions with their own scope.</p>
      </>,
    },
    {
      id: "budget",
      title: "Keep a simple annual worksheet",
      body: <>
        <p>Add annual renewals, scheduled maintenance, planned content work and a reserve for incidents outside the plan. Write down the response time, the owner and the evidence you expect each quarter. Keep licence and account details with the website handover so another maintainer can take over.</p>
        <p>Separate this worksheet from the initial design estimate. Compare <Link href="/blog/website-development-cost">website development costs in India</Link> for the initial build and <Link href="/blog/website-migration-seo-checklist">website migration checks</Link> when changing platforms.</p>
      </>,
    },
  ],
  faq: [
    { question: "Can I maintain a small website myself?", answer: "You can if someone owns renewals, routine updates, backups and testing, and there is a plan for urgent problems. Check with your hosting or CMS provider to see which duties are already included." },
    { question: "How do I compare monthly and yearly quotes?", answer: "Use the same twelve-month scope. Confirm renewal amounts, included hours or edits, coverage windows and how incidents are billed." },
  ],
};
