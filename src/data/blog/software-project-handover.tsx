import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const softwareProjectHandover: ArticleContent = {
  intro: <p>Ask the incoming team to deploy a small change in a test environment while the outgoing team observes. That rehearsal reveals missing access, undocumented setup steps and hidden dependencies before the support contract changes hands.</p>,
  sections: [
    {
      id: "example",
      title: "Find the owner of each account",
      body: <p>Start with the domain and hosting, then follow the application through its database, email provider, payment service, monitoring and scheduled tasks. Record who controls billing and account recovery. A developer may be able to publish code while the renewal notices still go to a former contractor.</p>,
    },
    {
      id: "worksheet",
      title: "Collect evidence for each handover item",
      body: <ArticleTable
        caption="Team handover worksheet"
        columns={["Item","What to demonstrate"]}
        rows={[
          ["Source code","The incoming team can identify the version running in production"],
          ["Environment","A clean setup starts with test data and documented configuration"],
          ["Background work","A scheduled job runs and its failure reaches the right person"],
          ["Recovery","A test backup can be restored into an isolated environment"],
          ["Support","A named person can triage an urgent report"],
        ]}
      />,
    },
    {
      id: "review",
      title: "Rehearse a release across time zones",
      body: <>
        <p>For a US product owner working with an overseas team, put the rehearsal and rollback decision on the calendar in both time zones. Choose a reversible change such as a revised confirmation message. Ask the new team to prepare it, deploy to staging, verify the workflow and restore the earlier version.</p>
        <p>Keep a short issue log. For example, a successful deployment with a missing confirmation email may indicate that the queue worker has a separate release process. Assign that gap to an owner and repeat the failed step before accepting handover.</p>
      </>,
    },
  ],
  faq: [
    {
      question: "Do we need to move every account?",
      answer: <p>Review ownership first. A company-controlled account may only need updated roles. For a supplier-owned account, agree how to transfer the service, data and billing while keeping operations running.</p>,
    },
    {
      question: "When should the old team’s access end?",
      answer: <p>Agree on a transition date and support window. Confirm the incoming team can operate and recover the service, then remove obsolete access and check that automated jobs still run.</p>,
    },
  ],
};
