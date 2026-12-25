import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const ecommerceLaunchChecklist: ArticleContent = {
  intro: <p>Before launching an online store, complete a test order from discovery through confirmation, fulfilment and refund. Include an unsuccessful checkout and a mobile device. Record what the buyer sees and what staff need to do next. The same rehearsal helps a team compare a hosted checkout and a custom storefront.</p>,
  sections: [
    {
      id: "catalogue",
      title: "Pick products that reveal different rules",
      body: <>
        <p>Select one simple product, a product with options and a product with limited stock. Match each variant to its actual SKU, size, colour, stock and image. Confirm that an unavailable option is clear and a discontinued listing has an intended replacement or retirement plan.</p>
        <p>Use two shipping destinations that exercise different rates, and include one unsupported address if the store only serves certain areas. Check whether discounts stack and whether any promotion drops a cart below a free-shipping threshold.</p>
      </>,
    },
    {
      id: "checkout",
      title: "Run these test orders",
      body: <>
        <ArticleTable caption="Run these test orders worksheet" columns={["Scenario","Expected evidence"]} rows={[
          ["Successful order","The confirmation matches the final price and the correct item and address reach the order queue."],
          ["Declined payment","The shopper can return and try again. No paid order is recorded."],
          ["Lost connection","The customer gets a recovery path and the payment state can be checked using a reference."],
          ["Out of stock","The buyer sees a clear state and staff can tell whether stock is reserved."],
          ["Refund","The refund appears in provider and store records. Restocking follows the agreed policy."],
        ]} />
        <p>Use your provider’s approved test mode. Shopify documents test orders for checking checkout and order processing. For another payment provider, consult its sandbox documentation and agree on a controlled production verification before opening traffic.</p>
      </>,
    },
    {
      id: "operations",
      title: "Walk the order through fulfilment",
      body: <>
        <p>Ask staff to open the paid order, print the shipping details, update the customer and handle a mistake. If another platform manages stock, reconcile one unit from receipt through order and refund. Confirm who watches exceptions when a warehouse sync fails.</p>
        <p>Check confirmation and delivery notices on a phone. Include merchant contact details where buyers can find help. Before publishing, have the store owner confirm live payment configuration, domain, stock settings and shipping coverage.</p>
      </>,
    },
    {
      id: "launch",
      title: "Verify discovery and monitor the first orders",
      body: <>
        <p>Check product and collection URLs, plain-language titles, useful alt text and a sitemap with canonical public pages. Test links from campaigns that go directly to a product or category. Monitor the first real orders and compare payment success, order queue and inventory.</p>
        <p>If the launch also replaces an older store, use the <Link href="/blog/website-migration-seo-checklist">migration SEO checklist</Link>. If you are choosing a platform, compare <Link href="/blog/shopify-vs-custom-ecommerce">Shopify and custom development</Link> against these workflows.</p>
      </>,
    },
  ],
  faq: [
    { question: "Do I need to place a real order before launch?", answer: "Rehearse using a sandbox first. If production behavior still needs checking, agree on a controlled order with the store owner and confirm whether fees and refunds apply." },
    { question: "What can wait until after launch?", answer: "Prioritize findable products, clear prices, working checkout and fulfilment. Add recommendations or loyalty features once the core order journey is reliable." },
  ],
};
