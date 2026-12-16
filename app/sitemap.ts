import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { tools } from "@/features/tools/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/tools", "/estimator", "/privacy", ...tools.filter((t) => t.slug.startsWith("tools/")).map((t) => `/${t.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
