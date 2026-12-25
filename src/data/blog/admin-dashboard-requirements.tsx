import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const adminDashboardRequirements: ArticleContent = {
  intro: <p>An admin dashboard should answer three operational questions: what needs attention, who owns it and what action can be taken next. Start from how staff make decisions. Use charts when a trend changes that decision or helps a manager plan staffing.</p>,
  sections: [
    {
      id: "workflow",
      title: "Design the queue before the charts",
      body: <>
        <p>In a purchase request app, an operations lead needs to find requests nearing a deadline, assign an approver and see why a request is waiting. Sit with a staff member while they do that job. Record the sorting rule they use and what they check in a spreadsheet or email first.</p>
        <p>Draw the empty state, the waiting state and a request that failed to sync. Choose a clear default such as oldest unassigned first. Provide a way to find a request by reference even after it moves to a different queue.</p>
      </>,
    },
    {
      id: "roles",
      title: "Define the staff actions and permissions",
      body: <>
        <ArticleTable caption="Define the staff actions and permissions worksheet" columns={["Screen","Required first-release action"]} rows={[
          ["Request list","Filter by status, owner and date; save a useful view if staff return to it often."],
          ["Request detail","Review fields, attachments and assignment history."],
          ["Approval","Approve, return for changes or decline, with the appropriate permission and reason."],
          ["Exception list","Show records that require manual follow-up and the last known result."],
          ["Audit history","Show who took an action and when, with a reference to the record."],
        ]} />
        <p>Decide whether someone can approve their own request and whether reassignment needs a manager. Ask for separate access to exports if they contain detailed or confidential records. Review what account removal does to the history of prior actions.</p>
      </>,
    },
    {
      id: "metrics",
      title: "Specify each number someone will act on",
      body: <>
        <p>Define pending requests with an exact status list. Separate open requests waiting on the customer from requests waiting on staff if ownership matters for your SLA. Set a date range and business time zone. Compare a small report to the underlying rows and agree who investigates if the totals drift.</p>
        <p>Dashboards often show fresh records alongside slow external data. Label when an external system was last updated so a staff member can distinguish a blank value from a delayed sync. For a connected system, use the <Link href="/blog/api-integration-requirements">API integration requirements</Link>.</p>
      </>,
    },
    {
      id: "release",
      title: "Test real work before rollout",
      body: <>
        <p>Create synthetic examples of a normal approval, a returned request, a temporary staff absence and an integration failure. Ask staff to process each without help. Watch what happens when a filter hides the case they expect or when an approval is made in another browser tab.</p>
        <p>Document which issues would block release. Bring a sample queue and the decision rules to a developer. Pair the internal tool with the <Link href="/blog/customer-portal-requirements">customer portal checklist</Link> when customers also need to see status.</p>
      </>,
    },
  ],
  faq: [
    { question: "Do we need a live dashboard?", answer: "Decide how quickly staff must react. A manual refresh or periodic sync may be enough for routine reports. A time-sensitive queue may require updates and visible stale-state handling." },
    { question: "Which dashboard feature should come first?", answer: "Build the list and the core action that completes one staff task. Add aggregate charts after you know which decisions they support." },
  ],
};
