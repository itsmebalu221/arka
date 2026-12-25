import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const softwareDevelopmentProposalChecklist: ArticleContent = {
  intro: <p>To compare software development proposals, send each vendor the same workflow brief and ask for the deliverables, assumptions, exclusions and acceptance criteria in writing. A list of features gives you a starting point. A demonstration of what users and staff can do after each milestone gives you a useful acceptance decision.</p>,
  sections: [
    {
      id: "same-input",
      title: "Give suppliers a comparable brief",
      body: <>
        <p>Describe the business outcome, user roles, current tools, required integrations and a fixed deadline if you have one. Attach a sketch or fictional record. Flag assumptions such as whether the supplier will receive access to a CRM sandbox. Give each vendor the same chance to question the brief.</p>
        <p>For an example purchasing app, say that staff submit a request, a manager approves it and finance exports a weekly list. Name the deferred features such as invoice scanning and multi-currency accounting so vendors quote the same release.</p>
      </>,
    },
    {
      id: "evaluate",
      title: "Check the parts included in the quote",
      body: <>
        <ArticleTable caption="Check the parts included in the quote worksheet" columns={["Proposal line","Question to ask"]} rows={[
          ["Discovery","Which uncertainties will be resolved, and what can we use if we stop after discovery?"],
          ["Build","Which workflows, browsers, data volumes and user roles are in scope?"],
          ["Milestones","Who approves each demonstration, and what happens if an acceptance test fails?"],
          ["Ongoing costs","Which accounts and usage bills will we pay directly?"],
          ["Handover","Who controls the repository, domain, infrastructure and credentials?"],
        ]} />
        <p>Ask for worked examples of what would count as a change request. A new department workflow can be separately estimated. A promised export failing to preserve the agreed fields should be considered against the original acceptance criteria.</p>
      </>,
    },
    {
      id: "remote",
      title: "Agree on how a remote team will work",
      body: <>
        <p>For a US startup evaluating an overseas team, specify the overlap by time zone and account for daylight saving. Put recurring demos and decision deadlines in the calendar. Assign a buyer who can approve requirements during your local workday and an engineer who can respond to operational questions during launch.</p>
        <p>Ask how the team records decisions, shares progress and handles urgent issues outside agreed hours. If a key integration depends on a provider or another contractor, agree who obtains access and who resolves support tickets.</p>
      </>,
    },
    {
      id: "handover",
      title: "Plan for the day after launch",
      body: <>
        <p>Ask for a handover that includes account owners, deployment steps, a current backup and instructions for a restore. Agree on a point of contact and response windows. Ask the vendor to explain how third-party components are licensed and have qualified counsel review contract terms where needed.</p>
        <p>Score the proposals on clarity, relevant examples and readiness for handover. For build-versus-running cost comparisons, use the <Link href="/pricing">project pricing guide</Link>.</p>
      </>,
    },
  ],
  faq: [
    { question: "Should I ask for a fixed price?", answer: "Ask for a fixed scope and acceptance criteria first. Fixed bids are easier to compare when roles, dependencies and outputs are clear. Time-box a discovery phase when they are uncertain." },
    { question: "What should I ask to see in a demo?", answer: "Give the vendor one realistic workflow and one exception. Ask them to explain who can take each action, what gets recorded and where the team can see progress." },
  ],
};
