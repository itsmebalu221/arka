import { notFound } from "next/navigation";
import { Action } from "@/components/common/Action";
import { InnerHero, JsonLd } from "@/components/common/InnerPage";
import { ProjectCTA } from "@/components/sections/StudioSections";
import { articlePath, blogArticles } from "@/data/blog/catalog";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { serviceBuyerContent } from "@/data/service-buyers";
import { serviceSchema } from "@/lib/seo/schema";
import { pageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";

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
  const buyer = serviceBuyerContent[service.slug];
  const title = buyer ? { absolute: `${buyer.title ?? service.name} | ${site.name}` } : service.name;
  return pageMetadata(title, service.description, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  const href = `/services/${service.slug}`;
  const buyer = serviceBuyerContent[service.slug];
  const title = buyer?.title ?? service.name;
  const related = projects.find((project) => buyer?.project ? project.slug === buyer.project.slug : project.service === service.slug);
  const topicGuides = new Set(buyer?.topics.flatMap(topic => topic.guides ?? []));
  const guides = blogArticles.filter(article => article.service === service.slug && !topicGuides.has(article.slug));
  return <>
    <InnerHero crumbs={[{ label: "Services", href: "/services" }, { label: title, href }]} title={title} description={service.description}>
      <Action href={`/contact?service=${service.slug}#discovery`}>{buyer ? "Request a consultation" : "Tell us about your project"}</Action>
      {buyer && <nav className="service-topic-nav" aria-label="On this page">
        <ul>
          {buyer.topics.map(({ id, heading }) => <li key={id}><a href={`#${id}`}>{heading}</a></li>)}
        </ul>
      </nav>}
    </InnerHero>
    <JsonLd data={serviceSchema(href, title, service.description)} />
    <section className="section section--inner">
      <div className="shell detail-layout">
        <div>
          <p className="eyebrow">How we help</p>
          <h2>What we can build together.</h2>
          <p>{service.scope}</p>
          <div className="project-references">
            <Action href="/pricing" variant="text">Compare project costs</Action>
            <Action href="/tools/project-cost-estimator" variant="text">Prepare a scope for a quote</Action>
          </div>
          {buyer?.project && related && <p>{buyer.project.context}</p>}
          {related && <Action href={`/work/${related.slug}`} variant="text">View the {related.name} case study</Action>}
          {guides.length > 0 && <div className="project-references">
            <h3>Related guides</h3>
            {guides.slice(0, 4).map(guide => <Action variant="text" key={guide.slug} href={articlePath(guide.slug)}>{guide.title}</Action>)}
            {guides.length > 4 && <Action variant="text" href="/blog">Browse all planning guides</Action>}
          </div>}
        </div>
        <div className={buyer ? "detail-list service-topics" : "detail-list"}>
          {buyer ? buyer.topics.map(({ id, heading, answer, subtopic, guides, examples }) => (
            <article key={id}>
              <h2 id={id} tabIndex={-1}>{heading}</h2>
              <p>{answer}</p>
              {subtopic && <><h3>{subtopic.heading}</h3><p>{subtopic.answer}</p></>}
              {(guides?.length || examples?.length) ? <div className="project-references">
                {examples?.map(slug => {
                  const project = projects.find(item => item.slug === slug);
                  return project && <Action key={slug} href={`/work/${slug}`} variant="text">{project.name} case study</Action>;
                })}
                {guides?.map(slug => {
                  const guide = blogArticles.find(item => item.slug === slug);
                  return guide && <Action key={slug} href={articlePath(slug)} variant="text">{guide.title}</Action>;
                })}
              </div> : null}
            </article>
          )) : service.outcomes?.map(({ title, body }) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </div>
    </section>
    {buyer?.deliverables && <section className="section section--inner">
      <div className="shell detail-layout">
        <div>
          <h2>What you can ask for</h2>
          <ul>{buyer.deliverables.map(deliverable => <li key={deliverable}>{deliverable}</li>)}</ul>
          {buyer.handover && <div className="detail-list">
            <article><h3>Handover and ownership</h3><p>{buyer.handover}</p></article>
          </div>}
        </div>
        <div>
          <h2>Common questions</h2>
          <div className="detail-list">{buyer.questions?.map(({ question, answer }) => (
            <article key={question}><h3>{question}</h3><p>{answer}</p></article>
          ))}</div>
        </div>
      </div>
    </section>}
    <ProjectCTA />
  </>;
}
