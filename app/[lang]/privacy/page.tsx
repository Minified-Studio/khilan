import { site } from "@/lib/site";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getLang, type LangParams } from "@/lib/i18n/params";

export async function generateMetadata(props: LangParams) {
  const lang = await getLang(props);
  const t = getDictionary(lang).privacy;
  return pageMetadata(lang, "/privacy", t.title, getDictionary(lang).meta.description);
}

export default async function PrivacyPage(props: LangParams) {
  const lang = await getLang(props);
  const t = getDictionary(lang).privacy;
  const last = t.sections.length - 1;
  return (
    <section className="mx-auto max-w-3xl px-5 py-20">
      <h1 className="text-4xl font-extrabold md:text-5xl">{t.title}</h1>
      <div className="mt-8 space-y-5 text-lg text-ink/85">
        {t.sections.map((s, i) => (
          <div key={i} className="space-y-5">
            {s.h && <h2 className="pt-4 text-2xl font-bold">{s.h}</h2>}
            <p>
              {s.p}
              {i === last && <> <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></>}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
