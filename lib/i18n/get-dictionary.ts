import type { Locale } from "./config";
import { bn } from "./dictionaries/bn";
import { en } from "./dictionaries/en";

export type { Dict } from "./dictionaries/bn";

const dictionaries = { bn, en };

/** Server-side lookup. Client components read the same object through useI18n(). */
export const getDictionary = (lang: Locale) => dictionaries[lang];
