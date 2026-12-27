import { Action } from "@/components/common/Action";
import { InnerHero } from "@/components/common/InnerPage";
import { ProjectCTA } from "@/components/sections/StudioSections";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { pageMetadata } from "@/lib/seo/metadata";

const description = "Compare ARKA Technospace software development services for business websites, custom web apps, e-commerce stores and workflow automation.";
export const metadata = pageMetadata("Software Development Services", description, "/services");

export default function ServicesPage() {
  return <>
    <InnerHero crumbs={[{ label: "Services", href: "/services" }]} title="Software Development Services" description={description} />
    <section className="section section--inner" aria-labelledby="choose-scope">
      <div className="shell detail-layout">
        <div>
          <h2 id="choose-scope">Choose a scope for your project</h2>
          <p>Start with what customers or staff need to do. If the job crosses several tools, bring one example of the process so we can discuss how much needs to change.</p>
          <Action href="/pricing" variant="text">Compare project budgets</Action>
        </div>
        <div className="detail-list">
          <article><h3>Launch or replace a website</h3><p>Plan the pages, editing access and redirects your team will need at launch.</p><Action href="/services/website-development" variant="text">Business website development</Action></article>
          <article><h3>Build a product or internal tool</h3><p>Scope a startup MVP, customer portal or dashboard around one complete workflow.</p><Action href="/services/web-application-development" variant="text">Custom web application development</Action></article>
          <article><h3>Open or rebuild an online store</h3><p>Test the product catalogue, checkout and order handover with a sample order.</p><Action href="/services/ecommerce-development" variant="text">E-commerce website development</Action></article>
          <article><h3>Connect the tools your team uses</h3><p>Map approvals, enquiry routing and data updates before choosing what to automate.</p><Action href="/services/ai-automation" variant="text">Business workflow automation</Action></article>
        </div>
      </div>
    </section>
    <ServicesGrid />
    <ProjectCTA />
  </>;
}
