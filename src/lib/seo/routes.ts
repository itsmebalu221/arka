import { articlePath, blogArticles } from "@/data/blog/catalog";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export const publicPages: readonly { path: string; modified?: string }[] = [
  ...["/", "/services", "/work", "/blog", "/about", "/contact", "/privacy", "/terms",
    "/pricing", "/tools/project-cost-estimator"].map(path => ({ path })),
  ...services.map(({ slug }) => ({ path: `/services/${slug}` })),
  ...projects.map(({ slug }) => ({ path: `/work/${slug}` })),
  ...blogArticles.map(article => ({ path: articlePath(article.slug), modified: article.modifiedOn ?? article.publishedOn })),
];
