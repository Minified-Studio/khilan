"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeCookie, otherLocale } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/client";

/** Same page, other language. Remembers the choice in a cookie so bare URLs redirect to it next time. */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, dict } = useI18n();
  const pathname = usePathname();
  const other = otherLocale(lang);
  const target = pathname.replace(/^\/(bn|en)(?=\/|$)/, `/${other}`);

  return (
    <Link
      href={target}
      hrefLang={other}
      lang={other}
      aria-label={dict.common.switchAria}
      onClick={() => { document.cookie = `${localeCookie}=${other}; path=/; max-age=31536000; samesite=lax`; }}
      className={`inline-flex min-h-10 items-center rounded-md border-2 border-ink px-3 font-display font-bold hover:bg-ink hover:text-plaster ${className}`}
    >
      {dict.common.switchLabel}
    </Link>
  );
}
