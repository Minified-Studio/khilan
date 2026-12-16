import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { href, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export function PricingSection({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).pricing;
  return (
    <Section id="pricing" title={t.title} intro={t.intro}>
      <div className="grid gap-10 md:grid-cols-2">
        <ul className="space-y-4">
          {t.factors.map((f) => (
            <li key={f} className="flex gap-3 border-b border-ink/20 pb-4 text-lg">
              <span aria-hidden className="mt-2 h-3 w-3 shrink-0 bg-brick" />{f}
            </li>
          ))}
        </ul>
        <div className="rounded-md border-2 border-ink p-7">
          <h3 className="text-2xl font-bold">{t.cardTitle}</h3>
          <p className="mt-3 text-lg text-ink/80">{t.cardBody}</p>
          <Button href={href(lang, "#booking")} className="mt-6">{t.cardCta}</Button>
        </div>
      </div>
    </Section>
  );
}
