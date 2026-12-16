import { Section } from "@/components/ui/Section";
import { ToolsGrid } from "@/features/tools/ToolsGrid";
import { BookingCta } from "@/features/bookings/BookingCta";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getLang, type LangParams } from "@/lib/i18n/params";

export async function generateMetadata(props: LangParams) {
  const lang = await getLang(props);
  const { hub } = getDictionary(lang).tools;
  return pageMetadata(lang, "/tools", hub.title, hub.metaDesc);
}

export default async function ToolsPage(props: LangParams) {
  const lang = await getLang(props);
  const { hub } = getDictionary(lang).tools;
  return (
    <>
      <Section title={hub.title} intro={hub.intro}>
        <ToolsGrid lang={lang} />
      </Section>
      <BookingCta />
    </>
  );
}
