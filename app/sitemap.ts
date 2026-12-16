import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { href, locales } from "@/lib/i18n/config";
import { tools } from "@/features/tools/tools";

const paths = ["", "/tools", "/privacy", ...tools.map((t) => t.path)];

/** One entry per page per language, each listing its translations so search engines serve the right one. */
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((lang) =>
    paths.map((path) => ({
      url: `${site.url}${href(lang, path)}`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}${href(l, path)}`])) },
    })),
  );
}
