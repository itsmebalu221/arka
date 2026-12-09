import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const modernWebsiteDesignConversion: ArticleContent = {
  intro: <>
    <p>A modern service website converts more usefully when visitors can recognise the offer, find proof, understand the next step and complete it without guessing. Follow that journey from the page they land on through a successful enquiry. Then connect the enquiry to what sales learns about fit.</p>
    <p>Start with the places people hesitate or leave. Give each problem a proposed change and a way to see whether it helped. The goal is to make it easier for the right customers to contact you and easier for your team to respond.</p>
  </>,
  sections: [
    { id: "arrival", title: "Match the promise on arrival", body: <>
      <p>Compare the words on a search listing or campaign with the first screen on the page. A visitor looking for a redesign should be able to tell whether you handle existing sites, what sort of work you take on and where to go next. Put a plain description close to the heading. If you offer several services, name the one this page helps them evaluate and link to related options lower down.</p>
      <p>Read your top landing pages on a phone. A large image can set context, but entering information or waiting for the first useful text should not be part of finding the offer. Ask a colleague to explain the offer after viewing the first screen, then check what they expected to happen when they used the main button.</p>
    </> },
    { id: "proof", title: "Show relevant proof beside the decision", body: <>
      <p>Put evidence near the questions it answers. Use an approved case example to illustrate a specific service, and describe your role and the work you can substantiate. If customers consistently ask about turnaround or process, put that information beside the enquiry link. Explain what the visitor will be asked to provide and what the team will do with it.</p>
      <p>A clear CTA describes the action. “Share your website requirements” tells a prospective client more than several buttons saying “Learn more”. A portfolio link might help someone evaluate fit first. Give each link a separate purpose and make the primary route clear without removing helpful context.</p>
    </> },
    { id: "friction", title: "Find where good enquiries stall", body: <>
      <ArticleTable caption="A friction log for a service landing page" columns={["Observed problem", "Change to test", "Evidence to check"]} rows={[
        ["Visitors arrive on the wrong service", "Align title and opening with the offer", "Landing queries and relevant enquiries"],
        ["Visitors start and abandon the form", "Remove fields staff can ask later", "Completed submissions and qualification"],
        ["A required field fails silently", "Show a specific error and keep answers", "Error recovery with phone and keyboard"],
        ["A submission is accepted but no one replies", "Assign ownership and test delivery", "Confirmation and follow-up time"],
      ]} />
      <h3>Make forms accessible and recoverable</h3>
      <p>Label each input, identify required fields and show errors where the visitor can locate and correct them. Keep their valid answers if a submission fails. Confirm when a submission succeeds and tell the customer what to expect. Use the field list to support the sales decision and remove details the team can collect later. Test the change with real mobile controls and keyboard navigation. <a href="https://www.w3.org/WAI/tutorials/forms/">W3C guidance on accessible forms</a></p>
      <h3>Measure performance where people use the page</h3>
      <p>Test whether the main content appears promptly, controls respond and layout stays steady while media loads. When field data is available, compare real visitors’ experience with lab diagnosis. Test the page that receives the traffic instead of assuming every template behaves like the homepage. <a href="https://web.dev/articles/vitals">Core Web Vitals guidance</a></p>
    </> },
    { id: "measurement", title: "Check completed and qualified enquiries", body: <>
      <p>Record what happened before the change. Establish visits to the target page, accepted submissions and enquiries the sales team considers qualified. Agree on a definition of “qualified”, for example an enquiry about an available service that contains enough detail for a relevant follow-up. Keep names, contact fields and free text out of analytics events.</p>
      <p>Imagine a consultancy requires a full postal address and a budget figure before the first conversation. The team needs service and project context to triage the lead, while address can wait. Test the shorter version and compare accepted submissions and sales qualification across similar traffic. Record sample size, traffic source and any simultaneous offer change. When the numbers are small, review individual conversations with the sales team as qualitative evidence.</p>
      <p>Use the results to prioritise the next change. Keep a simpler form if it helps visitors and the response team can still qualify the work. If the main problem is form delivery, fix that and verify it before experimenting with page layouts. For a more extensive change, work through the <Link href="/blog/website-redesign">website redesign decision guide</Link>.</p>
    </> },
  ],
  faq: [
    { question: "Does a modern visual design guarantee higher conversion?", answer: "Visual design can support clarity and trust. Measure the full path from relevant visits to successful, qualified enquiries to see whether a change helps your business." },
    { question: "Which fields should an enquiry form ask for?", answer: "Start with a reply method and the details you need to understand the request. Add requirements only when staff genuinely need the information before responding." },
    { question: "How do I measure form success accurately?", answer: "Count successful acceptance by the destination or application, then compare it with sales qualification. Test errors and retry behaviour so unsuccessful clicks do not count as completed enquiries." },
  ],
};
