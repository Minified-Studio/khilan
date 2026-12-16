import type { Metadata } from "next";
import { href, locales, type Locale } from "./config";
import { getDictionary } from "./get-dictionary";

/** Per-page metadata: canonical URL plus hreflang links to every language version. */
export function pageMetadata(lang: Locale, path: string, title: string, description: string): Metadata {
  const dict = getDictionary(lang);
  return {
    title,
    description,
    alternates: {
      canonical: href(lang, path),
      languages: { ...Object.fromEntries(locales.map((l) => [l, href(l, path)])), "x-default": href("bn", path) },
    },
    openGraph: {
      title: `${title} | ${dict.meta.titleSuffix}`,
      description,
      locale: dict.meta.ogLocale,
      type: "website",
      siteName: "Khilan Studio",
      url: href(lang, path),
    },
  };
}
