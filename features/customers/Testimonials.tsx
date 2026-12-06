import { Section } from "@/components/ui/Section";

// Publish only with written customer permission.
const items = [
  { q: "[গ্রাহকের অনুমোদিত মন্তব্য]", n: "[নাম], [এলাকা]" },
  { q: "[গ্রাহকের অনুমোদিত মন্তব্য]", n: "[নাম], [এলাকা]" },
  { q: "[গ্রাহকের অনুমোদিত মন্তব্য]", n: "[নাম], [এলাকা]" },
];

export function Testimonials() {
  return (
    <Section title="যাদের সঙ্গে কাজ করেছি">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((t, i) => (
          <figure key={i} className="border-l-4 border-brick pl-5">
            <blockquote className="text-lg">{t.q}</blockquote>
            <figcaption className="mt-3 font-label text-xs text-ink/70">{t.n}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
