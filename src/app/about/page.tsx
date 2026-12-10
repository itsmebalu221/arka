import { InnerHero } from "@/components/common/InnerPage";
import { PrinciplesSection, ProcessSection, ProjectCTA } from "@/components/sections/StudioSections";
import { pageMetadata } from "@/lib/seo/metadata";

const description = "Get to know ARKA Technospace, an independent software development studio building business websites, custom applications and workflow automation.";
export const metadata = pageMetadata("About the Software Development Studio", description, "/about");

export default function AboutPage() {
  return <>
    <InnerHero crumbs={[{ label: "About", href: "/about" }]} title="About ARKA Technospace" description={description} />
    <PrinciplesSection />
    <ProcessSection />
    <ProjectCTA />
  </>;
}
