export function Section({ id, title, intro, tone = "light", children }: {
  id?: string; title: string; intro?: string; tone?: "light" | "dark"; children: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <section id={id} className={`${dark ? "bg-ink text-plaster" : ""} py-20 md:py-28`}>
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-2xl text-3xl font-extrabold md:text-5xl">{title}</h2>
        {intro && <p className={`mt-4 max-w-xl text-lg ${dark ? "text-concrete" : "text-ink/75"}`}>{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

/** Honesty rule from the playbook: every cost shows area, date, scope. */
export function SpecCard({ title, rate, area, date, includes, dark = false }: {
  title: string; rate: string; area: string; date: string; includes: string; dark?: boolean;
}) {
  return (
    <div className={`rounded-md border-2 p-5 ${dark ? "border-concrete/40 bg-slate" : "border-ink bg-plaster"}`}>
      <p className="font-label text-xs uppercase text-brick-ink">Cost card</p>
      <h3 className="mt-2 text-xl font-bold">{title}</h3>
      <p className="mt-3 font-num text-2xl font-bold">{rate}</p>
      <dl className="mt-3 space-y-1 text-sm">
        <div className="flex gap-2"><dt className="font-medium">এলাকা:</dt><dd>{area}</dd></div>
        <div className="flex gap-2"><dt className="font-medium">তারিখ:</dt><dd>{date}</dd></div>
        <div className="flex gap-2"><dt className="font-medium">অন্তর্ভুক্ত:</dt><dd>{includes}</dd></div>
      </dl>
    </div>
  );
}
