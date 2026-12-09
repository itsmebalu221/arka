import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const websiteDevelopmentCost: ArticleContent = {
  intro: <>
    <p>To estimate website development cost in India, ask for a price against agreed pages, templates, content and launch responsibilities. A five-page site built from two designs with client-supplied copy is a different job from a five-page site with five unique layouts, original copy, another language and a booking integration.</p>
    <p>Build your budget in two parts. Calculate what it takes to launch, then calculate a full year of owning and operating the site. This gives you a reliable way to compare quotes and a number you can plan around before work starts.</p>
  </>,
  sections: [
    { id: "india-prices", title: "What published prices in India can tell you", body: <>
      <p>One Indian pricing survey found published prices of ₹20,000–₹60,000 for five- to ten-page business sites among the Pune providers it sampled in November 2026. In the same sample, template sites were listed separately at ₹5,000–₹18,000, and some quotes for custom design went substantially higher. Treat those figures as examples of how vendors bundle different work. They are specific to the published listings that were reviewed. <a href="https://uscale.in/website-design-prices-india">U Scale’s India price comparison</a></p>
      <p>For a second reference point, Groundup lists ₹60,000 as its starting price for up to five pages, excluding applicable taxes, in its December 2026 guide. The provider gives a validity date and confirms the actual price in a written quote. Use this kind of dated, scoped example to check whether the range you are planning for includes comparable work. <a href="https://groundupmarketing.in/resources/website-development-cost-india/">Groundup’s India pricing guide</a></p>
      <p>For your own budget, decide where your project sits. A simple public site with supplied material can fit a smaller template package. A business site with bespoke layouts, original copy, CMS configuration, form testing and migration needs separate estimates for those tasks. If your business needs customer accounts or complex transactions, ask for a software scope alongside the website quote.</p>
    </> },
    { id: "scope", title: "Price the scope before counting pages", body: <>
      <p>Describe each page’s purpose, then count how many layouts the team must design, build and test. A service overview and six individual service pages may use only two layouts. A homepage, calculator, project listing and interactive project detail can require four distinct pieces of work. Track how many examples of each layout will be populated before launch and who will populate the rest.</p>
      <ArticleTable caption="Match the quote to the type of site" columns={["Scope", "Typical deliverables", "Ask the vendor to clarify"]} rows={[
        ["Landing page", "One conversion journey, responsive page, enquiry form, basic analytics", "Who writes the copy and tests confirmation and delivery?"],
        ["Service website", "Reusable layouts, service pages, portfolio, CMS and redirects", "How many pages are populated, and what can staff edit?"],
        ["Content-heavy site", "Findable categories, content templates, roles and migration", "Who maps old URLs, fixes imports and owns the review queue?"],
      ]} />
      <h3>Content, images and revisions</h3>
      <p>Assign responsibility for copywriting, photo sourcing, editing, approvals and translation early. Moving copy out of the vendor’s proposal reduces the quote only if someone on your team has the time to do it. Confirm how many design revisions are included and what happens if the agreed layout changes after development.</p>
      <h3>Integrations, accessibility and testing</h3>
      <p>Write down what a visitor should see after a form or booking request. Include who receives it, where it goes if delivery fails and whether a confirmation is required. Request accessibility acceptance checks for the important actions, especially keyboard navigation, form labels, errors and focus. Allow for a staging review with production-like content.</p>
      <p>Market guides can help identify billing models and cost drivers. Their sample budgets combine scopes and markets, so get itemised estimates for your actual build. <a href="https://clutch.co/web-developers/pricing">Clutch’s web development pricing guide</a></p>
    </> },
    { id: "ownership", title: "Add a full year of operating costs", body: <>
      <p>Use the same formula for each proposal. <strong>First-year cost = setup and build + 12 months of committed recurring spend + planned support + applicable tax.</strong> When an annual subscription is cheaper in year one, use the renewal price in a year-two column. Keep estimates and optional upgrades separate from committed spending.</p>
      <ul>
        <li><strong>Build:</strong> discovery, design, development, content entry, integration, launch and agreed training.</li>
        <li><strong>Subscriptions:</strong> domain, hosting, CMS or paid plugins, mail or form delivery, storage and required third-party services.</li>
        <li><strong>Support:</strong> software updates, backups, restore checks, troubleshooting or content help covered by an agreement.</li>
        <li><strong>Variable work:</strong> extra languages, new pages, additional staff training, emergency support or traffic-dependent charges.</li>
      </ul>
      <p>Ask for Indian rupee amounts where possible. If a service charges in another currency, keep that currency and the conversion assumption visible. Clarify whether the proposal includes applicable taxes and whether subscriptions are billed by ARKA or paid directly to the provider. Put the domain and critical service accounts in the business’s name unless its procurement model requires another arrangement.</p>
    </> },
    { id: "worked-example", title: "Work through a five-page quote", body: <>
      <p>Imagine a consultancy wants a home page, services, results, an about page and contact. It needs two page layouts, editable service copy, a contact form and a one-hour handover. The team supplies final copy and images. Ask every vendor to quote against that scope and specify what it takes to launch an accepted enquiry.</p>
      <ArticleTable caption="Worksheet for comparing quotes on the same scope" columns={["Line item", "Vendor A", "Vendor B"]} rows={[
        ["Design and build", "Five populated pages from two layouts", "Two layouts and two populated pages"],
        ["Content handoff", "One editing session included", "Self-service documentation"],
        ["Form acceptance", "Delivery and confirmation included", "Basic submission works in staging"],
        ["Hosting and renewals", "Quoted yearly, confirm renewal price", "Billed separately, add to year-one total"],
      ]} />
      <p>In this example, comparing the proposal totals would hide three pages of content entry, a different handover and an incomplete form check. Ask Vendor B for the cost of matching the same delivery outcome. Ask Vendor A which hosting charges apply if the agreement ends. Review the updated totals and the responsibilities your team would take on under each option.</p>
      <h3>Put the numbers on the same basis</h3>
      <p>Use a simplified hypothetical calculation to check your spreadsheet. A ₹45,000 build, ₹7,200 in annual subscriptions and ₹12,000 in agreed support gives a first-year subtotal of ₹64,200 before applicable taxes. A ₹39,000 build with ₹9,600 in subscriptions and ₹18,000 in support gives ₹66,600. If the second vendor also charges to populate the remaining three pages, add the written estimate before making the call. These figures demonstrate the calculation using assumed amounts.</p>
      <p>Add a separate row for any work your staff will do, such as entering products or writing original service copy. Estimate the staff time against the same launch scope. If that work depends on another department, schedule its review and mark the dependency in the quote comparison.</p>
      <p>Use these same questions for an inexpensive proposal or a premium one. Confirm who resolves imported image sizes, which templates are editable and whether recurring help is included. Once scope is comparable, ask about delivery schedule, acceptance and ownership, then use the <Link href="/blog/choose-website-development-company">vendor comparison scorecard</Link> to make a decision.</p>
    </> },
    { id: "quote-checklist", title: "Send a brief vendors can estimate", body: <>
      <p>Include the purpose of the site, the main visitor tasks, a provisional page list, what content already exists and who signs off. Add a list of integrations and mark any launch date that has a business dependency, such as the start of a campaign. If approval depends on a spending cap, ask for the smallest coherent launch scope and a separate estimate for optional follow-up work.</p>
      <p>For a redesign, attach a list of pages that already attract visitors or enquiries and budget for URL mapping and verification. For a new site, the <Link href="/blog/website-design-for-small-business">small-business website planning guide</Link> can help you turn a loose page list into practical requirements. A clear brief makes it easier to tell whether a quote is complete and whether the project fits your team’s capacity.</p>
      <h3>Resolve these details before signing</h3>
      <p>Confirm what has already been approved, what can be changed without a new estimate and what happens if the assumptions turn out to be wrong. Ask whether support starts at launch or at project acceptance. Put important account ownership and handoff dates in writing. If the scope includes file uploads, appointments or external data, ask to see how staff will check that those services still work after handover.</p>
      <p>For a phased project, fund the smallest version that delivers a complete visitor journey. For example, a design that launches with a clear offering and an accessible enquiry form can be measured while you collect material for more case studies. Put the deferred work into a separate cost column so the first budget accurately reflects what will go live.</p>
    </> },
  ],
  faq: [
    { question: "How much does a five-page website cost in India?", answer: "Request an itemised quote after specifying layouts, content entry, the form and handover. Five pages using two reusable layouts may require much less work than five bespoke designs with original copy and integrations." },
    { question: "Is hosting normally included in a website quote?", answer: "It may be bundled, paid to a hosting provider or managed under a support agreement. Check the renewal, account ownership and how you would move the site before comparing totals." },
    { question: "Is website maintenance the same as a redesign?", answer: "Maintenance covers recurring work such as updates, backups and incident checks. A redesign is a project involving layout, content or platform changes. Budget for upkeep after either a new build or a redesign." },
  ],
};
