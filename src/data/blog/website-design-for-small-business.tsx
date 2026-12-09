import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const websiteDesignForSmallBusiness: ArticleContent = {
  intro: <>
    <p>Good website design for a small business helps someone on a phone understand what you offer, decide whether it suits them and take the next step. Start with one action that matters to the business, such as a call, a quote request or a booking. Then plan pages that answer the questions a customer would ask before acting.</p>
    <p>This guide gives you a site brief you can use on any platform. Gather the content first, then use the mobile acceptance checklist to confirm the site supports the day-to-day work of your team.</p>
  </>,
  sections: [
    { id: "primary-action", title: "Choose one primary customer action", body: <>
      <p>A consultancy may want prospective clients to describe a project. A local repair shop may need people to call for availability. A service with predictable appointments may want customers to book. Put the right action beside the information a visitor needs to act, then make it easy for staff to follow up.</p>
      <p>Ask how a visitor might arrive. A home-page visitor can see the whole menu, but someone searching for a single service may land directly on that service page. Include a concise explanation, proof and a route to contact there as well. Use a secondary action where it helps comparison, such as viewing a relevant example before requesting a quote.</p>
      <p>Write a simple success condition. “A customer can find what’s included and submit a request containing enough detail for us to reply” gives you a test. Assign someone to receive and acknowledge those requests before designing the form.</p>
    </> },
    { id: "essential-pages", title: "Plan pages around customer questions", body: <>
      <ArticleTable caption="A starting page list for a small service business" columns={["Page", "Question it answers", "Content to prepare"]} rows={[
        ["Home", "Is this business a fit?", "What you do, who you help, proof and the main action"],
        ["Services", "What can I buy or enquire about?", "Scope, process, boundaries and example outcomes you can substantiate"],
        ["Work or examples", "Can they do something like my project?", "Approved examples that describe your actual responsibilities"],
        ["Contact", "How do I take the next step?", "Contact methods, a suitable form and what happens after sending"],
      ]} />
      <h3>Start with one page where it works</h3>
      <p>One page can cover a single offer when the visitor can learn the scope, see relevant proof and contact the business. Separate pages help when offers have distinct audiences, service details or examples. Create a new service page when it can answer a different set of buying questions, then link it from the menu and relevant pages.</p>
      <h3>Gather proof a visitor can assess</h3>
      <p>Describe what happened on approved projects, the tasks your business handled and visible results you can support. A short example with specifics can help more than a wall of logos. Choose a few good photographs and write alt text for images that carry meaning. Write service labels and page titles using words customers recognise. <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">Google’s SEO Starter Guide</a></p>
      <p>For a hypothetical consultancy, launch with a home page, service description, project example and contact. If an advisory offer grows into two separate services that need different proof and pricing conversations, give each a dedicated page. Keep the phone and email information consistent in both places and update the navigation with readable service names.</p>
    </> },
    { id: "mobile-check", title: "Run a mobile and keyboard acceptance check", body: <>
      <p>Open the home page and one service page on a phone. Start from a cold visit. Try to identify the offer, navigate to contact and send an enquiry. Repeat from a slow connection or while the page loads. Important content should stay legible, and interactive controls should remain easy to distinguish and use.</p>
      <ol>
        <li>Open and close the menu, including with a keyboard. Confirm focus remains visible.</li>
        <li>Resize text and check that content and form controls still fit and stay in a useful order.</li>
        <li>Submit the form with a missing field. Read the error and check that completed answers remain available.</li>
        <li>Send a valid test enquiry. Confirm delivery to staff and check the visitor-facing confirmation.</li>
        <li>Open the important service information on mobile and desktop. Verify that the same substance is available on both.</li>
      </ol>
      <p>Responsive design concerns the content and controls people use as well as the width of the layout. Ask a colleague who did not build the site to complete the list without guidance. Record what they could not find and check the fix on the same device. <a href="https://www.w3.org/TR/WCAG22/">Web Content Accessibility Guidelines</a> · <a href="https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing">Google’s mobile-first indexing practices</a></p>
    </> },
    { id: "launch", title: "Give the site an owner after launch", body: <>
      <p>Decide who edits service information, checks form delivery and renews the domain. If staff publish regularly, ask to review the editor during development. A short handover that includes changing content and confirming leads arrive can prevent the first routine update from becoming a support ticket.</p>
      <p>Estimate build and recurring costs using the <Link href="/blog/website-development-cost">website development cost worksheet</Link>. After launch, revisit which pages lead to useful enquiries and which questions customers still ask. Use the <Link href="/blog/modern-website-design-conversion">conversion review checklist</Link> to plan the next small improvement.</p>
    </> },
  ],
  faq: [
    { question: "Is a one-page website enough for a small business?", answer: "It can be enough for one clear offer with useful proof and a working contact path. Add separate pages when services have distinct audience needs or when customers need more information to decide." },
    { question: "Does a small-business website need a content management system?", answer: "Consider a CMS when staff regularly change services, publish examples or manage time-sensitive information. A simple update agreement can suit a site that changes only occasionally." },
    { question: "What should I test before publishing?", answer: "Test the key task on a phone and with a keyboard. Check form errors, success and message delivery, then verify contact details, page titles, links and account access." },
  ],
};
