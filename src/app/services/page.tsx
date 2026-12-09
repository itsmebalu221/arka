import { InnerHero } from "@/components/common/InnerPage";
import { ProjectCTA } from "@/components/sections/StudioSections";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { pageMetadata } from "@/lib/seo/metadata";

const description = "Explore the ways ARKA can help you design, build and grow websites, applications and digital products.";
export const metadata = pageMetadata("Software Development Services", description, "/services");

export default function ServicesPage() {
  return <>
    <InnerHero crumbs={[{ label: "Services", href: "/services" }]} title="Technology built around your vision." description={description} />
    <ServicesGrid />
    <ProjectCTA />
  </>;
}
