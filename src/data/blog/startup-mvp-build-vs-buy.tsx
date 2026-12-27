import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const startupMvpBuildVsBuy: ArticleContent = {
  intro: <p>Buy a capability when a standard product lets you test your idea with real users. Build the part that determines whether customers choose you. For a scheduling startup that distinction might put calendar reminders in a subscription and specialist matching in your own software.</p>,
  sections: [
    {
      id: "example",
      title: "Try the difficult booking first",
      body: <p>Imagine a marketplace where a customer needs two specialists at the same time. Ask a supplier to demonstrate how its booking tool handles one specialist cancelling. Can a coordinator replace that person while preserving the other appointment? If a human can resolve the rare exception during a pilot, record how long it takes.</p>,
    },
    {
      id: "worksheet",
      title: "Divide the first release",
      body: <ArticleTable
        caption="Build or buy worksheet"
        columns={["Capability","Pilot choice","Evidence to revisit it"]}
        rows={[
          ["Appointment reminders","Use the booking tool","Customers need multiple reminders with different instructions"],
          ["Specialist matching","Run a manual shortlist","Staff apply the same scoring rules repeatedly"],
          ["Replacement bookings","Test a custom screen","Coordinators lose reservations during swaps"],
        ]}
      />,
    },
    {
      id: "review",
      title: "Compare costs at two volumes",
      body: <>
        <p>Assume an existing tool costs $200 a month plus $2 per booking. A custom option costs $6,000 upfront and $300 a month to operate. At 100 bookings per month the tool costs $400, leaving a $100 monthly difference. Recovering the upfront cost would take 60 months at that volume.</p>
        <p>At 550 bookings the tool costs $1,300 a month. The difference rises to $1,000 and the simple payback drops to six months. These fictional inputs exclude migration, support time and future changes. Add those costs and check whether you have evidence for the higher volume before committing.</p>
      </>,
    },
  ],
  faq: [
    {
      question: "How do we check whether we can switch later?",
      answer: <p>Export a trial customer with two bookings and one cancellation. Check whether you can reconstruct the history in a blank system and identify which fields are missing.</p>,
    },
    {
      question: "What if the vendor has an API?",
      answer: <p>Test the exact action you need on the plan you intend to buy. Read access to appointments alone will leave your team handling replacements manually.</p>,
    },
  ],
};
