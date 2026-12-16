import { Section } from "@/components/ui/Section";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export function Services({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).services;
  return (
    <Section id="services" title={t.title} intro={t.intro}>
      <ul className="grid gap-px overflow-hidden rounded-md border-2 border-ink bg-ink sm:grid-cols-2">
        {t.items.map((s) => (
          <li key={s.t} className="bg-plaster p-8">
            <h3 className="text-2xl font-bold">{s.t}</h3>
            <p className="mt-3 max-w-sm text-ink/75">{s.d}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
