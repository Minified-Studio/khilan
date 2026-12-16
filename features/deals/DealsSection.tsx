import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { href, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Only real, approved offers. No fake urgency or discounts.
const targets = ["#booking", "/estimator"];

export function DealsSection({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).deals;
  return (
    <Section id="deals" title={t.title} intro={t.intro}>
      <div className="grid gap-6 md:grid-cols-2">
        {t.items.map((d, i) => (
          <article key={d.t} className="flex flex-col justify-between rounded-md border-2 border-ink p-7">
            <div>
              <h3 className="text-2xl font-bold">{d.t}</h3>
              <p className="mt-3 text-ink/75">{d.d}</p>
            </div>
            <div className="mt-8 flex items-center justify-between gap-4">
              <span className="font-label text-xs">{t.always}</span>
              <Button href={href(lang, targets[i])} variant="dark" className="!min-h-10 !px-4 !py-2 !text-base">{t.cta}</Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
