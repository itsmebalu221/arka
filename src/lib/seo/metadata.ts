import type { Metadata } from "next";
import { site } from "@/lib/site";

export function pageMetadata(title: string, description: string, path: string, image = "/images/social.png", imageAlt = path.startsWith("/work/") ? title : "ARKA Technospace orbital wordmark on charcoal"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      url: path,
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function absoluteUrl(path: string) {
  return new URL(path, site.origin).toString();
}
