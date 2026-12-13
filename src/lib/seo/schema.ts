import { absoluteUrl } from "./metadata";
import { site } from "../site";

const context = "https://schema.org";
const url = absoluteUrl("/");
export const organization = {
  "@context": context, "@type": "Organization", "@id": absoluteUrl("/#organization"),
  name: site.name, url, logo: absoluteUrl("/logos/arka.webp"),
  sameAs: site.socials.flatMap(({ href }) => href?.startsWith("https://") ? [href] : []),
};
export const website = {
  "@context": context, "@type": "WebSite", "@id": absoluteUrl("/#website"),
  name: site.name, url, publisher: { "@id": organization["@id"] },
};

export function webPage(path: string, name: string, description: string) {
  return {
    "@context": context, "@type": "WebPage", "@id": absoluteUrl(path + "#page"),
    url: absoluteUrl(path), name, description, isPartOf: { "@id": website["@id"] },
    ...(path !== "/" && { breadcrumb: { "@id": absoluteUrl(path + "#breadcrumbs") } }),
  };
}

export function breadcrumbs(trail: { label: string; href: string }[]) {
  return {
    "@context": context, "@type": "BreadcrumbList", "@id": absoluteUrl(trail.at(-1)!.href + "#breadcrumbs"),
    itemListElement: trail.map(({ label, href }, index) => ({ "@type": "ListItem", position: index + 1, name: label, item: absoluteUrl(href) })),
  };
}

export function serviceSchema(path: string, name: string, description: string) {
  return {
    "@context": context, "@type": "Service", "@id": absoluteUrl(path + "#service"),
    name, serviceType: name, description, url: absoluteUrl(path),
    provider: { "@id": organization["@id"] }, mainEntityOfPage: { "@id": absoluteUrl(path + "#page") },
  };
}

export function blogSchema(path: string, article: {
  title: string; description: string; reviewedOn: string; publishedOn?: string;
  modifiedOn?: string; author?: { name: string; url: string };
}, cover: string, category: string) {
  return {
    "@context": context, "@type": "BlogPosting", "@id": absoluteUrl(path + "#article"),
    headline: article.title, description: article.description,
    image: { "@type": "ImageObject", url: absoluteUrl(cover), width: 1200, height: 630 },
    url: absoluteUrl(path), mainEntityOfPage: { "@id": absoluteUrl(path + "#page") },
    datePublished: article.publishedOn, dateModified: article.modifiedOn,
    author: article.author ? { "@type": "Person", "@id": article.author.url, ...article.author } : organization,
    publisher: organization, articleSection: category, inLanguage: "en",
  };
}
