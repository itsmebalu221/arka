import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const chooseWebsiteDevelopmentCompany: ArticleContent = {
  intro: <>
    <p>Ask every website development company for three things before you choose a partner. Get a proposal that names the deliverables, evidence of how the team tests similar work and a handover plan that explains who will own the site. Together, these show what you’re buying, how you’ll accept it and how the business can run it afterward.</p>
    <p>You can use the same review for a small studio or a larger agency. Start with a one-page project summary, discuss where the delivery could go wrong, then compare written answers on the same criteria.</p>
  </>,
  sections: [
    { id: "project-summary", title: "Give every company the same project summary", body: <>
      <p>Describe the outcome before listing features. “Turn qualified visits to our consulting pages into booked calls” gives a team something to design and test. Include who visits, what must work on launch day and what evidence you can provide about the current site. If the build is time-bound, state what depends on the launch date and who can make fast decisions.</p>
      <ul>
        <li>List the main audience and two or three tasks to complete.</li>
        <li>Name what already exists, including a domain, copy, visual assets, analytics or a system to integrate.</li>
        <li>Identify the decision-maker, content owner and staff who will edit the site.</li>
        <li>Give an indicative funding range or ask for a base scope with separately priced options.</li>
        <li>Write down the tests you expect to pass before acceptance.</li>
      </ul>
      <p>Share the same brief with each vendor. If one proposes a simpler approach, ask which tasks it covers and how you can verify that. Update all vendors with a material change so the proposals remain comparable.</p>
    </> },
    { id: "delivery-evidence", title: "Look for evidence that matches your project", body: <>
      <p>Choose examples by workflow. For a lead-generation site, ask to see a service page and enquiry path on mobile. If you need tickets or accounts, find out what the team built behind the interface and what made the launch difficult. A portfolio can show design quality, and a short walkthrough can show ownership, testing and judgment. ARKA’s <Link href="/work">project portfolio</Link> lists scope by engagement so you can compare it with your own requirements.</p>
      <h3>Ask who will do the work and who can take over</h3>
      <p>Ask who leads discovery, design, development and launch, which roles are shared, and how feedback moves between them. A small team can fit a focused project if responsibilities and backup coverage are clear. When a role is subcontracted, confirm who remains accountable for quality and handover under your agreement.</p>
      <h3>Verify accessibility and delivery practices</h3>
      <p>Ask for a sample accessibility review showing a problem, its impact and the fix. A useful demonstration includes task completion with a keyboard and clear form errors, alongside any automated checks. For a migration, ask for a sample redirect map and post-launch monitoring plan. Request an example of a checklist engineers and client staff both use. <a href="https://accessibility.huit.harvard.edu/selecting-a-website-vendor">Harvard’s website vendor selection guidance</a></p>
    </> },
    { id: "scorecard", title: "Use a scorecard to compare proposals", body: <>
      <p>For each row, mark the evidence as “confirmed”, “ask for clarification” or “missing”. Select any required condition before reviewing prices. If you need account ownership or accessibility acceptance, resolve those items before assigning a score to optional extras.</p>
      <ArticleTable caption="Website proposal scorecard" columns={["Criterion", "Evidence to request", "Question to resolve"]} rows={[
        ["Scope", "Deliverables and explicit exclusions", "Who writes, migrates and approves the content?"],
        ["Quality", "Device, accessibility and enquiry test plan", "How does the team handle failed acceptance?"],
        ["Ownership", "List of accounts, source files and licenses", "Can another team run the site later?"],
        ["Launch and support", "Rollback, issue handling and support terms", "Who responds if enquiries fail after launch?"],
      ]} />
      <p>Imagine two proposals for an eight-page site. One includes writing and migration, while the other includes more templates and expects your staff to provide ready-to-publish copy. Ask each vendor for the cost of matching the same launch scope, including a staging round and enquiry confirmation. Ask how delays to content affect schedule and fees. Then compare the work your team would have to do under each contract. The <Link href="/blog/website-development-cost">website development cost guide</Link> provides a worksheet for the financial comparison.</p>
      <p>If a reference is available with consent, ask about a specific handover or release. What could staff edit afterward? Did the provider communicate schedule changes early? What did the client need to take on after launch? Those answers help you assess the working relationship when a portfolio cannot show it.</p>
    </> },
    { id: "handover", title: "Confirm the handover before signing", body: <>
      <p>Write down who owns the domain, hosting, analytics, content, source code and third-party subscriptions. Clarify license restrictions, renewal terms and access after support ends. Ask the vendor to name the documents and sessions you will receive, including backup or export instructions, deployment notes and contact details for support.</p>
      <p>Set an acceptance meeting around the tasks from your project summary. Confirm successful enquiries reach the intended destination, colleagues can edit content and old URLs redirect when applicable. Use the evidence you collected to choose the team whose project scope and delivery commitments fit the people who will operate the site.</p>
    </> },
  ],
  faq: [
    { question: "What should a website development proposal include?", answer: "Look for deliverables, a schedule, client dependencies, review rounds, acceptance criteria, exclusions, costs and handover. Ask for named responsibilities wherever work passes between teams." },
    { question: "Can a small studio manage a business website?", answer: "A small studio can be a fit when it has relevant examples and clear coverage for design, engineering and launch. Ask who covers key responsibilities during absences and how you will get support afterward." },
    { question: "What should I own when the project is finished?", answer: "Confirm ownership or documented access for the domain, hosting, site data, analytics and design or code deliverables. Check any licenses that are tied to the provider’s account." },
  ],
};
