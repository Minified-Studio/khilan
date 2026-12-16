import { Button } from "@/components/ui/Button";
import { Stamp } from "@/components/ui/Stamp";
import { ArchMark } from "@/components/ui/Logo";
import { href, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export function Hero({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).hero;
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:py-28">
        <div>
          <h1 className="text-5xl font-extrabold md:text-7xl">
            {t.titleA}
            <br />
            <span className="text-brick">{t.titleB}</span>
          </h1>
          <p className="mt-6 max-w-lg text-xl text-ink/80">{t.sub}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={href(lang, "/estimator")}>{t.cta1}</Button>
            <Button href={href(lang, "#booking")} variant="ghost">{t.cta2}</Button>
          </div>
          <p className="mt-5 font-label text-xs text-ink/60">{t.tag}</p>
        </div>

        {/* Blueprint panel: the arch + one Verdict Stamp */}
        <div className="blueprint relative flex aspect-square items-center justify-center rounded-md bg-ink">
          <ArchMark className="h-2/3 w-2/3 text-plaster" />
          <Stamp tone="wrong" label={t.stamp} animate className="absolute right-6 top-6 bg-ink !text-brick-light !border-brick-light" />
        </div>
      </div>
    </section>
  );
}
