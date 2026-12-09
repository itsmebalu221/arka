"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categories, projects } from "@/data/projects";
import { Reveal } from "@/components/common/Reveal";

export function Portfolio({ homepage = false }: { homepage?: boolean }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All work");
  const filtered = category === "All work" ? projects : projects.filter((project) => project.category === category);
  const Title = homepage ? "h3" : "h2";

  return <>
    <div className="work-filters" role="group" aria-label="Filter work by category">
      {categories.map((item) => <button className="filter-button" key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <p className="sr-only" aria-live="polite">{filtered.length} {filtered.length === 1 ? "project" : "projects"} shown</p>
    <div className={`work-grid ${category !== "All work" ? "work-grid--filtered" : ""}`}>
      {filtered.map((project) => (
        <Link className="work-card" key={project.slug} href={`/work/${project.slug}`} prefetch={false}>
          <div className="work-image">
            <Reveal className="work-image-reveal">
              <Image src={project.image} alt={project.alt} fill sizes="(max-width: 700px) 93vw, (max-width: 1220px) 54vw, 720px" />
            </Reveal>
          </div>
          <div className="work-card-info">
            <div>
              <p className="work-category">{project.category}</p>
              <Title>{project.name}</Title>
              <p>{project.summary}</p>
            </div>
            <span className="work-arrow"><ArrowUpRight size={21} strokeWidth={1.55} aria-hidden="true" /></span>
          </div>
        </Link>
      ))}
    </div>
  </>;
}
