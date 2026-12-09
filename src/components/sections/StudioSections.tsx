import { Plus } from "lucide-react";
import { Action } from "@/components/common/Action";
import { Reveal } from "@/components/common/Reveal";
import { principles, process } from "@/data/studio";

export function PrinciplesSection({ homepage = false }: { homepage?: boolean }) {
  return (
    <section className={`section why-section ${homepage ? "" : "section--inner"}`} id="why-arka">
      <div className="shell why-layout">
        <Reveal className="why-intro">
          <p className="eyebrow">Why ARKA</p>
          <h2>Built to move your business forward.</h2>
        </Reveal>
        <div className="principles-list">
          {principles.map(([title, copy], index) => (
            <details className="principle" key={title} open={index === 0 ? true : undefined}>
              <summary><h3>{title}</h3><Plus className="principle-icon" size={19} strokeWidth={1.4} aria-hidden="true" /></summary>
              <p>{copy}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section process-section" aria-labelledby="process-title">
      <div className="shell">
        <Reveal className="section-heading section-heading--split">
          <div><p className="eyebrow">Our process</p><h2 id="process-title">From spark to launch.</h2></div>
          <p>Six stages from an early idea to a product you can put into people’s hands.</p>
        </Reveal>
        <Reveal>
          <ol className="process-list">
            {process.map(([name, copy], index) => (
              <li key={name}>
                <div className="process-node" aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
                <h3>{name}</h3><p>{copy}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export function ProjectCTA({ href = "/contact#discovery" }: { href?: string }) {
  return (
    <section className="project-cta">
      <div className="shell cta-layout">
        <div>
          <p className="eyebrow">Start a project</p>
          <h2>Your next big idea deserves a beginning.</h2>
          <p>Let&apos;s discuss what you want to build.</p>
        </div>
        <Action href={href}>Start Your Project</Action>
      </div>
    </section>
  );
}
