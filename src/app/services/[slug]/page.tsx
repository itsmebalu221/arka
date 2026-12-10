import { notFound } from "next/navigation";
import { Action } from "@/components/common/Action";
import { InnerHero, JsonLd } from "@/components/common/InnerPage";
import { ProjectCTA } from "@/components/sections/StudioSections";
import { articlePath, blogArticles } from "@/data/blog/catalog";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { serviceBuyerContent } from "@/data/service-buyers";
import { absoluteUrl, pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService(params: Props["params"]) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: Props) {
  const service = await getService(params);
  return pageMetadata(serviceBuyerContent[service.slug]?.title ?? service.name, service.description, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  const href = `/services/${service.slug}`;
  const buyer = serviceBuyerContent[service.slug];
  const title = buyer?.title ?? service.name;
  const related = projects.find((project) => buyer ? project.slug === buyer.project.slug : project.service === service.slug);
  const guides = blogArticles.filter(article => article.service === service.slug);
  return <>
    <InnerHero crumbs={[{ label: "Services", href: "/services" }, { label: title, href }]} title={title} description={service.description}>
      <Action href="/contact#discovery">{buyer ? "Request a consultation" : "Tell us about your project"}</Action>
    </InnerHero>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: title, serviceType: title, description: service.description, url: absoluteUrl(href), provider: { "@id": absoluteUrl("/#organization") } }} />
    <section className="section section--inner">
      <div className="shell detail-layout">
        <div>
          <p className="eyebrow">How we help</p>
          <h2>What we can build together.</h2>
          <p>{service.scope}</p>
          {buyer && <p>{buyer.problems}</p>}
          {buyer && related && <p>{buyer.project.context}</p>}
          {related && <Action href={`/work/${related.slug}`} variant="text">View the {related.name} case study</Action>}
          {service.slug === "web-application-development" && <div className="project-references">
            <h3>Event booking projects</h3>
            <Action href="/work/tedx-hitam" variant="text">TEDxHITAM seat booking</Action>
            <Action href="/work/elysian-hitam" variant="text">Elysian multi-event registration</Action>
          </div>}
          {guides.length > 0 && <div className="project-references">
            <h3>Related guides</h3>
            {guides.map(guide => <Action variant="text" key={guide.slug} href={articlePath(guide.slug)}>{guide.title}</Action>)}
          </div>}
        </div>
        <div className="detail-list">
          {service.outcomes.map(({ title, body }) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </div>
    </section>
    {buyer && <section className="section section--inner">
      <div className="shell detail-layout">
        <div>
          <h2>What you can ask for</h2>
          <ul>{buyer.deliverables.map(deliverable => <li key={deliverable}>{deliverable}</li>)}</ul>
          <div className="detail-list">
            <article><h3>Timeline and cost</h3><p>{buyer.estimate}</p></article>
            <article><h3>Handover and ownership</h3><p>{buyer.handover}</p></article>
          </div>
        </div>
        <div>
          <h2>Common questions</h2>
          <div className="detail-list">{buyer.questions.map(({ question, answer }) => (
            <article key={question}><h3>{question}</h3><p>{answer}</p></article>
          ))}</div>
        </div>
      </div>
    </section>}
    <ProjectCTA />
  </>;
}
