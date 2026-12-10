import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const eventTicketingRequirements: ArticleContent = {
  intro: <>
    <p>Decide what an attendee can reserve, how you confirm it, and what staff do when something goes wrong. An assigned seat for one talk and a paid registration across a festival’s programme are different products. They need different inventory rules, acceptance tests and organizer tools.</p>
    <p>Use this checklist to describe the smallest complete booking flow before asking for a development quote. Walk through it with an event organizer and someone who will support attendees during registration.</p>
  </>,
  sections: [
    { id: "inventory", title: "Define what a reservation represents", body: <>
      <p>For general admission, specify the maximum available places and any per-person limit. For reserved seating, identify the venue layout, sections, unavailable seats, accessible seating and whether a buyer can choose several adjacent seats. For festivals, confirm whether separate events can overlap and which selections a person can hold at once.</p>
      <ArticleTable caption="Start with the event’s inventory model" columns={["Event model", "Unit to reserve", "Test before launch"]} rows={[
        ["General admission", "A place within a session’s capacity", "The final available place can only be booked once"],
        ["Assigned seating", "A specific seat in a venue and session", "Two simultaneous attempts cannot confirm the same seat"],
        ["Multi-event festival", "One or more event registrations per participant", "Each selection is visible on the correct participant account"],
      ]} />
      <p>ARKA’s <Link href="/work/tedx-hitam">TEDxHITAM case</Link> shows the assigned-seat scenario. The <Link href="/work/elysian-hitam">Elysian HITAM case</Link> shows a separate, multi-event requirement with participant-specific bookings and payment integration.</p>
    </> },
    { id: "holding-and-payment", title: "Agree on reservation and payment states", body: <>
      <h3>Temporary holds</h3>
      <p>If people need time to complete a form or pay, specify when a hold starts, how long it lasts and what they see when it expires. Decide whether adding a ticket to a basket reserves it. Include the case where two browsers try to obtain the last available seat. Ask the developer to demonstrate how the system prevents two successful confirmations.</p>
      <h3>Payment reconciliation</h3>
      <p>Define the difference between a reserved place, a payment awaiting confirmation and a confirmed booking. Specify what the attendee sees on each screen and what staff can look up. A useful acceptance test covers delayed confirmation, failed payment, a retry and a repeated payment confirmation. Agree on the payment and booking records staff will compare before opening registration.</p>
      <p>Set who can approve changes, release a booking or process a refund. For initially free events, decide whether a payment stage belongs in a later phase and keep the first booking flow appropriate to that event.</p>
    </> },
    { id: "organizers", title: "Design the organizer’s work alongside checkout", body: <>
      <p>Describe which roles can view attendee data, change availability and handle support. Give volunteers only the records they need for their task. Decide whether check-in requires a ticket code, a roster or a backup process if venue connectivity is unreliable. Define how organizers can find a booking when an attendee has lost their confirmation email.</p>
      <ul>
        <li>A handbook covering who creates events, publishes capacity and closes registration.</li>
        <li>Sample messages for a successful booking, a failed payment and a change in event schedule.</li>
        <li>Support and check-in scenarios for name corrections, accessibility requests, and late arrivals.</li>
        <li>Account ownership, export and retention decisions for after the event ends.</li>
      </ul>
    </> },
    { id: "test-plan", title: "Write an event-day rehearsal and a quote brief", body: <>
      <p>Before collecting real registrations, rehearse one ordinary booking and a few exceptions with the people who will operate the event. For example, register for two sessions, retry one payment, cancel a selection and ask staff to identify the correct participant. If you plan to sell assigned seats, have two rehearsers select the same seat and confirm that staff see one final booking.</p>
      <p>Bring a representative seat map or event list, expected signup windows, registration types, payment needs and who runs support. The quote should account for inventory rules, concurrent demand, payment integration and the tools organizers need. Use our <Link href="/blog/web-application-development-guide">web application planning guide</Link> to compare first-release, operating and handover requirements.</p>
    </> },
  ],
  faq: [
    { question: "Can a single registration cover several events?", answer: "Yes, when the scope defines how selections are tied to an attendee and how each event’s availability and payment status are handled. Specify which items can be changed after confirmation." },
    { question: "What should happen when two attendees choose the same seat?", answer: "Define how a hold or reservation is granted and when it expires. The acceptance test should show that only one person can confirm a booking for a given seat and session." },
    { question: "What affects the cost of a custom event booking platform?", answer: "Assigned seats, several registration types, role permissions, payment states, traffic peaks and the support tools required during the event all affect the scope. Start with a representative booking and the exceptions staff have to manage." },
  ],
};
