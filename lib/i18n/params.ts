import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";

export type LangParams = { params: Promise<{ lang: string }> };

/** Read and validate the [lang] route parameter. Unknown languages render the 404 page. */
export async function getLang({ params }: LangParams): Promise<Locale> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return lang;
}
