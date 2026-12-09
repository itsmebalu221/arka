import Image from "next/image";
import { notFound } from "next/navigation";
import { Action } from "@/components/common/Action";
import { InnerHero } from "@/components/common/InnerPage";
import { ProjectCTA } from "@/components/sections/StudioSections";
import { projects } from "@/data/projects";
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
          <Action href={`/services/${project.service}`} variant="text">Explore the related service</Action>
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
    <ProjectCTA />
  </>;
}
