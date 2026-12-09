import { InnerHero } from "@/components/common/InnerPage";
import { PrinciplesSection, ProcessSection, ProjectCTA } from "@/components/sections/StudioSections";
import { pageMetadata } from "@/lib/seo/metadata";

const description = "ARKA is an independent software development studio. We shape ideas into digital products through strategy, design and engineering.";
export const metadata = pageMetadata("About Our Studio", description, "/about");

export default function AboutPage() {
  return <>
    <InnerHero crumbs={[{ label: "About", href: "/about" }]} title="We turn your ideas into what’s next." description={description} />
    <PrinciplesSection />
    <ProcessSection />
    <ProjectCTA />
  </>;
}
