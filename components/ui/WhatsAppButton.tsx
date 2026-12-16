import { whatsappLink } from "@/lib/site";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export function WhatsAppButton({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <a
      href={whatsappLink(t.common.greeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsappAria}
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center rounded-full bg-ink px-5 font-display font-bold text-plaster shadow-lg hover:bg-slate"
    >
      {t.common.whatsapp}
    </a>
  );
}
