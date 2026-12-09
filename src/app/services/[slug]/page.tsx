import { notFound } from "next/navigation";
import { Action } from "@/components/common/Action";
import { InnerHero, JsonLd } from "@/components/common/InnerPage";
import { ProjectCTA } from "@/components/sections/StudioSections";
import { articlePath, blogArticles } from "@/data/blog/catalog";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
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
  return pageMetadata(service.name, service.description, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  const href = `/services/${service.slug}`;
  const related = projects.find((project) => project.service === service.slug);
  const guides = blogArticles.filter(article => article.service === service.slug);
  return <>
    <InnerHero crumbs={[{ label: "Services", href: "/services" }, { label: service.name, href }]} title={service.name} description={service.description}>
      <Action href="/contact#discovery">Tell us about your project</Action>
    </InnerHero>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: service.name, serviceType: service.name, description: service.description, url: absoluteUrl(href), provider: { "@id": absoluteUrl("/#organization") } }} />
    <section className="section section--inner">
      <div className="shell detail-layout">
        <div>
          <p className="eyebrow">How we help</p>
          <h2>What we can build together.</h2>
          <p>{service.scope}</p>
          {related && <Action href={`/work/${related.slug}`} variant="text">View the {related.name} case study</Action>}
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
    <ProjectCTA />
  </>;
}
