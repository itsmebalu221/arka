import type { MetadataRoute } from "next";
import { articlePath, blogArticles } from "@/data/blog/catalog";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/services", "/work", "/blog", "/about", "/contact", "/privacy", "/terms",
    ...services.map(({ slug }) => `/services/${slug}`),
    ...projects.map(({ slug }) => `/work/${slug}`),
  ].map((path): MetadataRoute.Sitemap[number] => ({ url: absoluteUrl(path) }))
    .concat(blogArticles.map(article => ({ url: absoluteUrl(articlePath(article.slug)), lastModified: article.reviewedOn })));
}
