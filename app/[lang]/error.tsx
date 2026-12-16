"use client";

import { useI18n } from "@/lib/i18n/client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  const { dict } = useI18n();
  return (
    <section className="mx-auto max-w-6xl px-5 py-28">
      <h1 className="text-5xl font-extrabold">{dict.error.title}</h1>
      <p className="mt-4 text-lg text-ink/75">{dict.error.body}</p>
      <button onClick={reset} className="mt-8 min-h-12 rounded-md bg-brick px-6 font-display text-lg font-bold text-plaster hover:bg-brick-ink">
        {dict.error.retry}
      </button>
    </section>
  );
}
