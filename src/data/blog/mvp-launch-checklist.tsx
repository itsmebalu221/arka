import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const mvpLaunchChecklist: ArticleContent = {
  intro: <p>An MVP launch checklist starts with a decision you want to make after the pilot. If the question is whether customers can submit a usable service request by themselves, measure completion of that task and the time staff spend fixing incomplete requests. A short pilot with the right users gives you evidence about the workflow.</p>,
  sections: [
    {
      id: "before",
      title: "Choose the cohort and success criteria",
      body: <>
        <p>Invite a group you can support directly. Record their roles, how you will obtain consent for feedback, who can invite or remove people and which records can be deleted afterwards. State the condition that makes the experiment useful, such as several test users completing the task without a staff member taking over.</p>
        <p>Assign one person to confirm the readiness checks and one contact for reports. Put the first test date in the team calendar so operations, engineering and the pilot users have a shared window.</p>
      </>,
    },
    {
      id: "rehearsal",
      title: "Rehearse the complete journey",
      body: <>
        <ArticleTable caption="Rehearse the complete journey worksheet" columns={["Check","What should happen"]} rows={[
          ["New invite","The link opens the correct account and expires according to the pilot rules."],
          ["Main task","The user completes the task on a phone, sees confirmation and can find the result again."],
          ["Staff handoff","An assigned teammate sees the correct queue and can resolve an exception."],
          ["Recovery","A rejected upload, unavailable integration or lost invite has a clear next step."],
          ["Access boundaries","A user sees only records they are permitted to open."],
        ]} />
        <p>Use synthetic pilot records in rehearsal. Keep sample email addresses and test data separate from the live customer list. Verify that monitoring captures the important event without storing customer notes or personal fields in analytics.</p>
      </>,
    },
    {
      id: "launch",
      title: "Agree on a pause and rollback procedure",
      body: <>
        <p>Define what should pause invitations. Examples include requests losing attachments, a permission issue, or the review queue failing to update. Record who can turn off new sign-ups, who can verify a restore and how pilot users will be notified if manual processing is needed.</p>
        <p>During the first invitations, keep a staff member available to compare system records with the actual outcome. Start by confirming a successful journey and a handled failure in production before inviting the full cohort.</p>
      </>,
    },
    {
      id: "after",
      title: "Use the results to choose the next release",
      body: <>
        <p>Review completions, abandonments, manual steps, support requests and the observations that explain them. If staff repeatedly have to repair the same submission, improve the form and retest before adding unrelated screens. Record each decision as fix, defer or expand with an owner and a next test.</p>
        <p>Before budgeting for the follow-up, review <Link href="/blog/mvp-development-cost-india">what changes MVP development cost</Link> and estimate the next workflow against the evidence you collected.</p>
      </>,
    },
  ],
  faq: [
    { question: "Should an MVP be publicly available on day one?", answer: "An invited pilot is enough when you need feedback on a defined workflow and the team has limited support capacity. Widen access when the task and exception handling are working reliably." },
    { question: "What is the minimum launch tracking?", answer: "Count the start, successful outcome and major error states for the core task. Collect qualitative feedback through a separate channel with permission." },
  ],
};
