import { Plus } from "lucide-react";
import { Action } from "@/components/common/Action";
import { Reveal } from "@/components/common/Reveal";
import { services } from "@/data/services";

export function ServicesGrid({ homepage = false }: { homepage?: boolean }) {
  return (
    <section className={`section services-section ${homepage ? "" : "section--inner"}`} id="services" aria-label="Our services">
      <div className={`shell service-layout ${homepage ? "service-layout--editorial" : ""}`}>
        {homepage && <Reveal className="service-intro section-heading">
          <p className="eyebrow">What we do</p><h2>Technology built around your vision.</h2>
          <p>From the first sketch to the final line of code, we design and build digital products around what your business needs next.</p>
          <Action href="/services" variant="text">Explore all services</Action>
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
