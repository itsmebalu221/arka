import { Action } from "@/components/common/Action";
import { InnerHero } from "@/components/common/InnerPage";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { ProjectCTA } from "@/components/sections/StudioSections";
import { pageMetadata } from "@/lib/seo/metadata";

const description = "Explore ARKA’s client projects in web development, digital growth, real-time chat and event booking.";
export const metadata = pageMetadata("Client Work", description, "/work");

export default function WorkPage() {
  return <>
    <InnerHero crumbs={[{ label: "Work", href: "/work" }]} title="Explore our work." description={description} />
    <section className="section section--inner work-archive" aria-label="Portfolio projects"><div className="shell"><Portfolio /></div></section>
    <section className="shell prose-section">
      <h2>Planning an event in Hyderabad?</h2>
      <p>Two events at Hyderabad Institute of Technology and Management called for different booking systems. TEDxHITAM needed seat selection. Elysian HITAM needed bookings tied to each participant across several events, with payment integration.</p>
      <p>Before choosing a system, ask whether guests need specific seats, whether they can enter more than one event and who will resolve payment questions on the day.</p>
      <Action href="/blog/event-ticketing-requirements" variant="text">Review the event booking checklist</Action>
      <div><Action href="/services/web-application-development" variant="text">Explore custom web applications</Action></div>
    </section>
    <ProjectCTA />
  </>;
}
