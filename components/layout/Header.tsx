import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { href, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export function Header({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const nav = [
    { href: href(lang, "#services"), label: t.header.nav.services },
    { href: href(lang, "#projects"), label: t.header.nav.projects },
    { href: href(lang, "/tools"), label: t.header.nav.tools },
    { href: href(lang, "/estimator"), label: t.header.nav.estimator },
    { href: href(lang, "#pricing"), label: t.header.nav.pricing },
    { href: href(lang, "#deals"), label: t.header.nav.deals },
  ];

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-plaster/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <Link href={href(lang)} aria-label={t.header.homeAria}><Logo alt={t.common.brand} /></Link>
        <nav aria-label={t.header.mainNav} className="hidden items-center gap-6 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="font-medium hover:text-brick-ink">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Button href={href(lang, "#booking")} variant="dark" className="hidden !min-h-10 !px-4 !py-2 !text-base sm:inline-flex">{t.header.cta}</Button>
          <details className="group relative lg:hidden">
            <summary aria-label={t.header.menu} className="flex min-h-10 min-w-10 cursor-pointer list-none items-center justify-center rounded-md border-2 border-ink px-2 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
              {t.header.menu}
            </summary>
            <nav aria-label={t.header.mobileNav} className="absolute right-0 top-12 w-56 rounded-md border-2 border-ink bg-plaster p-2 shadow-lg">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="block rounded-md px-3 py-3 font-medium hover:bg-ink hover:text-plaster">{n.label}</Link>
              ))}
              <Link href={href(lang, "#booking")} className="mt-1 block rounded-md bg-ink px-3 py-3 font-bold text-plaster sm:hidden">{t.header.cta}</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
