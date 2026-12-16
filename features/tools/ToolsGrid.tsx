import Image from "next/image";
import Link from "next/link";
import { tools } from "./tools";

export function ToolsGrid({ exclude }: { exclude?: string }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tools.filter((t) => t.slug !== exclude).map((t) => (
        <Link key={t.slug} href={`/${t.slug}`} className="group flex flex-col gap-3 rounded-md border-2 border-ink p-6 transition-colors hover:bg-ink hover:text-plaster">
          <Image src={t.icon} width={48} height={48} alt="" aria-hidden="true" className="h-12 w-12 group-hover:invert" />
          <h3 className="text-xl font-bold">{t.title}</h3>
          <p className="text-ink/75 group-hover:text-concrete">{t.desc}</p>
          <span className="mt-auto font-label text-xs text-brick-ink group-hover:text-brick-light">ফ্রি · খুলুন →</span>
        </Link>
      ))}
    </div>
  );
}
