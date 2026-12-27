import Image from "next/image";
import { notFound } from "next/navigation";
import { Action } from "@/components/common/Action";
import { InnerHero } from "@/components/common/InnerPage";
import { ProjectCTA } from "@/components/sections/StudioSections";
import { projects } from "@/data/projects";
import { serviceBuyerContent } from "@/data/service-buyers";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return pageMetadata(`${project.name} Case Study`, project.summary, `/work/${project.slug}`, project.image);
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const serviceTopic = serviceBuyerContent[project.service]?.topics.find(topic => topic.examples?.includes(project.slug));
  const serviceHref = `/services/${project.service}${serviceTopic ? `#${serviceTopic.id}` : ""}`;
  return <>
    <InnerHero crumbs={[{ label: "Work", href: "/work" }, { label: project.name, href: `/work/${project.slug}` }]} label={project.category} title={project.name} description={project.summary} />
    <section className="shell project-detail" aria-label="Project details">
      <div className="project-visual">
        <Image src={project.image} alt={project.alt} fill sizes="(max-width: 1220px) 94vw, 1256px" />
      </div>
      <div className="detail-layout">
        <div>
          <h2>Project overview</h2><p>{project.brief}</p>
          <p className="project-domain">{project.domain}</p>
          <div className="project-references">
            <Action href={serviceHref} variant="text">Discuss a similar project</Action>
            <Action href="/tools/project-cost-estimator" variant="text">Scope your own project</Action>
            {project.guide && <Action href={project.guide.href} variant="text">{project.guide.label}</Action>}
          </div>
        </div>
        <div>
          <h2>ARKA’s scope</h2>
          <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <div className="project-references">
            <h3>Project references</h3>
            {project.references.map(({ label, href }) => <Action key={href} href={href} variant="text">{label}</Action>)}
          </div>
        </div>
      </div>
    </section>
    {project.decisions && <section className="section section--inner">
      <div className="shell detail-layout">
        <div><h2>How the project was scoped</h2></div>
        <div className="detail-list">
          {project.decisions.map(({ title, detail }) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}
        </div>
      </div>
    </section>}
    <ProjectCTA />
  </>;
}
