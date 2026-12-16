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
