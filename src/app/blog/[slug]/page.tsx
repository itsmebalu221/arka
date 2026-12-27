import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Action } from "@/components/common/Action";
import { InnerHero, JsonLd } from "@/components/common/InnerPage";
import { articleCover, articlePath, blogArticles, blogCategories } from "@/data/blog/catalog";
import { articleContent } from "@/data/blog/content";
import { serviceBuyerContent } from "@/data/service-buyers";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo/metadata";
import { blogSchema } from "@/lib/seo/schema";
import { site } from "@/lib/site";
import "../blog.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return blogArticles.map(({ slug }) => ({ slug }));
}

async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  const article = blogArticles.find(item => item.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle(params);
  const path = articlePath(article.slug);
  const cover = articleCover(article.slug);
  const base = pageMetadata(article.seoTitle, article.description, path, cover, article.coverAlt);
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      modifiedTime: article.modifiedOn,
      publishedTime: article.publishedOn,
      section: blogCategories[article.category],
      images: [{ url: cover, width: 1200, height: 630, alt: article.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.description,
      images: [{ url: cover, alt: article.coverAlt }],
    },
  };
}

const formatDate = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });

export default async function BlogArticlePage({ params }: Props) {
  const article = await getArticle(params);
  const content = articleContent[article.slug];
  const path = articlePath(article.slug);
  const cover = articleCover(article.slug);
  const service = services.find(item => item.slug === article.service);
  const serviceTopic = service && serviceBuyerContent[service.slug]?.topics.find(topic => topic.guides?.includes(article.slug));
  const serviceHref = service && `/services/${service.slug}${serviceTopic ? `#${serviceTopic.id}` : ""}`;
  const related = article.related.flatMap(slug => blogArticles.find(item => item.slug === slug) ?? []);
  const displayDate = article.publishedOn ?? article.reviewedOn;

  return (
    <article className="blog blog-article">
      <InnerHero crumbs={[{ label: "Blog", href: "/blog" }, { label: article.title, href: path }]} label={blogCategories[article.category]} title={article.title} description={article.description}>
        <p className="article-byline">{article.author?.name ?? site.name} <span aria-hidden="true">·</span> {article.publishedOn ? "Published" : "Reviewed"} <time dateTime={displayDate}>{formatDate.format(new Date(displayDate))}</time></p>
      </InnerHero>
      <JsonLd data={blogSchema(path, article, cover, blogCategories[article.category])} />
      <div className="shell article-shell">
        <Image className="article-cover" src={cover} alt={article.coverAlt} width={1200} height={630} preload sizes="(max-width: 650px) 92vw, (max-width: 1050px) 88vw, 1000px" />
        <div className="article-layout">
          <nav className="article-toc" aria-labelledby="article-contents">
            <p id="article-contents">On this page</p>
            <ol>
              {content.sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
              <li><a href="#faq">Frequently asked questions</a></li>
            </ol>
          </nav>
          <div className="article-prose">
            <div className="article-intro">{content.intro}</div>
            {content.sections.map(({ id, title, body }) => (
              <section id={id} key={id}>
                <h2>{title}</h2>
                {body}
              </section>
            ))}
            <section id="faq">
              <h2>Frequently asked questions</h2>
              {content.faq.map(({ question, answer }) => (
                <div key={question}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </section>
            {article.sources?.length ? <section><h2>Sources</h2><ul>{article.sources.map(source =>
              <li key={source.url}><a href={source.url}>{source.title}</a></li>)}</ul></section> : null}
            <section className="article-cta">
              <h2>Planning a project?</h2>
              {service && serviceHref && <p>Explore <Link href={serviceHref}>{service.name.toLowerCase()}</Link> with ARKA Technospace.</p>}
              <p><Link href="/pricing">Compare build and running costs</Link> or <Link href="/tools/project-cost-estimator">prepare a project scope</Link>.</p>
              <Action href="/contact#discovery">{article.cta}</Action>
            </section>
            <section className="article-related">
              <h2>Related guides</h2>
              <ul>{related.map(item => <li key={item.slug}><Link href={articlePath(item.slug)}>{item.title}</Link></li>)}</ul>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
