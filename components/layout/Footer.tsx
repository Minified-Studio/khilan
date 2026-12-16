import { Logo } from "@/components/ui/Logo";
import { site, whatsappLink } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const social = [
  { label: "Facebook", href: site.social.facebook },
  { label: "Instagram", href: site.social.instagram },
  { label: "YouTube", href: site.social.youtube },
  { label: "LinkedIn", href: site.social.linkedin },
];

export function Footer({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <footer className="bg-ink py-14 text-plaster">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo tone="dark" alt={t.common.brand} />
          <p className="mt-4 max-w-xs text-concrete">{t.common.footerTagline}</p>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">{t.footer.contact}</h3>
          <ul className="mt-3 space-y-1 text-concrete">
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-plaster">{t.footer.phoneLabel}: {site.phoneDisplay}</a></li>
            <li><a href={`mailto:${site.email}`} className="hover:text-plaster">{site.email}</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">{t.footer.follow}</h3>
          <ul className="mt-3 space-y-1 text-concrete">
            {social.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer me" className="hover:text-plaster">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-between gap-3 px-5 font-label text-xs text-concrete">
        <p>© 2026 KHILAN STUDIO</p>
        <a href={href(lang, "/privacy")} className="hover:text-plaster">{t.common.privacy}</a>
      </div>
    </footer>
  );
}
