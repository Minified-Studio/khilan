import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ToolsGrid } from "./ToolsGrid";
import { href, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export function ToolsSection({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).toolsSection;
  return (
    <Section id="tools" title={t.title} intro={t.intro}>
      <ToolsGrid lang={lang} />
      <Button href={href(lang, "/tools")} variant="ghost" className="mt-8">{t.all}</Button>
    </Section>
  );
}
