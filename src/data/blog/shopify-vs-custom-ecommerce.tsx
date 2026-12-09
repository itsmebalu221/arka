import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const shopifyVsCustomEcommerce: ArticleContent = {
  intro: <>
    <p>Start with a Shopify theme when your store can use Shopify’s standard catalogue, merchant tools and checkout. Consider a headless Shopify storefront when the customer-facing experience requires a different frontend and the commerce workflow still fits Shopify. Commission custom e-commerce when pricing, permissions or fulfilment demand changes deeper in the business process.</p>
    <p>Make the decision using full order scenarios. List what a customer must see, what staff must do and what every connected system must receive. Start with an ordinary order, then test the difficult ones before committing to development.</p>
  </>,
  sections: [
    { id: "three-approaches", title: "Compare themes, headless and custom commerce", body: <>
      <ArticleTable caption="Which team owns each commerce layer?" columns={["Approach", "Storefront", "Commerce and operations"]} rows={[
        ["Shopify theme", "Theme components and editor", "Shopify facilities with vetted extensions"],
        ["Headless Shopify", "Separately built and deployed frontend", "Shopify commerce with a frontend integration"],
        ["Custom platform", "Custom frontend for specific journeys", "Team chooses, integrates and operates the backend"],
      ]} />
      <p>On a theme-based store, a merchandising team can work with prepared sections. Developers can tailor the design, and the standard back office can handle much of the recurring work. In a headless setup, the frontend can make different choices about design and content, while Shopify still provides the commerce system. Shopify provides Hydrogen tooling for building custom storefronts. Headless delivery adds a frontend release process and responsibility for testing cart and stock behaviour across that boundary. <a href="https://shopify.dev/docs/storefronts/hydrogen">Shopify Hydrogen documentation</a></p>
      <p>A custom platform can combine managed payment or fulfilment providers with your own order rules. Budget for exception handling, administrative access, reports and recovery. Assign an owner who can investigate a stalled order when customer support calls.</p>
    </> },
    { id: "order-flow", title: "Take a test order from catalogue to refund", body: <>
      <h3>Catalogue and pricing</h3>
      <p>Bring a representative product sheet with variations, stock identifiers, collections, photos and any account-specific prices. Check how staff would import products, correct one price and publish a seasonal offer. If prices depend on customer class or warehouse, write down which system owns those rules and what happens when it is out of sync.</p>
      <h3>Checkout, payment and reconciliation</h3>
      <p>List the payment methods your customers need and where your company is registered to operate. Verify the supported payment provider, checkout limits and fees for your region and Shopify plan. Ask about partial refunds, failed payments, duplicate-looking orders and which report finance uses to reconcile them. Assess whether a requirement can be met through current checkout configuration before assuming a custom storefront will address it. <a href="https://www.shopify.com/in/pricing">Shopify’s India pricing and plan comparison</a></p>
      <h3>Fulfilment and after-sales support</h3>
      <p>Ask the team to demonstrate fulfilment, address correction, cancellation and returns. Track what a customer sees, what staff can change and where a failure is recorded. If the seller has multiple stock locations, include a split shipment or out-of-stock case in the test. This helps identify work that a product-page prototype would miss.</p>
    </> },
    { id: "cost-scenario", title: "Model cost for two merchant scenarios", body: <>
      <p><strong>A direct-to-consumer launch.</strong> A hypothetical merchant has 40 products, ships domestically and uses one inventory location. Start with a theme and use one order scenario to check catalogue, payment, fulfilment, invoice and refund expectations. Estimate design and setup, the platform subscription, apps, payment charges and support. Keep variable payment costs tied to an explicit sales assumption.</p>
      <p><strong>A wholesaler with customer-specific rules.</strong> Another merchant lets accounts order under separate price lists, stock rules and approval limits. Begin with the hardest valid case and check available platform features and extensions. If that workflow is supported but the storefront needs unique product discovery, test headless against a theme extension. If required rules still cannot be represented, prototype the custom order flow and price its administrative and support work.</p>
      <p>Use one cost sheet. Each column should show initial build, recurring platform and apps, variable selling costs, internal operating time, integration support and the cost of changing provider. Include a line for content and order migration when replacing a store. Recheck the plan, region and billing dates at procurement and avoid treating public plan prices as a developer’s project quote.</p>
      <h3>Model platform fees on the same billing period</h3>
      <p>On 9 December 2026, Shopify’s India pricing page showed Basic at ₹1,499 per month with yearly billing and ₹1,994 per month with monthly billing. Over twelve months that is ₹17,988 or ₹23,928 respectively at the displayed rates, before other charges. Record separately any introductory offer, app subscriptions, tax and applicable payment-provider or transaction fees. Check the current terms when purchasing. <a href="https://www.shopify.com/in/pricing">Shopify India pricing</a></p>
      <p>Ask the integration team which subscriptions exist in staging and production and who owns the accounts. Include monitoring, version upgrades and a practical support allowance in the headless or custom option. The comparison is more meaningful when you use the same products, order volumes and fulfilment journeys on each platform.</p>
    </> },
    { id: "demo", title: "Give vendors an order script to demonstrate", body: <>
      <p>Prepare one checkout that matches the most common purchase and one that exercises the hardest legitimate rule. Include a sample product, a variant, a realistic customer account and a delivery destination. Use test payment details and dummy customer records. Give every vendor the same script and ask them to show the result in the merchant interface as well as the storefront.</p>
      <ol>
        <li>Find a product and confirm how stock, options and price are displayed.</li>
        <li>Place an order, apply an eligible promotion and check that the payable total is clear.</li>
        <li>Process fulfilment and show which details the buyer receives.</li>
        <li>Apply a partial refund, then locate the order and adjustment in the reports the finance team will use.</li>
        <li>Re-run the attempt with a failed payment or unavailable item and check that staff can understand and resolve the resulting state.</li>
      </ol>
      <p>For each step, record whether it works through configuration, an extension or custom work. Mark data migrations and integrations whose costs are estimates. An appealing storefront demo can tell you how the brand will look. A full order rehearsal tells you more about the operating model you would be paying for.</p>
    </> },
    { id: "migration-trigger", title: "Decide when to move beyond a theme", body: <>
      <p>Write a measurable trigger before paying for complexity. Examples include an essential product discovery flow that a theme cannot support, a recurring manual reconciliation task with material cost, or a customer access rule that must be enforceable at order time. Estimate the value of solving the problem and compare it to the extra operating work each option creates.</p>
      <p>If you already have a store, plan how you will preserve important URLs and migrate product data, customer communications and open order responsibilities. Test with a small slice of the catalogue first. Choose the simplest platform that can complete the business’s real order scenarios and that your team can run afterward. <a href="https://help.shopify.com/en/manual/migrating-to-shopify">Shopify’s migration checklist</a></p>
      <p>Agree on who owns customer and order records during the change. Define how staff will check that the inventory counts, shipping rules and customer messages match the intended configuration at launch. Assign someone to trace the first set of orders and to decide which issues need immediate correction. Those responsibilities belong in the scope as much as storefront design.</p>
    </> },
  ],
  faq: [
    { question: "Can a Shopify storefront be custom-built?", answer: "Yes. A team can customise theme code or build a separate frontend that integrates with Shopify. Compare the editing workflow and release responsibilities before selecting an approach." },
    { question: "Does headless Shopify give full control over checkout?", answer: "Check current plan, platform and region rules. A headless frontend controls the storefront experience, while the checkout’s capabilities depend on the commerce setup." },
    { question: "When is a fully custom commerce platform worth considering?", answer: "Consider it when valuable pricing, access or fulfilment workflows cannot be delivered reliably with managed platform features and extensions. Include long-term operations and support in the decision." },
  ],
};
