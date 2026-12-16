import Image from "next/image";
import Link from "next/link";
import { tools } from "./tools";
import { href, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export function ToolsGrid({ lang, exclude }: { lang: Locale; exclude?: string }) {
  const t = getDictionary(lang);
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tools.filter((tool) => tool.slug !== exclude).map((tool) => {
        const item = t.tools.items[tool.slug];
        return (
          <Link key={tool.slug} href={href(lang, tool.path)} className="group flex flex-col gap-3 rounded-md border-2 border-ink p-6 transition-colors hover:bg-ink hover:text-plaster">
            <Image src={tool.icon} width={48} height={48} alt="" aria-hidden="true" className="h-12 w-12 group-hover:invert" />
            <h3 className="text-xl font-bold">{item.title}</h3>
            <p className="text-ink/75 group-hover:text-concrete">{item.desc}</p>
            <span className="mt-auto font-label text-xs text-brick-ink group-hover:text-brick-light">{t.toolsSection.free}</span>
          </Link>
        );
      })}
    </div>
  );
}
