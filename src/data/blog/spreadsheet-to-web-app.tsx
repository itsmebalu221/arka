import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const spreadsheetToWebApp: ArticleContent = {
  intro: <p>Move a spreadsheet into a web app when staff need different permissions, simultaneous edits regularly overwrite work, or nobody can reconstruct why a record changed. A slow workbook alone is a good reason to inspect the formulas first.</p>,
  sections: [
    {
      id: "example",
      title: "Watch one order change hands",
      body: <p>A sales rep adds an order, operations assigns a delivery date and finance marks it paid. By Friday there are three copies of the sheet. The hard question is which date the customer was promised. Ask each person to show the last order they corrected and how they knew the previous value was wrong.</p>,
    },
    {
      id: "worksheet",
      title: "Compare the smallest useful fixes",
      body: <ArticleTable
        caption="Order tracker worksheet"
        columns={["Problem","First change to try","Reason to build"]}
        rows={[
          ["Inconsistent names","Use a controlled list","Choices depend on the signed-in team"],
          ["Overwritten dates","Protect the scheduling column","Each change needs a reason and history"],
          ["Duplicate orders","Add an order ID","Two systems create records at once"],
          ["Weekly reporting","Save a filtered view","Customers need private status pages"],
        ]}
      />,
    },
    {
      id: "review",
      title: "Run a migration rehearsal",
      body: <>
        <p>Take a copy of one completed week. Separate customer details from orders and give every order a stable identifier. Keep the original row reference so a reviewer can trace an error. Import into a test environment and compare open orders by owner, amounts by currency and dates for partially fulfilled orders.</p>
        <p>Suppose 120 rows produce 117 orders. Three rows may be duplicate exports, or they could represent separate deliveries. Have the dispatch lead resolve the difference before approving the import. Set a cutover time, make the old sheet read-only and agree how to capture new orders if you have to switch back.</p>
      </>,
    },
  ],
  faq: [
    {
      question: "Can we keep exporting to Excel?",
      answer: <p>Yes. Define an export for reporting and decide whether edits are ever allowed back in. A one-way export is easier to reconcile when staff routinely rearrange columns.</p>,
    },
    {
      question: "What should we send for an estimate?",
      answer: <p>Share a blank workbook, a few invented rows, the formulas that influence decisions and a list of who edits each field. Include any scripts or scheduled imports.</p>,
    },
  ],
};
