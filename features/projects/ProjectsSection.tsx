import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { BeforeAfter } from "./BeforeAfter";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Illustrative content for launch. Replace with real, permission-approved projects as they complete.
const icons = ["/icons/building-apartment-dark.svg", "/icons/building-house-dark.svg", "/icons/interior-sofa-dark.svg"];

export function ProjectsSection({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).projects;
  return (
    <Section id="projects" title={t.title} intro={t.intro}>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <BeforeAfter before="/samples/flat-before.svg" after="/samples/flat-after.svg" alt={t.sliderAlt} />
          <p className="mt-3 font-label text-xs text-ink/70">{t.sliderCaption}</p>
        </div>
        <div className="grid gap-4">
          {t.types.map((type, i) => (
            <article key={type.title} className="blueprint flex items-center gap-5 rounded-md bg-slate p-5 text-plaster">
              <Image src={icons[i]} width={64} height={64} alt="" aria-hidden="true" className="h-16 w-16 shrink-0" />
              <div>
                <h3 className="text-xl font-bold">{type.title}</h3>
                <p className="text-concrete">{type.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
