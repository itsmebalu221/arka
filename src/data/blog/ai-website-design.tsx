import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const aiWebsiteDesign: ArticleContent = {
  intro: <>
    <p>AI can help a website team organise a brief, explore a layout, draft copy or suggest tests. Those gains depend on someone reviewing the result against the business’s content, accessibility and maintenance requirements. Start with a defined task and give a person responsibility for the output before anyone publishes it.</p>
    <p>Using AI during production and adding AI to a live product are separate decisions. A tool might help draft a page about a service. A live assistant that answers customer questions introduces its own evaluation, privacy and escalation needs. Approve each based on the work it must do.</p>
  </>,
  sections: [
    { id: "workflow", title: "Use AI where someone can review the result", body: <>
      <ArticleTable caption="Assign an owner to each AI-assisted step" columns={["Step", "Possible assistance", "Review before acceptance"]} rows={[
        ["Discovery", "Organise requirements and surface open questions", "Project lead confirms scope, constraints and assumptions"],
        ["Design", "Explore page structures and content order", "Designer tests mobile flows and accessibility"],
        ["Copy", "Draft descriptions from approved inputs", "Editor checks service claims, tone, sources and proof"],
        ["Development", "Suggest components and test scenarios", "Engineer reviews behaviour, ownership and dependencies"],
      ]} />
      <p>Keep source information close to the work. Give the tool verified service details, approved brand notes and the intended audience where you have permission to use them. Put any missing information in a question list. In a design review, ask how a real person finds the offer, evaluates it and completes the task. A visually polished draft can still miss those steps.</p>
      <p>For code and test suggestions, require an engineer to check the output in the real project. Verify how the code handles errors, loading and smaller screens. Treat generated compatibility claims as hypotheses until tested with the installed software and target browsers.</p>
    </> },
    { id: "builder-or-custom", title: "Decide whether a builder matches the job", body: <>
      <p><strong>Prototype.</strong> A generated draft can make early design conversations more concrete. Test a few page structures with stakeholders and record which content answers their questions. Decide what happens to the prototype after the team learns from it.</p>
      <p><strong>Public marketing site.</strong> An AI-assisted website builder can produce layouts and starter copy. Before choosing it for production, test editing, URL control, content export and enquiry delivery. Review who owns the resulting account, hosting and reusable content, and how your team would migrate if the platform no longer fits. <a href="https://wordpress.com/ai-website-builder/">WordPress.com’s AI website builder overview</a></p>
      <p><strong>Integration-heavy site or application.</strong> Validate user accounts, transactions and operational rules before selecting a builder. Work through what must be editable and what needs engineering ownership. Review the authoring decision in the <Link href="/blog/custom-website-vs-wordpress">WordPress and custom development comparison</Link>.</p>
    </> },
    { id: "review", title: "Review claims, accessibility and privacy", body: <>
      <h3>Check every business claim</h3>
      <p>For a fictional consultancy page, mark each statement as verified, open for review or ready to remove. Confirm services, available locations, contact details and project evidence with an owner. Rewrite generic copy using facts from the actual business. Google’s guidance discusses the use of generative AI to assist research and structure, and applies search spam policies to scaled content. Review the value and accuracy of each page before publication. <a href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content">Google’s generative AI content guidance</a></p>
      <h3>Run the same website checks as any other build</h3>
      <p>Test keyboard focus, visible labels, useful alternative text, mobile layout and error recovery. Check links, analytics and form delivery against the intended destinations. Confirm that a colleague can edit a service description later without waiting for another generated draft. Inspect the resulting site with its real text and media. <a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</a></p>
      <h3>Decide what can be shared with a provider</h3>
      <p>Review what information a tool receives, how the provider handles it and who can access the account. Use hypothetical data for early drafts when possible. Before adding a live assistant, decide what customers might enter, how incorrect answers are detected and how a person can step in. Assign an owner to review feedback and change the workflow when needed. <a href="https://www.nist.gov/itl/ai-risk-management-framework">NIST AI Risk Management Framework</a></p>
    </> },
    { id: "handoff", title: "Evaluate the handoff and choose the next task", body: <>
      <p>After one pilot, compare time spent producing a draft, time spent correcting it and how easy the output is to maintain. Pick an example task and ask another teammate to update it. Look at which parts required review and which steps actually saved work. Use the result to decide whether to keep the tool, change the inputs or handle that step manually.</p>
      <p>Set the next pilot around a measurable deliverable, such as faster first drafts for a set of service pages or more complete test scenarios. Add the normal design, editorial and release review. A production change is ready when your team can explain, test and maintain it.</p>
    </> },
  ],
  faq: [
    { question: "Can an AI builder produce a complete website?", answer: "It can produce a draft site and may fit straightforward use cases. Confirm required editing controls, form delivery, accessibility and ownership before treating the draft as a production site." },
    { question: "Can AI-assisted website content rank in search?", answer: "Google advises publishers to focus on quality and user value and applies its spam policies to scaled content. Verify facts, add original information and review the page as a whole." },
    { question: "When should a business add AI to the website itself?", answer: "Consider it when there is a defined user task and a way to check the quality of responses. Assign an owner, decide how sensitive information should be handled and provide a path to human assistance." },
  ],
};
