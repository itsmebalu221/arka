import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const reactVsTraditionalWebDevelopment: ArticleContent = {
  intro: <>
    <p>Choose your delivery model page by page. A public page with readable content and a straightforward form can work well as document-led HTML with a little JavaScript. A logged-in workspace with live data or many related controls may benefit from reusable React components. A framework can support both types of route with different rendering choices.</p>
    <p>“Traditional” here means that the server or a build step supplies useful HTML, then the browser adds enhancements where needed. React can participate in that model too. Ask how much interaction each route needs and what the browser must do before a visitor can use it.</p>
  </>,
  sections: [
    { id: "delivery-models", title: "Compare three page delivery models", body: <>
      <ArticleTable caption="Rendering choices by initial content and interaction" columns={["Model", "What arrives first", "When to consider it"]} rows={[
        ["Document-led HTML", "An HTML document containing the main content", "Editorial sites, public service pages and simple forms"],
        ["Client-rendered React", "A page shell and scripts that render the view", "Signed-in tools with many connected interactions"],
        ["React framework with server rendering", "HTML for supported routes plus scripts for interactive parts", "Products combining public content with application features"],
      ]} />
      <p>Document-led pages can support forms and other interactions with targeted scripts. Progressive enhancement starts with a working baseline, then adds features where the browser supports them. Use the approach to ensure the core content and tasks are available under realistic conditions. <a href="https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement">MDN on progressive enhancement</a></p>
      <p>Client-rendered React can make complex application views easier to organise around reusable state and components. It depends on the client runtime and the application’s loading strategy. A React framework can offer static generation and server rendering as well as client-only routes. React’s current guidance recommends starting new websites and apps with a framework, then choosing features according to the project. <a href="https://react.dev/learn/creating-a-react-app">React’s framework guidance</a></p>
    </> },
    { id: "by-route", title: "Use the business workflow to choose by route", body: <>
      <h3>Public website and publishing</h3>
      <p>For a hypothetical consultancy, the homepage, services and project articles need to load readable copy, appear in search and enable a clear enquiry. Begin with delivered HTML and use scripts where they improve a task. Test link navigation, form submission and errors at the same time you review the visual design. Ensure editors can publish changes with the level of control they need. <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">Google’s SEO Starter Guide</a></p>
      <h3>Interactive and logged-in product</h3>
      <p>For a messaging product, several parts of the interface can need to respond to the same data as someone types or receives messages. Map which updates must be immediate and which can wait. A view state that changes often may suit reusable components. The <Link href="/work/strangerloop">StrangerLoop case study</Link> illustrates an interactive product where both the interface and application behaviour matter.</p>
      <h3>Mixed storefront and account routes</h3>
      <p>For a hypothetical marketplace, public listings need readable product information and usable links. A signed-in account or order review may need richer state and interaction. Agree on requirements for each route and check which data can be shared publicly. Ensure cached content, session state and prices behave correctly when changing routes.</p>
    </> },
    { id: "performance", title: "Verify performance and accessibility in the actual implementation", body: <>
      <p>Ask for a prototype of the highest-value public page and the most complex private interaction. Record when the main content becomes visible, when controls respond and how the page behaves on a slower phone. Examine whether the project loads large scripts before needed and whether content moves unexpectedly as the page fills in. Compare measurements from the same devices and traffic assumptions. <a href="https://web.dev/articles/vitals">Core Web Vitals guidance</a></p>
      <p>Test headings, links, forms and keyboard movement through route changes. If an update happens without a full page reload, verify that people can tell what changed and that focus is useful afterward. Review what the user sees while data loads, when a request fails and when it can be retried. A framework provides tools for delivering the experience. Acceptance tests establish whether the team used them effectively.</p>
    </> },
    { id: "ownership", title: "Include the cost of ownership", body: <>
      <p>Compare who can change content, who maintains dependencies, how deployments happen and how staff find errors. A framework with useful team conventions may be easier to extend than a custom collection of scripts. A simpler site may let a small team own more of its maintenance. Check the result by asking the proposed owner to perform a representative change.</p>
      <p>Write the decision down. Name the routes, the delivery model, the required interactions and the acceptance measures. Then run the prototype against the list before committing to a stack. For the broader scope, use the <Link href="/blog/web-application-development-guide">web application planning guide</Link>.</p>
    </> },
  ],
  faq: [
    { question: "Is using React automatically faster?", answer: "Performance depends on rendered HTML, scripts, loading behaviour and real interaction. Compare prototypes serving the same content and task on the devices your audience uses." },
    { question: "Does React require a backend?", answer: "A frontend can be delivered statically. Accounts, business rules, sensitive operations and persistent data generally require an appropriate backend or managed service independently of the UI framework." },
    { question: "Can document-led pages and React coexist in one site?", answer: "Yes. Many projects use server-delivered content for public routes and richer client interactions where people are doing complex work. Verify navigation, data ownership and accessibility across that boundary." },
  ],
};
