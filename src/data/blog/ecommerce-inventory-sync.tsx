import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const ecommerceInventorySync: ArticleContent = {
  intro: <p>Choose one record that determines how much stock you can promise. Warehouse stock, units available online and units already committed to orders often differ. Write down exactly when each number changes before connecting the systems.</p>,
  sections: [
    {
      id: "example",
      title: "Calculate what you can sell",
      body: <p>A warehouse has 50 units on the shelf. Eight are reserved for open orders, three are awaiting inspection and five are held back as a buffer. Assuming these groups are distinct, the online store can offer 34. If the warehouse feed already excludes reservations, subtracting eight again would hide saleable stock.</p>,
    },
    {
      id: "worksheet",
      title: "Trace one order for two units",
      body: <ArticleTable
        caption="Inventory sync worksheet"
        columns={["Event","Physical units","Available online"]}
        rows={[
          ["Starting position","50","34"],
          ["Reserve two at checkout","50","32"],
          ["Dispatch both and clear their reservation","48","32"],
          ["Receive one return pending inspection","49","32"],
          ["Approve the return for resale","49","33"],
        ]}
      />,
    },
    {
      id: "review",
      title: "Test the final unit on two channels",
      body: <>
        <p>Set a test item to one available unit and try to buy it through the store and a second channel at the same time. Decide which system can confirm the final reservation and what the other customer sees. A scheduled update leaves a window in which both channels may still show stock.</p>
        <p>Then delay an older warehouse update until after a newer one has arrived. Confirm that the older message cannot bring back sold inventory. Ask operations to compare the final quantity against the movement history and resolve discrepancies without editing both systems independently.</p>
      </>,
    },
  ],
  faq: [
    {
      question: "Can we sync once a night?",
      answer: <p>That may work for a catalogue with ample stock and few changes. Examine how many units can sell between updates and what happens if the overnight job fails.</p>,
    },
    {
      question: "How should we handle bundles?",
      answer: <p>Count the limiting component. If each kit needs two cables and one adapter, ten cables and three adapters support three kits. Include separate sales of those components in the same calculation.</p>,
    },
  ],
};
