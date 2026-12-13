import { Suspense } from "react";
import { ContactBrief } from "./ContactBrief";
import { ProjectDiscovery } from "@/components/discovery/ProjectDiscovery";
import { InnerHero } from "@/components/common/InnerPage";
import { ContactLinks } from "@/components/common/ContactLinks";
import { pageMetadata } from "@/lib/seo/metadata";

const description = "Send ARKA your project brief or get in touch directly by email or WhatsApp.";
export const metadata = pageMetadata("Start a Project", description, "/contact");

export default function ContactPage() {
  return <>
    <InnerHero crumbs={[{ label: "Contact", href: "/contact" }]} title="Let’s build something." description={description}>
      <ContactLinks />
    </InnerHero>
    <Suspense fallback={<ProjectDiscovery />}><ContactBrief /></Suspense>
  </>;
}
