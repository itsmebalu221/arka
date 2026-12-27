import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const appointmentBookingWebsite: ArticleContent = {
  intro: <p>An appointment is available only when every required resource is free for the full booking window. Map staff, rooms, equipment and preparation time before choosing a calendar widget or commissioning a booking system.</p>,
  sections: [
    {
      id: "example",
      title: "Work through a 45-minute appointment",
      body: <p>A consultation starts at 10 am, takes 45 minutes and needs a room for another 15 minutes afterwards. The consultant can take a call at 10.45. The room cannot host a second consultation until 11. A calendar that blocks only the consultant will offer an impossible slot when a colleague needs the same room.</p>,
    },
    {
      id: "worksheet",
      title: "Test the rules that change availability",
      body: <ArticleTable
        caption="Appointment slots worksheet"
        columns={["Situation","Expected result"]}
        rows={[
          ["Two visitors select the same slot","Only one receives a confirmed booking"],
          ["A staff member blocks time","Affected slots disappear or move to another qualified person"],
          ["A room closes for repairs","Staff get a list of appointments to move"],
          ["A customer reschedules","Release the old slot when the replacement is secured"],
        ]}
      />,
    },
    {
      id: "review",
      title: "Show the right time on every message",
      body: <>
        <p>For a remote consultation between Dubai and New York, show the selected date, time and named time zone before confirmation. Include the same details on the receipt and rescheduling page. Test dates in different seasons so the team catches any fixed offset assumptions.</p>
        <p>Ask two testers in different time zones to add the same booking to their calendars. They should join at the same instant. Move the booking once and verify that the old reminder is cancelled and both calendars show the replacement.</p>
      </>,
    },
  ],
  faq: [
    {
      question: "Can we start with an existing scheduling tool?",
      answer: <p>Yes. Configure a representative service and try the overlap and rescheduling scenarios first. Custom development becomes easier to justify when essential resource rules require staff to correct bookings repeatedly.</p>,
    },
    {
      question: "How should a cancellation affect a waiting list?",
      answer: <p>Choose whether to offer the slot to one person for a limited time or reopen it to everyone. Tell customers when an offer expires and confirm the first successful booking.</p>,
    },
  ],
};
