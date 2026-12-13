import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { breadcrumbs, webPage } from "@/lib/seo/schema";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

type Crumb = { label: string; href: string };

export function InnerHero({ crumbs, label, title, description, children }: { crumbs: Crumb[]; label?: string; title: string; description: string; children?: ReactNode }) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs];
  return <section className="inner-hero">
    <div className="shell">
      <nav aria-label="Breadcrumbs" className="breadcrumbs">
        <ol>{trail.map(({ href, label }, index) => <li key={href}>
          {index > 0 && <ChevronRight aria-hidden="true" size={14} />}
          {index === trail.length - 1 ? <span aria-current="page">{label}</span> : <Link href={href}>{label}</Link>}
        </li>)}</ol>
      </nav>
      {label && <p className="eyebrow">{label}</p>}
      <h1>{title}</h1>
      <p className="inner-description">{description}</p>
      {children}
      <JsonLd data={webPage(trail.at(-1)!.href, title, description)} />
      <JsonLd data={breadcrumbs(trail)} />
    </div>
  </section>;
}
