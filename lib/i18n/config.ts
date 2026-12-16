export const locales = ["bn", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "bn";
export const localeCookie = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Build a locale-prefixed path: href("en", "/tools") -> "/en/tools", href("bn", "#booking") -> "/bn#booking". */
export const href = (lang: Locale, path = "") => `/${lang}${path}`;

export const otherLocale = (lang: Locale): Locale => (lang === "bn" ? "en" : "bn");
