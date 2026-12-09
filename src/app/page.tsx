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

export const metadata = pageMetadata("ARKA Technospace | Software Development Studio", "ARKA Technospace designs and builds websites, web and mobile apps, e-commerce, and business automation. Explore our work or start a project.", "/");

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
        <div><p className="eyebrow">About ARKA</p><h2 id="studio-title">A software company for what comes next.</h2></div>
        <div>
          <p>ARKA brings design and engineering together to build websites, applications and practical automation. We help you work out what to build and take it from the first conversation to launch.</p>
          <Action href="/about" variant="text">About ARKA</Action>
        </div>
      </Reveal>
    </section>
    <ProjectDiscovery />
    <ServicesGrid homepage />
    <section className="section work-section" id="work">
      <div className="shell">
        <Reveal className="section-heading section-heading--split">
          <div><p className="eyebrow">Selected work</p><h2>Ideas made tangible.</h2></div>
          <p>Client projects across website development, real-time chat and event booking.</p>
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
