import { Plus } from "lucide-react";
import { Action } from "@/components/common/Action";
import { Reveal } from "@/components/common/Reveal";
import { services } from "@/data/services";

const featuredServices = [
  { slug: "website-development", title: "Business Website Development", answer: "We build and redesign responsive business websites with editable content, clear service pages, and a path to enquiry." },
  { slug: "web-application-development", title: "Custom Web Applications", answer: "We build startup MVPs, customer portals, and internal dashboards around the workflow your users need to complete." },
  { slug: "ai-automation", title: "Workflow Automation", answer: "We connect your tools to automate enquiry routing, approvals, and data updates, with human review for decisions your team needs to own." },
] as const;

export function ServicesGrid({ homepage = false }: { homepage?: boolean }) {
  return (
    <section className={`section services-section ${homepage ? "" : "section--inner"}`} id="services" aria-label="Our services">
      <div className={`shell service-layout ${homepage ? "service-layout--editorial" : ""}`}>
        {homepage && <Reveal className="service-intro section-heading">
          {featuredServices.map(({ slug, title, answer }) => (
            <div className="service-intent" key={slug}>
              <h2>{title}</h2>
              <p>{answer}</p>
              <Action href={`/services/${slug}`} variant="text">Explore {title.toLowerCase()}</Action>
            </div>
          ))}
        </Reveal>}
        <div className="services-list">
          {services.map(({ slug, name, icon: Icon, short, scope, description }) => (
            <details className="service-row" key={slug}>
              <summary>
                <span className="service-symbol"><Icon size={22} strokeWidth={1.4} aria-hidden="true" /></span>
                <span><span className="service-title">{name}</span><span className="service-description">{short}</span></span>
                <Plus className="service-arrow" size={19} strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <div className="service-expanded">
                <p>{description}</p><p>{scope}</p>
                <Action href={`/services/${slug}`} variant="text">Explore {name}</Action>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
