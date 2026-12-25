import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const eventTicketingPlatformCost: ArticleContent = {
  intro: <p>The cost of an event ticketing platform depends on what the system must reserve and what happens after payment. A sign-up list, a seat map and a festival with several paid sessions have different requirements. Compare booking, check-in, launch support and recurring fees before requesting a custom quote.</p>,
  sections: [
    {
      id: "scope",
      title: "Compare three booking models",
      body: <>
        <ArticleTable caption="Compare three booking models worksheet" columns={["Model","Core scope"]} rows={[
          ["General registration","Collect attendee details, limit capacity and send confirmation. Allow the organizer to export or correct records."],
          ["Assigned seats","Define sections and individual seats, temporary holds and conflict cases. Plan assisted seating changes."],
          ["Paid multi-event booking","Bind tickets to participants and sessions, confirm gateway payments, reconcile outstanding orders and handle cancellations."],
        ]} />
        <p>Ask whether a hosted platform can cover your process first. Custom development may be useful when seat inventory, attendee eligibility or integration with an existing system requires substantial changes. Compare fees and concessions on the same expected attendance and ticket mix.</p>
      </>,
    },
    {
      id: "proof",
      title: "Use the event workflow to set the scope",
      body: <>
        <p>The <Link href="/work/tedx-hitam">TEDxHITAM case study</Link> describes a seat selection flow on the attendee-facing event site. The <Link href="/work/elysian-hitam">Elysian HITAM case study</Link> describes participant-specific ticket booking for multiple events and payment gateway integration. Use those differences when briefing a developer. The examples show what was built for each event, and you can choose your own rules for venue capacity or eligibility.</p>
        <p>For a two-session event, one customer might register for both sessions while a volunteer only checks one attendance list. Specify whether the second ticket can be cancelled independently and whether either session has a fixed capacity.</p>
      </>,
    },
    {
      id: "operations",
      title: "Separate development from event-day costs",
      body: <>
        <p>Ask for lines covering platform build, seat-map preparation, testing, organizer training, event support and handover. List transaction charges, messaging, hosting, scanners and help-desk coverage separately. A gateway or ticketing fee can vary with payment method, country and refund policy. Confirm current provider terms for your account.</p>
        <p>Decide how organizers will handle a successful payment that has not yet appeared in the event dashboard. Write down who can check the provider reference and how staff correct the attendee’s record.</p>
      </>,
    },
    {
      id: "quote",
      title: "Send bidders the same rehearsal plan",
      body: <>
        <p>Day-of testing should include a full venue section, a payment timeout, a duplicate confirmation and a guest who arrives without the link. Assign one operator to each fallback and check what can be done if venue connectivity drops.</p>
        <p>Write down attendance caps, ticket types, the expected sales window and approved cancellation rules. Complete the <Link href="/blog/event-ticketing-requirements">ticketing requirements checklist</Link> and use it to compare the build estimate with a hosted tool.</p>
      </>,
    },
  ],
  faq: [
    { question: "Can a small event use a standard ticketing platform?", answer: "Yes, if its registration fields, capacity rules, payment options and entry tools match what the organizer needs. Compare the provider’s total fees and support terms for your sales plan." },
    { question: "What often gets left out of a ticketing quote?", answer: "Venue seating setup, staff training, handling delayed payments, reconciling refunds and event-day coverage should each have an explicit owner and cost." },
  ],
};
