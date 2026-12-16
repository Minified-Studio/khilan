"use client";

import { Button } from "@/components/ui/Button";
import { href } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/client";

export default function NotFound() {
  const { lang, dict } = useI18n();
  return (
    <section className="mx-auto max-w-6xl px-5 py-28">
      <h1 className="text-5xl font-extrabold">{dict.notFound.title}</h1>
      <p className="mt-4 text-lg text-ink/75">{dict.notFound.body}</p>
      <Button href={href(lang)} className="mt-8">{dict.notFound.home}</Button>
    </section>
  );
}
