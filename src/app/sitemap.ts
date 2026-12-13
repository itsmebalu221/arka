import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/metadata";
import { publicPages } from "@/lib/seo/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map(({ path, modified }) => ({ url: absoluteUrl(path), lastModified: modified }));
}
