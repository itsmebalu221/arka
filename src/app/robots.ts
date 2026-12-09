import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/metadata";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: site.indexable ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
