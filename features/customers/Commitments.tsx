import { Section } from "@/components/ui/Section";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Khilan is newly launched: show working principles instead of customer quotes.
// Replace with real, written-permission testimonials once projects are delivered.
export function Commitments({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).commitments;
  return (
    <Section title={t.title}>
      <div className="grid gap-6 md:grid-cols-3">
        {t.items.map((c) => (
          <div key={c.t} className="border-l-4 border-brick pl-5">
            <h3 className="text-xl font-bold">{c.t}</h3>
            <p className="mt-2 text-lg text-ink/80">{c.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
