import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const websiteContentBrief: ArticleContent = {
  intro: <p>A useful website content brief gives each page one reader, one decision and one next step. Include a source for every important claim and a named reviewer who can approve the wording. This gives a designer enough information to plan the layout before the final copy arrives.</p>,
  sections: [
    {
      id: "example",
      title: "Start with a question from a real enquiry",
      body: <p>Imagine a commercial interiors company whose prospects keep asking whether it handles occupied offices. Its service page should explain how work is phased, what the client needs to prepare and who coordinates access. A gallery of empty rooms alone leaves the buyer guessing.</p>,
    },
    {
      id: "worksheet",
      title: "Brief the occupied-office service page",
      body: <ArticleTable
        caption="Content brief worksheet"
        columns={["Page element","Material to supply","Reviewer"]}
        rows={[
          ["Opening paragraph","Types of sites and work accepted","Sales lead"],
          ["Process","Example sequence for a phased fit-out","Delivery manager"],
          ["Project example","Approved photos and a short account of the constraints","Project owner"],
          ["Enquiry","Location, approximate area and target dates","Person who prepares estimates"],
        ]}
      />,
    },
    {
      id: "review",
      title: "Mark what can delay launch",
      body: <>
        <p>Give each item a status such as draft, awaiting approval or ready. If a customer has yet to approve a photograph, decide whether the page can launch with a process diagram. If the service area is uncertain, resolve it before publishing a promise about where the team works.</p>
        <p>Ask someone unfamiliar with the business to read a mobile preview. Can they tell whether the company takes on their project, find evidence of similar work and explain what happens after sending the form? Use their first unanswered question to revise the opening section.</p>
      </>,
    },
  ],
  faq: [
    {
      question: "Who should write the first draft?",
      answer: <p>A writer can interview the person who delivers the service. Ask for an example of a project they would accept, one they would decline and the reason for each decision.</p>,
    },
    {
      question: "How much copy does each page need?",
      answer: <p>Use enough to answer the buyer’s questions and explain the next step. Put detailed instructions that serve existing customers in a separate help page when they distract from the buying decision.</p>,
    },
  ],
};
