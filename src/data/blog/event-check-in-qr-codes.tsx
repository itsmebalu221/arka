import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const eventCheckInQrCodes: ArticleContent = {
  intro: <p>Start with the admission rule. A festival pass could allow one campus entry and a separate entry to each workshop. A single used flag on the whole pass would turn away a valid attendee at their second session.</p>,
  sections: [
    {
      id: "example",
      title: "Estimate how many lanes you need",
      body: <p>Suppose 600 attendees arrive in 20 minutes. The average demand is 30 entries per minute. If a volunteer takes eight seconds per scan, one lane handles about 7.5 people per minute under ideal conditions. Four lanes would only match average demand, leaving no room for a dim phone screen or an arrival surge.</p>,
    },
    {
      id: "worksheet",
      title: "Write the volunteer’s decision sheet",
      body: <ArticleTable
        caption="Gate rehearsal worksheet"
        columns={["Scan result","At the gate","At the help desk"]}
        rows={[
          ["Valid for this session","Admit and record entry","No follow-up"],
          ["Previously admitted","Show the recorded gate and time","Review a possible re-entry"],
          ["Different session","Direct to the right room","Check whether a transfer is allowed"],
          ["Ticket replaced","Ask for the latest pass","Check the replacement record"],
        ]}
      />,
    },
    {
      id: "review",
      title: "Rehearse two scanners reading the same pass",
      body: <>
        <p>Give two volunteers a copy of the same test ticket. Scan at adjacent gates at nearly the same moment. Under a single-entry policy, only one device should confirm admission. Repeat with a ticket that was cancelled after the guest saved a screenshot.</p>
        <p>If the venue has unreliable connectivity, decide in advance whether offline entry is acceptable. Two disconnected devices can each accept the same ticket. One option is to assign a fixed guest list to each lane, with a separate desk for exceptions. Reconcile the admission logs after the rehearsal.</p>
      </>,
    },
  ],
  faq: [
    {
      question: "Does each workshop need a different QR code?",
      answer: <p>One code can identify a pass with multiple entitlements. The scanner needs to know which session it is checking and record admission for that session.</p>,
    },
    {
      question: "How should we handle a lost phone?",
      answer: <p>Give the help desk a documented lookup and verification process. If a replacement is issued, retire the previous ticket and ensure scanners receive that change.</p>,
    },
  ],
};
