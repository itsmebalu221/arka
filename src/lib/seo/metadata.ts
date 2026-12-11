import type { Metadata } from "next";
import { site } from "@/lib/site";

export function pageMetadata(title: string | { absolute: string }, description: string, path: string, image = "/images/social.png", imageAlt?: string): Metadata {
  const socialTitle = typeof title === "string" ? title : title.absolute;
  const alt = imageAlt ?? (path.startsWith("/work/") ? socialTitle : "ARKA Technospace orbital wordmark on charcoal");
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      url: path,
      title: socialTitle,
      description,
      images: [{ url: image, alt }],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [{ url: image, alt }] },
  };
}

export function absoluteUrl(path: string) {
  return new URL(path, site.origin).toString();
}
