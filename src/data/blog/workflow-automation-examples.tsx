import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const workflowAutomationExamples: ArticleContent = {
  intro: <p>Good workflow automation candidates have a repeated trigger, a clear rule and someone who can resolve exceptions. Start with one task your business already understands. Measure turnaround and manual effort before and after the change so you can decide whether to expand it.</p>,
  sections: [
    {
      id: "examples",
      title: "Compare three workflows a small team can pilot",
      body: <>
        <ArticleTable caption="Compare three workflows a small team can pilot worksheet" columns={["Workflow","First version","Keep a human decision for"]} rows={[
          ["Enquiry routing","Assign submissions to the right team using service and location, then record the request.","Unclear categories, missing details and enquiries that need escalation."],
          ["Purchase approval","Send a request to the assigned approver and follow up when the deadline approaches.","Exceptions, spending overrides and reassignments."],
          ["Data sync","Send new order or contact records to a second system using a shared reference.","Conflicting records, duplicates and failed imports."],
        ]} />
        <p>Start by mapping what happens today. Who receives the request, what information is missing most often, and where can staff check the current state? Choose a workflow that finishes with a result the team can verify.</p>
      </>,
    },
    {
      id: "pilot",
      title: "Write the trigger, owner and fallback",
      body: <>
        <p>For an enquiry pilot, start when a form is accepted. Select a queue based on the service chosen, create one lead record and update staff. If the request falls outside a known service or an integration fails, assign it to a manual inbox with context. Keep a separate indicator for records that have been retried.</p>
        <p>For a UAE business sharing an approvals queue with another office, define which office’s working hours control reminders, who covers the queue at handover and how Arabic and English requests reach the correct reviewer. Confirm time zones and working schedules with the actual team.</p>
      </>,
    },
    {
      id: "rules",
      title: "Decide where interpretation is needed",
      body: <>
        <p>Use rules when a decision depends on a clear field, a range or a known status. Text classification can help suggest a category from an unstructured message if the team can review uncertain results. Keep approval for consequential decisions with the appropriately authorized person.</p>
        <p>Ask the developer to map data flow and define who can see inputs and outputs. Use test enquiries that include a missing field, a mixed-language message, a duplicate and a failed handoff. Rehearse a manual process before enabling a new workflow.</p>
      </>,
    },
    {
      id: "results",
      title: "Measure the pilot before expanding",
      body: <>
        <p>Record how long completed items take, how many are routed correctly and how often staff have to intervene. Look at exception handling as well as average time. If automated routing sends more requests to the wrong team, adjust the input or queue policy before adding volume.</p>
        <p>Use the <Link href="/blog/api-integration-requirements">API integration checklist</Link> for connections and the <Link href="/blog/admin-dashboard-requirements">admin dashboard guide</Link> when staff need an exception queue.</p>
      </>,
    },
  ],
  faq: [
    { question: "Which process should I automate first?", answer: "Pick a frequent, bounded workflow with a clear owner, stable inputs and a manual fallback. Compare the baseline effort with the work needed to run and maintain it." },
    { question: "What should I bring to an automation consultation?", answer: "Bring the steps, tools, roles, example inputs, known exceptions and one measurable goal. Use only synthetic or appropriately cleared sample data." },
  ],
};
