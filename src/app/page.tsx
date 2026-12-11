import { Action } from "@/components/common/Action";
import { JsonLd } from "@/components/common/InnerPage";
import { Reveal } from "@/components/common/Reveal";
import { ProjectDiscovery } from "@/components/discovery/ProjectDiscovery";
import { HeroSection } from "@/components/hero/HeroSection";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { PrinciplesSection, ProcessSection, ProjectCTA } from "@/components/sections/StudioSections";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { absoluteUrl, pageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata("ARKA Technospace | Software Development Studio", "ARKA Technospace builds business websites, custom web applications, and workflow automation. Explore our projects and discuss what you need to build.", "/");

export default function Home() {
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: site.name,
      url: absoluteUrl("/"),
      logo: absoluteUrl("/logos/arka.webp"),
      sameAs: site.socials.flatMap(({ href }) => href?.startsWith("https://") ? [href] : []),
    }} />
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: site.name,
      url: absoluteUrl("/"),
      publisher: { "@id": absoluteUrl("/#organization") },
    }} />
    <HeroSection />
    <section className="studio-overview" id="studio" aria-labelledby="studio-title">
      <Reveal className="shell studio-overview-inner">
          <div><p className="eyebrow">The studio</p><h2 id="studio-title">About ARKA Technospace</h2></div>
        <div>
          <p>We bring design and engineering together to plan, build and launch software. Start with the work your customers or staff need to do, then agree on what the site or application should deliver.</p>
          <Action href="/about" variant="text">Meet ARKA Technospace</Action>
        </div>
      </Reveal>
    </section>
    <ProjectDiscovery />
    <ServicesGrid homepage />
    <section className="section work-section" id="work">
      <div className="shell">
        <Reveal className="section-heading section-heading--split">
          <h2>Selected Projects</h2>
          <p>Explore the Rraynex business website, StrangerLoop’s real-time chat application, and event booking platforms for TEDxHITAM and Elysian HITAM.</p>
        </Reveal>
        <Portfolio homepage />
        <div className="section-link"><Action href="/work" variant="text">Explore the portfolio</Action></div>
      </div>
    </section>
    <PrinciplesSection homepage />
    <ProcessSection />
    <ProjectCTA href="#discovery" />
  </>;
}
