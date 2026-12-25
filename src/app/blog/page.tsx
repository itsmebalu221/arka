import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Action } from "@/components/common/Action";
import { InnerHero } from "@/components/common/InnerPage";
import { articleCover, articlePath, blogArticles, blogCategories } from "@/data/blog/catalog";
import { pageMetadata } from "@/lib/seo/metadata";
import "./blog.css";

const description = "Practical guides to website development, startup MVP costs, customer portals, event ticketing and workflow automation. Compare scope and plan your launch.";
export const metadata = pageMetadata("Software Development Guides", description, "/blog", articleCover(blogArticles[0].slug), blogArticles[0].coverAlt);

const categories = Object.entries(blogCategories);

export default function BlogPage() {
  const [featured, ...guides] = blogArticles;

  return (
    <div className="blog">
      <InnerHero crumbs={[{ label: "Blog", href: "/blog" }]} title="The ARKA Blog" description={description}>
        <Action variant="text" href="/pricing">Compare project costs</Action>
      </InnerHero>
      <div className="shell blog-index">
        <article className="blog-featured">
          <Link className="blog-feature-link" href={articlePath(featured.slug)}>
            <Image src={articleCover(featured.slug)} alt="" width={1200} height={630} preload sizes="(max-width: 880px) 92vw, 48vw" />
            <div>
              <p className="eyebrow">{blogCategories[featured.category]}</p>
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
              <span className="blog-read">Read the guide<ArrowUpRight aria-hidden="true" size={17} /></span>
            </div>
          </Link>
        </article>
        <nav className="blog-topics" aria-label="Blog topics">
          {categories.map(([slug, label]) => <a key={slug} href={`#${slug}`}>{label}</a>)}
        </nav>
        {categories.map(([slug, label]) => (
          <section className="blog-group" id={slug} key={slug} aria-labelledby={`topic-${slug}`}>
            <h2 id={`topic-${slug}`}>{label}</h2>
            <ul className="blog-grid">
              {guides.filter(article => article.category === slug).map(article => (
                <li key={article.slug}>
                  <Link className="blog-card" href={articlePath(article.slug)}>
                    <Image src={articleCover(article.slug)} alt="" width={1200} height={630} sizes="(max-width: 650px) 92vw, (max-width: 880px) 44vw, 29vw" />
                    <div className="blog-card-copy">
                      <h3>{article.title}</h3>
                      <p>{article.description}</p>
                      <ArrowUpRight aria-hidden="true" size={18} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
