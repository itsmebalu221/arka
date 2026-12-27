import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const aiDocumentProcessingPilot: ArticleContent = {
  intro: <p>Pick one document type and one decision for a pilot. For invoice processing, start by preparing a draft record for a reviewer. Measure how often each field is correct and how long the reviewer spends checking it before deciding whether to automate more steps.</p>,
  sections: [
    {
      id: "example",
      title: "Build a test set that exposes mistakes",
      body: <p>Include clear single-page invoices, multi-page scans, credit notes and unfamiliar layouts. Use approved samples with sensitive details removed. Ask a reviewer to record the expected values before running the pilot. Reserve a separate group of documents for the final evaluation.</p>,
    },
    {
      id: "worksheet",
      title: "Decide what counts as correct",
      body: <ArticleTable
        caption="Invoice review worksheet"
        columns={["Field","Test case","Review rule"]}
        rows={[
          ["Invoice number","Leading zeros","Preserve the exact reference"],
          ["Total","Subtotal appears in larger type","Compare the final amount and currency"],
          ["Supplier","Two vendors have similar names","Require an unambiguous account match"],
          ["Invoice date","Day and month could be reversed","Flag ambiguous dates for review"],
        ]}
      />,
    },
    {
      id: "review",
      title: "Measure the time left for reviewers",
      body: <>
        <p>Suppose manual entry takes four minutes per invoice. For 100 invoices that is 400 minutes. In a pilot, reviewers spend one minute each on 75 straightforward records and six minutes each on 25 exceptions. Total review time is 225 minutes, a difference of 175 minutes before setup and monitoring.</p>
        <p>Look at errors as well as speed. An incorrect amount that reached the draft without a warning deserves a separate investigation even when most fields were accurate. Repeat the test on unseen layouts and record how often reviewers override the draft.</p>
      </>,
    },
  ],
  faq: [
    {
      question: "How many documents are enough?",
      answer: <p>Start with examples of each common layout and each costly exception. A small pilot can reveal failure modes. Expand the sample across suppliers and time periods before making a reliability claim.</p>,
    },
    {
      question: "What happens when extraction fails?",
      answer: <p>Keep the original in the review queue, show which fields need attention and let staff complete the record manually. Track those cases separately so a failed extraction cannot disappear from the workload.</p>,
    },
  ],
};
