import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const websiteEnquiryCrmIntegration: ArticleContent = {
  intro: <p>Give every accepted enquiry its own reference and track it through to an assigned owner. An existing customer can ask about two projects in one week, so a contact match should never silently erase the earlier request.</p>,
  sections: [
    {
      id: "example",
      title: "Separate contacts from conversations",
      body: <p>Consider a buyer who asks about a website on Monday and a customer portal on Thursday. Keep the two briefs distinct and attach them to the same contact when the match is reliable. If purchasing colleagues share an inbox, ask a person to review ambiguous matches before merging records.</p>,
    },
    {
      id: "worksheet",
      title: "Agree on field ownership",
      body: <ArticleTable
        caption="Lead routing worksheet"
        columns={["Field","Source","Update rule"]}
        rows={[
          ["Enquiry reference","Website","Reuse this value on delivery retries"],
          ["Requested service","Submitted brief","Keep the original choice with the enquiry"],
          ["Account owner","CRM","Keep the existing owner unless a routing rule applies"],
          ["Follow-up status","Sales team","Prevent a repeat form submission from resetting it"],
        ]}
      />,
    },
    {
      id: "review",
      title: "Find the enquiry that went missing",
      body: <>
        <p>Send a test enquiry while the CRM connection is paused. Check that the submission is stored before a success message appears. Restore the connection and replay the delivery twice. The sales team should see a single request with one owner and an accurate submission time.</p>
        <p>At the end of the day, compare accepted references against delivered, pending and rejected records. If the site accepted 34 and the CRM has 31, identify the three references and their last recorded action. A total alone cannot show whether a missing enquiry and a duplicate cancelled each other out.</p>
      </>,
    },
  ],
  faq: [
    {
      question: "Should an enquiry go straight to an individual?",
      answer: <p>Use an individual when a named account owner is available. Define a shared queue for unrecognised services, missing owners and absences, with someone responsible for reviewing it.</p>,
    },
    {
      question: "How can a Dubai team handle enquiries after hours?",
      answer: <p>Store the actual submission time and calculate follow-up deadlines against the team’s working calendar. Test a request received just before closing and another before a planned holiday.</p>,
    },
  ],
};
