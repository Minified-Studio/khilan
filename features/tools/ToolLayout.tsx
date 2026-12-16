import { Section } from "@/components/ui/Section";
import { BookingCta } from "@/features/bookings/BookingCta";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { tools, type ToolSlug } from "./tools";

/** Shared page frame for every free tool: title, the tool itself, an honesty note, then the contact CTA. */
export function ToolLayout({ title, intro, note, children }: {
  title: string; intro: string; note: string; children: React.ReactNode;
}) {
  return (
    <>
      <Section title={title} intro={intro}>
        {children}
        <p className="mt-8 max-w-2xl border-l-4 border-sand pl-4 text-ink/80">{note}</p>
      </Section>
      <BookingCta />
    </>
  );
}

export function ResultPanel({ children }: { children: React.ReactNode }) {
  return <dl className="rounded-md bg-ink p-6 text-plaster">{children}</dl>;
}

type ContentSlug = Exclude<ToolSlug, "estimator">;

export function toolMetadata(lang: Locale, slug: ContentSlug) {
  const item = getDictionary(lang).tools.items[slug];
  const path = tools.find((t) => t.slug === slug)!.path;
  return pageMetadata(lang, path, item.title, item.intro);
}

/** A tool page: copy comes from the dictionary, the interactive part is passed as children. */
export function ToolPage({ lang, slug, children }: { lang: Locale; slug: ContentSlug; children: React.ReactNode }) {
  const item = getDictionary(lang).tools.items[slug];
  return <ToolLayout title={item.title} intro={item.intro} note={item.note}>{children}</ToolLayout>;
}
