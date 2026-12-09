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
    <ProjectCTA />
  </>;
}
