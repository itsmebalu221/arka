import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const b2bEcommerceQuoteRequest: ArticleContent = {
  intro: <p>Use checkout when the buyer can see a final price and you can fulfil the order on the terms shown. Use a quote request when freight, availability or custom specifications require someone to confirm the offer. A mixed catalogue can use both.</p>,
  sections: [
    {
      id: "example",
      title: "Walk through a mixed basket",
      body: <p>A distributor sells boxes of standard fittings and made-to-order assemblies. A buyer adds both to one basket. If the fittings can ship immediately, offer a separate checkout and keep the assembly under review. If the buyer needs a single shipment, quote the complete basket with a combined delivery date.</p>,
    },
    {
      id: "worksheet",
      title: "Choose how each buyer orders",
      body: <ArticleTable
        caption="Wholesale orders worksheet"
        columns={["Order type","Buyer action","What the store must know"]}
        rows={[
          ["Standard pack","Pay now","Current price and available stock"],
          ["Repeat trade order","Sign in and reorder","Account terms and minimum quantity"],
          ["Custom assembly","Attach specifications","Required inputs and review owner"],
          ["Bulk shipment","Request freight quote","Destination and delivery constraints"],
        ]}
      />,
    },
    {
      id: "review",
      title: "Keep a record of the accepted offer",
      body: <>
        <p>Give each quote a version, expiry date and clear list of quantities, unit prices, shipping and exclusions. When a buyer changes the quantity, preserve the original offer and issue a replacement. The order should point to the version the buyer accepted.</p>
        <p>Test a buyer opening an old email after the sales rep revises the price. Show that the offer was superseded and provide a route to the latest version after sign-in. Repeat with an expired offer and a product that went out of stock before acceptance.</p>
      </>,
    },
  ],
  faq: [
    {
      question: "Does a quote reserve stock?",
      answer: <p>Only if the business explicitly offers a reservation. Show the hold period and make sure expiry releases the quantity for other orders.</p>,
    },
    {
      question: "What should the enquiry form require?",
      answer: <p>Collect product references, quantities, delivery location and a contact method. Add technical fields only for the products whose price or feasibility depends on them.</p>,
    },
  ],
};
